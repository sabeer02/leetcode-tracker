import type { ProblemGuide } from "./types";

export const BATCH_04_GUIDES: Record<number, ProblemGuide> = {
  116: {
    leetcodeId: 116,
    description:
      "You are given a perfect binary tree where all leaves are on the same level and every parent has two children. Populate each node's next pointer to point to its next right node on the same level, or None if there is no next right node.",
    examples: [
      {
        input: "root = [1,2,3,4,5,6,7]",
        output: "[1,#,2,3,#,4,5,6,7,#]",
        explanation:
          "Level 0: 1 -> None. Level 1: 2 -> 3 -> None. Level 2: 4 -> 5 -> 6 -> 7 -> None.",
      },
      {
        input: "root = []",
        output: "[]",
        explanation: "An empty tree has no nodes to connect, so return None.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 2^12 - 1].",
      "-1000 <= Node.val <= 1000",
      "You may only use constant extra space (recursion stack is ignored for follow-up, iterative O(1) is optimal).",
    ],
    analogy: {
      title: "Zipping Floors of an Office Building Using the Hallway Above",
      story:
        "Imagine a pyramid-shaped office building where every manager on floor k supervises exactly two rooms directly below on floor k+1. Once the hallway doors on floor k are already connected left-to-right, you can walk along floor k and wire up floor k+1 without any floorplan: connect each manager's left room to their right room, then connect their right room to the next manager's left room.",
      mapping: [
        {
          concept: "leftmost pointer",
          realWorld: "Staircase leading down to the first office on the next floor",
        },
        {
          concept: "curr.left.next = curr.right",
          realWorld: "Connecting the two rooms under the same manager",
        },
        {
          concept: "curr.right.next = curr.next.left",
          realWorld: "Bridging a manager's right room to the neighbor manager's left room",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Level-Order BFS Queue",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Run standard level-order BFS with a deque. For each level, link every node to the next node popped in that same level.",
      code: `from collections import deque

def connect(root: "Node | None") -> "Node | None":
    if not root:
        return None
    q = deque([root])
    while q:
        size = len(q)
        for i in range(size):
            node = q.popleft()
            if i < size - 1:
                node.next = q[0]
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return root`,
    },
    optimalSolution: {
      title: "Optimal O(1) Space Pointer Traversal Using Already-Built Next Links",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Traverse level by level starting from the leftmost node. Because the current level's next pointers are already set, walk across it to wire both intra-parent and cross-parent links on the level below.",
      code: `def connect(root: "Node | None") -> "Node | None":
    if not root:
        return None
    leftmost = root
    while leftmost.left:
        curr = leftmost
        while curr:
            curr.left.next = curr.right
            if curr.next:
                curr.right.next = curr.next.left
            curr = curr.next
        leftmost = leftmost.left
    return root`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at Level 0 (leftmost = 1)",
        explanation:
          "Level 0 has only node 1 (1.next is None). Wire its children: 2.next = 3.",
        graph: {
          label: "Perfect Binary Tree (Level 0 -> Level 1)",
          nodes: [
            { id: "1", label: "1", x: 160, y: 25, highlight: true },
            { id: "2", label: "2", x: 90, y: 85, highlight: true },
            { id: "3", label: "3", x: 230, y: 85, highlight: true },
            { id: "4", label: "4", x: 55, y: 150 },
            { id: "5", label: "5", x: 125, y: 150 },
            { id: "6", label: "6", x: 195, y: 150 },
            { id: "7", label: "7", x: 265, y: 150 },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "4" },
            { from: "2", to: "5" },
            { from: "3", to: "6" },
            { from: "3", to: "7" },
            { from: "2", to: "3", label: "next", directed: true },
          ],
        },
        state: [
          { label: "leftmost", value: "1" },
          { label: "curr", value: "1" },
          { label: "New link", value: "2 -> 3" },
        ],
        callout: "Level 1 is now linked, so we can traverse it like a linked list.",
      },
      {
        title: "Step 2: Move to Level 1 (curr = 2)",
        explanation:
          "Connect 4 -> 5 (same parent), then use 2.next (which is 3) to bridge 5 -> 6 across parents.",
        graph: {
          label: "Wiring Level 2 from curr = 2",
          nodes: [
            { id: "1", label: "1", x: 160, y: 25 },
            { id: "2", label: "2", x: 90, y: 85, highlight: true },
            { id: "3", label: "3", x: 230, y: 85 },
            { id: "4", label: "4", x: 55, y: 150, highlight: true },
            { id: "5", label: "5", x: 125, y: 150, highlight: true },
            { id: "6", label: "6", x: 195, y: 150, highlight: true },
            { id: "7", label: "7", x: 265, y: 150 },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "4" },
            { from: "2", to: "5" },
            { from: "3", to: "6" },
            { from: "3", to: "7" },
            { from: "2", to: "3", label: "next", directed: true },
            { from: "4", to: "5", label: "next", directed: true },
            { from: "5", to: "6", label: "next", directed: true },
          ],
        },
        state: [
          { label: "leftmost", value: "2" },
          { label: "curr", value: "2" },
          { label: "New links", value: "4 -> 5, 5 -> 6" },
        ],
        callout: "Cross-parent bridge 5 -> 6 works because 2.next == 3 is already wired.",
      },
      {
        title: "Step 3: Advance curr = 3 and finish Level 2",
        explanation:
          "Connect 6 -> 7. Since 3.next is None, stop this level. Next leftmost = 4 has no children, so we are done.",
        graph: {
          label: "All Levels Connected",
          nodes: [
            { id: "1", label: "1", x: 160, y: 25 },
            { id: "2", label: "2", x: 90, y: 85 },
            { id: "3", label: "3", x: 230, y: 85, highlight: true },
            { id: "4", label: "4", x: 55, y: 150 },
            { id: "5", label: "5", x: 125, y: 150 },
            { id: "6", label: "6", x: 195, y: 150, highlight: true },
            { id: "7", label: "7", x: 265, y: 150, highlight: true },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "4" },
            { from: "2", to: "5" },
            { from: "3", to: "6" },
            { from: "3", to: "7" },
            { from: "2", to: "3", directed: true },
            { from: "4", to: "5", directed: true },
            { from: "5", to: "6", directed: true },
            { from: "6", to: "7", label: "next", directed: true },
          ],
        },
        state: [
          { label: "curr", value: "3 -> None" },
          { label: "Level 2", value: "4 -> 5 -> 6 -> 7 -> None" },
          { label: "Extra space", value: "O(1)" },
        ],
        callout: "Zero queue needed: existing next links act as the BFS queue.",
      },
    ],
  },

  120: {
    leetcodeId: 120,
    description:
      "Given a triangle array of integers, return the minimum path sum from top to bottom. For each step, you may move to an adjacent number on the row below: from index i on the current row, you can move to index i or index i + 1 on the next row.",
    examples: [
      {
        input: "triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]",
        output: "11",
        explanation: "The minimum path from top to bottom is 2 + 3 + 5 + 1 = 11.",
      },
      {
        input: "triangle = [[-10]]",
        output: "-10",
        explanation: "There is only one element, so the minimum path sum is -10.",
      },
    ],
    constraints: [
      "1 <= triangle.length <= 200",
      "triangle[0].length == 1",
      "triangle[i].length == triangle[i - 1].length + 1",
      "-10^4 <= triangle[i][j] <= 10^4",
    ],
    analogy: {
      title: "Choosing the Cheapest Ski Run From Base to Summit",
      story:
        "Picture a triangular ski mountain where every checkpoint has a toll. Rather than guessing from the summit which trail leads to a cheaper bottom, start at the base where every exit already knows its cost. Work upward one ledge at a time: each checkpoint simply adds its own toll to the cheaper of the two checkpoints directly below it.",
      mapping: [
        {
          concept: "dp[j] = triangle[r][j] + min(dp[j], dp[j+1])",
          realWorld: "Checkpoint toll plus the cheaper of the two downhill forks",
        },
        {
          concept: "Bottom-up row sweep",
          realWorld: "Computing best remaining cost from the mountain base up to the summit",
        },
        {
          concept: "dp[0] at the end",
          realWorld: "Cheapest total ski run starting at the summit",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Top-Down Recursion with Memoization",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n^2)",
      intuition:
        "From cell (r, c), the minimum path to the bottom is triangle[r][c] plus the minimum of recursing on (r + 1, c) and (r + 1, c + 1). Cache results in a memo dictionary.",
      code: `from functools import lru_cache

def minimumTotal(triangle: list[list[int]]) -> int:
    n = len(triangle)

    @lru_cache(maxsize=None)
    def dfs(r: int, c: int) -> int:
        if r == n - 1:
            return triangle[r][c]
        return triangle[r][c] + min(dfs(r + 1, c), dfs(r + 1, c + 1))

    return dfs(0, 0)`,
    },
    optimalSolution: {
      title: "Optimal Bottom-Up 1D DP (O(n) Extra Space)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Initialize dp as a copy of the bottom row. Move upward from row n - 2 to 0, overwriting dp[c] = triangle[r][c] + min(dp[c], dp[c + 1]) left-to-right.",
      code: `def minimumTotal(triangle: list[list[int]]) -> int:
    dp = triangle[-1][:]
    for r in range(len(triangle) - 2, -1, -1):
        for c in range(r + 1):
            dp[c] = triangle[r][c] + min(dp[c], dp[c + 1])
    return dp[0]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Seed dp with the bottom row",
        explanation:
          "For triangle [[2],[3,4],[6,5,7],[4,1,8,3]], copy row 3 into dp = [4, 1, 8, 3].",
        grid: {
          label: "Triangle Values (Row 3 seeded)",
          rows: [
            [2, ".", ".", "."],
            [3, 4, ".", "."],
            [6, 5, 7, "."],
            [4, 1, 8, 3],
          ],
          highlights: [
            [3, 0],
            [3, 1],
            [3, 2],
            [3, 3],
          ],
        },
        state: [
          { label: "Row", value: "r = 3 (base)" },
          { label: "dp", value: "[4, 1, 8, 3]" },
        ],
        callout: "Bottom-up eliminates boundary checks because every cell has 2 children below.",
      },
      {
        title: "Step 2: Fold Row 2 ([6, 5, 7])",
        explanation:
          "6 + min(4,1) = 7; 5 + min(1,8) = 6; 7 + min(8,3) = 10. dp becomes [7, 6, 10, _].",
        grid: {
          label: "After Folding Row 2",
          rows: [
            [2, ".", ".", "."],
            [3, 4, ".", "."],
            [7, 6, 10, "."],
            [4, 1, 8, 3],
          ],
          highlights: [
            [2, 0],
            [2, 1],
            [2, 2],
          ],
        },
        state: [
          { label: "Row", value: "r = 2" },
          { label: "dp[0..2]", value: "[7, 6, 10]" },
        ],
        callout: "Updating c left-to-right never overwrites dp[c+1] before it is read.",
      },
      {
        title: "Step 3: Fold Row 1 ([3, 4])",
        explanation:
          "3 + min(7,6) = 9; 4 + min(6,10) = 10. dp[0..1] becomes [9, 10].",
        grid: {
          label: "After Folding Row 1",
          rows: [
            [2, ".", ".", "."],
            [9, 10, ".", "."],
            [7, 6, 10, "."],
            [4, 1, 8, 3],
          ],
          highlights: [
            [1, 0],
            [1, 1],
          ],
        },
        state: [
          { label: "Row", value: "r = 1" },
          { label: "dp[0..1]", value: "[9, 10]" },
        ],
        callout: "Each entry stores the optimal sum from that cell to the bottom.",
      },
      {
        title: "Step 4: Fold Row 0 ([2]) and return dp[0]",
        explanation:
          "2 + min(9, 10) = 11. dp[0] = 11 is the global minimum path sum.",
        grid: {
          label: "Final Answer at Apex",
          rows: [
            [11, ".", ".", "."],
            [9, 10, ".", "."],
            [7, 6, 10, "."],
            [4, 1, 8, 3],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
        },
        state: [
          { label: "Row", value: "r = 0" },
          { label: "Return dp[0]", value: "11" },
        ],
        callout: "Path 2 -> 3 -> 5 -> 1 yields 11 in O(n^2) time and O(n) space.",
      },
    ],
  },

  121: {
    leetcodeId: 121,
    description:
      "You are given an array prices where prices[i] is the price of a given stock on the i-th day. Maximize your profit by choosing a single day to buy one stock and choosing a different future day to sell it. Return the maximum profit, or 0 if no profit is possible.",
    examples: [
      {
        input: "prices = [7,1,5,3,6,4]",
        output: "5",
        explanation: "Buy on day 1 (price = 1) and sell on day 4 (price = 6), profit = 6 - 1 = 5.",
      },
      {
        input: "prices = [7,6,4,3,1]",
        output: "0",
        explanation: "Prices only decrease, so no profitable transaction exists; return 0.",
      },
    ],
    constraints: [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4",
    ],
    analogy: {
      title: "Tracking the Lowest Gas Price on a Road Trip",
      story:
        "Driving forward in time along a highway of daily stock prices, you can only sell at a station you reach AFTER buying. Keep a sticky note of the cheapest price you've passed so far. At every new day, check how much you'd make if you sold today after buying at that cheapest past price, and update your best profit.",
      mapping: [
        {
          concept: "min_price",
          realWorld: "Sticky note holding the cheapest price seen before today",
        },
        {
          concept: "price - min_price",
          realWorld: "Profit if you sell today using your best historical buy",
        },
        {
          concept: "max_profit",
          realWorld: "Best single buy-then-sell deal discovered so far",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (All Buy/Sell Pairs)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Check every pair of days (i, j) with i < j and track the maximum prices[j] - prices[i].",
      code: `def maxProfit(prices: list[int]) -> int:
    best = 0
    n = len(prices)
    for i in range(n):
        for j in range(i + 1, n):
            best = max(best, prices[j] - prices[i])
    return best`,
    },
    optimalSolution: {
      title: "Optimal Single-Pass Running Minimum",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Maintain the lowest price encountered so far. For each day's price, either it sets a new lower buy price or it offers a candidate profit price - min_price.",
      code: `def maxProfit(prices: list[int]) -> int:
    min_price = float("inf")
    max_profit = 0
    for price in prices:
        if price < min_price:
            min_price = price
        elif price - min_price > max_profit:
            max_profit = price - min_price
    return max_profit`,
    },
    diagramSteps: [
      {
        title: "Step 1: Day 0 — Initialize min_price = 7",
        explanation:
          "First price is 7. No prior day to buy, so min_price becomes 7 and max_profit stays 0.",
        array: {
          label: "prices",
          cells: [7, 1, 5, 3, 6, 4],
          highlights: [0],
          pointers: [{ index: 0, label: "min, i" }],
        },
        state: [
          { label: "min_price", value: "7" },
          { label: "max_profit", value: "0" },
        ],
        callout: "Buying on day 0 sets our initial baseline.",
      },
      {
        title: "Step 2: Day 1 — New lower buy price (1)",
        explanation:
          "Price drops to 1 < 7. Update min_price = 1. Any future sale is strictly better buying here.",
        array: {
          label: "prices",
          cells: [7, 1, 5, 3, 6, 4],
          highlights: [1],
          pointers: [{ index: 1, label: "min, i" }],
        },
        state: [
          { label: "min_price", value: "1" },
          { label: "max_profit", value: "0" },
        ],
        callout: "Always greedily lower min_price when a cheaper day appears.",
      },
      {
        title: "Step 3: Day 2 — First profit candidate (5 - 1 = 4)",
        explanation:
          "Selling at 5 after buying at 1 yields profit 4. Update max_profit = 4.",
        array: {
          label: "prices",
          cells: [7, 1, 5, 3, 6, 4],
          window: [1, 2],
          highlights: [1, 2],
          pointers: [
            { index: 1, label: "min" },
            { index: 2, label: "i" },
          ],
        },
        state: [
          { label: "min_price", value: "1" },
          { label: "profit today", value: "5 - 1 = 4" },
          { label: "max_profit", value: "4" },
        ],
        callout: "Profitable window found; keep scanning for a higher peak.",
      },
      {
        title: "Step 4: Day 4 — Peak profit (6 - 1 = 5)",
        explanation:
          "Day 3 gives 3 - 1 = 2. Day 4 gives 6 - 1 = 5 (new max_profit). Day 5 gives 4 - 1 = 3. Return 5.",
        array: {
          label: "prices",
          cells: [7, 1, 5, 3, 6, 4],
          window: [1, 4],
          highlights: [1, 4],
          pointers: [
            { index: 1, label: "min" },
            { index: 4, label: "best sell" },
          ],
        },
        state: [
          { label: "min_price", value: "1" },
          { label: "max_profit", value: "5" },
          { label: "Return", value: "5" },
        ],
        callout: "Single pass checks every optimal sell day in O(n) time, O(1) space.",
      },
    ],
  },

  122: {
    leetcodeId: 122,
    description:
      "You are given an integer array prices where prices[i] is the price of a stock on the i-th day. On each day, you may buy and/or sell the stock, holding at most one share at a time (you can buy and immediately sell on the same day). Return the maximum total profit you can achieve.",
    examples: [
      {
        input: "prices = [7,1,5,3,6,4]",
        output: "7",
        explanation:
          "Buy at 1, sell at 5 (profit 4); then buy at 3, sell at 6 (profit 3). Total profit = 7.",
      },
      {
        input: "prices = [1,2,3,4,5]",
        output: "4",
        explanation: "Buy at 1 and sell at 5 (or capture each +1 daily rise) for profit 4.",
      },
    ],
    constraints: [
      "1 <= prices.length <= 3 * 10^4",
      "0 <= prices[i] <= 10^4",
    ],
    analogy: {
      title: "Collecting Every Uphill Climb on a Mountain Trail",
      story:
        "If you want the total elevation gained on a rolling hike, you don't need to find the exact start and end of every valley-to-peak climb. Climbing from 100m to 200m to 350m gains 100 + 150 = 250m — the exact same as summing every single uphill step and ignoring every downhill drop.",
      mapping: [
        {
          concept: "prices[i] > prices[i - 1]",
          realWorld: "An uphill segment between two consecutive trail markers",
        },
        {
          concept: "profit += prices[i] - prices[i - 1]",
          realWorld: "Adding every positive elevation gain to your total climb",
        },
        {
          concept: "Skipping drops",
          realWorld: "Selling right before a downhill slope and re-buying at the bottom",
        },
      ],
    },
    simpleSolution: {
      title: "Simple 2-State Dynamic Programming (Hold vs Cash)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Track two states each day: cash (max profit without holding stock) and hold (max profit while holding one share). Update both transitions daily.",
      code: `def maxProfit(prices: list[int]) -> int:
    cash = 0
    hold = -prices[0]
    for price in prices[1:]:
        cash = max(cash, hold + price)
        hold = max(hold, cash - price)
    return cash`,
    },
    optimalSolution: {
      title: "Optimal Greedy Sum of All Positive Daily Deltas",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Because unlimited transactions are allowed with zero fees, any multi-day rise telescopes into the sum of consecutive positive differences. Add prices[i] - prices[i - 1] whenever it is positive.",
      code: `def maxProfit(prices: list[int]) -> int:
    profit = 0
    for i in range(1, len(prices)):
        if prices[i] > prices[i - 1]:
            profit += prices[i] - prices[i - 1]
    return profit`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compare day 0 -> day 1 (7 -> 1)",
        explanation: "Price drops (-6). Do not buy on day 0; profit stays 0.",
        array: {
          label: "prices",
          cells: [7, 1, 5, 3, 6, 4],
          window: [0, 1],
          pointers: [
            { index: 0, label: "prev" },
            { index: 1, label: "i" },
          ],
        },
        state: [
          { label: "delta", value: "1 - 7 = -6 (skip)" },
          { label: "profit", value: "0" },
        ],
        callout: "Ignore all negative slopes.",
      },
      {
        title: "Step 2: Compare day 1 -> day 2 (1 -> 5)",
        explanation: "Positive rise of +4! Capture profit += 4 (total = 4).",
        array: {
          label: "prices",
          cells: [7, 1, 5, 3, 6, 4],
          window: [1, 2],
          highlights: [1, 2],
          pointers: [
            { index: 1, label: "buy" },
            { index: 2, label: "sell" },
          ],
        },
        state: [
          { label: "delta", value: "5 - 1 = +4 (take)" },
          { label: "profit", value: "4" },
        ],
        callout: "Every uphill step directly contributes to maximum profit.",
      },
      {
        title: "Step 3: Skip drop 5 -> 3, capture rise 3 -> 6",
        explanation:
          "Day 2 -> 3 drops (-2, skip). Day 3 -> 4 rises (+3, take). Total profit = 4 + 3 = 7.",
        array: {
          label: "prices",
          cells: [7, 1, 5, 3, 6, 4],
          window: [3, 4],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "buy" },
            { index: 4, label: "sell" },
          ],
        },
        state: [
          { label: "delta", value: "6 - 3 = +3 (take)" },
          { label: "profit", value: "7" },
        ],
        callout: "Final step 6 -> 4 is negative (-2, skip), so final answer is 7.",
      },
    ],
  },

  124: {
    leetcodeId: 124,
    description:
      "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge, and a node appears at most once. The path does not need to pass through the root. Given the root of a non-empty binary tree, return the maximum path sum of any non-empty path.",
    examples: [
      {
        input: "root = [1,2,3]",
        output: "6",
        explanation: "The optimal path is 2 -> 1 -> 3 with sum 2 + 1 + 3 = 6.",
      },
      {
        input: "root = [-10,9,20,null,null,15,7]",
        output: "42",
        explanation: "The optimal path is 15 -> 20 -> 7 with sum 15 + 20 + 7 = 42.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 3 * 10^4].",
      "-1000 <= Node.val <= 1000",
    ],
    analogy: {
      title: "A Pipeline Arch vs. A Single Feeder Pipe",
      story:
        "Imagine gold mines connected as a tree. At any junction, a complete route can arch up from the left tunnel, through the junction, and down into the right tunnel — that's a full candidate for the global record. However, if the junction reports upward to its parent, the parent can only extend ONE straight branch (either left or right, never both, or the path would fork). Also, any branch with negative value is simply shut off (treated as 0).",
      mapping: [
        {
          concept: "left_gain = max(dfs(node.left), 0)",
          realWorld: "Best straight tunnel profit from the left, or 0 if it loses money",
        },
        {
          concept: "node.val + left_gain + right_gain",
          realWorld: "Complete arch path peaking at this junction (updates global max)",
        },
        {
          concept: "return node.val + max(left_gain, right_gain)",
          realWorld: "Single best straight feeder branch returned to the parent",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (Compute Best Downward Path Per Node Repeatedly)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(h)",
      intuition:
        "For every node, separately compute the maximum downward gain from its left and right subtrees, then evaluate the arch through that node. Recomputing subtree gains repeats work.",
      code: `def maxPathSum(root: "TreeNode | None") -> int:
    def max_down(node: "TreeNode | None") -> int:
        if not node:
            return 0
        return max(0, node.val + max(max_down(node.left), max_down(node.right)))

    best = float("-inf")

    def visit(node: "TreeNode | None") -> None:
        nonlocal best
        if not node:
            return
        best = max(best, node.val + max_down(node.left) + max_down(node.right))
        visit(node.left)
        visit(node.right)

    visit(root)
    return best`,
    },
    optimalSolution: {
      title: "Optimal Post-Order DFS (Single Pass)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Use post-order DFS so each node receives the best non-negative downward gain from its left and right children in O(1). Update the global best with the arch sum, and return only the single best branch to the parent.",
      code: `def maxPathSum(root: "TreeNode | None") -> int:
    best = float("-inf")

    def dfs(node: "TreeNode | None") -> int:
        nonlocal best
        if not node:
            return 0
        left_gain = max(dfs(node.left), 0)
        right_gain = max(dfs(node.right), 0)
        best = max(best, node.val + left_gain + right_gain)
        return node.val + max(left_gain, right_gain)

    dfs(root)
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Evaluate leaves (9, 15, 7)",
        explanation:
          "Post-order visits leaves first: gains returned are 9, 15, and 7. Global best reaches 15.",
        graph: {
          label: "Tree [-10, 9, 20, null, null, 15, 7]",
          nodes: [
            { id: "-10", label: "-10", x: 160, y: 25 },
            { id: "9", label: "9", x: 90, y: 85, highlight: true },
            { id: "20", label: "20", x: 230, y: 85 },
            { id: "15", label: "15", x: 185, y: 150, highlight: true },
            { id: "7", label: "7", x: 275, y: 150, highlight: true },
          ],
          edges: [
            { from: "-10", to: "9" },
            { from: "-10", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Leaf gains", value: "9 -> 9, 15 -> 15, 7 -> 7" },
          { label: "best", value: "15" },
        ],
        callout: "Leaves have no children, so their arch sum equals their own value.",
      },
      {
        title: "Step 2: Process node 20 — Arch sum hits 42!",
        explanation:
          "Arch at 20: 15 + 20 + 7 = 42 (new global best!). Return single best branch to parent -10: 20 + max(15, 7) = 35.",
        graph: {
          label: "Peak Arch Found at Node 20",
          nodes: [
            { id: "-10", label: "-10", x: 160, y: 25 },
            { id: "9", label: "9", x: 90, y: 85 },
            { id: "20", label: "20", x: 230, y: 85, highlight: true },
            { id: "15", label: "15", x: 185, y: 150, highlight: true },
            { id: "7", label: "7", x: 275, y: 150, highlight: true },
          ],
          edges: [
            { from: "-10", to: "9" },
            { from: "-10", to: "20", label: "ret 35" },
            { from: "20", to: "15", label: "+15" },
            { from: "20", to: "7", label: "+7" },
          ],
        },
        state: [
          { label: "Arch at 20", value: "15 + 20 + 7 = 42" },
          { label: "Return to -10", value: "20 + 15 = 35" },
          { label: "best", value: "42" },
        ],
        callout: "Only one branch (20 + 15 = 35) can continue upward to avoid a fork.",
      },
      {
        title: "Step 3: Process root -10 and finish",
        explanation:
          "Arch at -10: 9 + (-10) + 35 = 34. Since 34 < 42, global best stays 42. Return 42.",
        graph: {
          label: "Root Evaluated -> Return 42",
          nodes: [
            { id: "-10", label: "-10", x: 160, y: 25, highlight: true },
            { id: "9", label: "9", x: 90, y: 85 },
            { id: "20", label: "20", x: 230, y: 85 },
            { id: "15", label: "15", x: 185, y: 150 },
            { id: "7", label: "7", x: 275, y: 150 },
          ],
          edges: [
            { from: "-10", to: "9", label: "+9" },
            { from: "-10", to: "20", label: "+35" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Arch at -10", value: "9 + (-10) + 35 = 34" },
          { label: "Return best", value: "42" },
        ],
        callout: "Post-order visits every node once -> O(n) time.",
      },
    ],
  },

  127: {
    leetcodeId: 127,
    description:
      "Given two words beginWord and endWord and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord such that only one letter changes at a time and every intermediate word is in wordList. Return 0 if no such sequence exists.",
    examples: [
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
        output: "5",
        explanation: 'One shortest sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog" (5 words).',
      },
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
        output: "0",
        explanation: 'endWord "cog" is not in wordList, so no valid transformation exists.',
      },
    ],
    constraints: [
      "1 <= beginWord.length <= 10",
      "endWord.length == beginWord.length",
      "1 <= wordList.length <= 5000",
      "All words consist of lowercase English letters and are unique.",
    ],
    analogy: {
      title: "Shortest Train Route Through Wildcard Transfer Stations",
      story:
        "Think of each word as a city, and two cities share a direct train if they differ by just one letter. Instead of checking every pair of cities, group them by wildcard hubs like '*ot' or 'h*t'. Any two cities sharing a hub are 1 hop apart. Running BFS from beginWord explores cities in concentric rings of distance, guaranteeing the first time you hit endWord is the shortest route.",
      mapping: [
        {
          concept: 'Pattern map {"*ot": ["hot", "dot", "lot"]}',
          realWorld: "Wildcard transfer hubs connecting 1-letter-apart cities",
        },
        {
          concept: "BFS Queue",
          realWorld: "Expanding rings of cities reachable in 1, 2, 3... hops",
        },
        {
          concept: "Clearing pattern bucket after use",
          realWorld: "Closing a transfer hub once visited so you never loop back",
        },
      ],
    },
    simpleSolution: {
      title: "Simple BFS Scanning All Words Each Step",
      language: "python",
      timeComplexity: "O(N^2 * L)",
      spaceComplexity: "O(N * L)",
      intuition:
        "Use BFS from beginWord. For each popped word, scan every unvisited word in wordList to check if it differs by exactly 1 character.",
      code: `from collections import deque

def ladderLength(beginWord: str, endWord: str, wordList: list[str]) -> int:
    if endWord not in wordList:
        return 0
    unvisited = set(wordList)
    q = deque([(beginWord, 1)])

    while q:
        word, dist = q.popleft()
        if word == endWord:
            return dist
        for nxt in list(unvisited):
            if sum(a != b for a, b in zip(word, nxt)) == 1:
                unvisited.remove(nxt)
                q.append((nxt, dist + 1))
    return 0`,
    },
    optimalSolution: {
      title: "Optimal BFS with Wildcard Pattern Adjacency Buckets",
      language: "python",
      timeComplexity: "O(N * L^2)",
      spaceComplexity: "O(N * L^2)",
      intuition:
        "Preprocess each word into L wildcard patterns (e.g., 'hot' -> '*ot', 'h*t', 'ho*'). During BFS, look up neighbors in O(L) per pattern and clear each pattern list once used.",
      code: `from collections import defaultdict, deque

def ladderLength(beginWord: str, endWord: str, wordList: list[str]) -> int:
    if endWord not in wordList:
        return 0
    L = len(beginWord)
    buckets = defaultdict(list)
    for w in wordList:
        for i in range(L):
            buckets[w[:i] + "*" + w[i + 1:]].append(w)

    q = deque([(beginWord, 1)])
    visited = {beginWord}
    while q:
        word, dist = q.popleft()
        for i in range(L):
            pat = word[:i] + "*" + word[i + 1:]
            for nxt in buckets[pat]:
                if nxt == endWord:
                    return dist + 1
                if nxt not in visited:
                    visited.add(nxt)
                    q.append((nxt, dist + 1))
            buckets[pat].clear()
    return 0`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start BFS at level 1 ('hit')",
        explanation:
          "Queue starts with ('hit', 1). Wildcard 'h*t' links directly to 'hot' at level 2.",
        graph: {
          label: "Word Graph (Level 1 -> 2)",
          nodes: [
            { id: "hit", label: "hit", x: 35, y: 80, highlight: true },
            { id: "hot", label: "hot", x: 105, y: 80, highlight: true },
            { id: "dot", label: "dot", x: 175, y: 40 },
            { id: "lot", label: "lot", x: 175, y: 120 },
            { id: "dog", label: "dog", x: 245, y: 40 },
            { id: "cog", label: "cog", x: 305, y: 80 },
          ],
          edges: [
            { from: "hit", to: "hot", label: "h*t" },
            { from: "hot", to: "dot" },
            { from: "hot", to: "lot" },
            { from: "dot", to: "dog" },
            { from: "dog", to: "cog" },
          ],
        },
        state: [
          { label: "Queue", value: "[('hot', 2)]" },
          { label: "visited", value: "{hit, hot}" },
        ],
        callout: "Wildcard buckets find all 1-edit neighbors without scanning all N words.",
      },
      {
        title: "Step 2: Expand 'hot' (level 2 -> level 3)",
        explanation:
          "Pattern '*ot' connects 'hot' to 'dot' and 'lot'. Both enter the queue at distance 3.",
        graph: {
          label: "Level 3 Frontier: dot, lot",
          nodes: [
            { id: "hit", label: "hit", x: 35, y: 80 },
            { id: "hot", label: "hot", x: 105, y: 80 },
            { id: "dot", label: "dot", x: 175, y: 40, highlight: true },
            { id: "lot", label: "lot", x: 175, y: 120, highlight: true },
            { id: "dog", label: "dog", x: 245, y: 40 },
            { id: "cog", label: "cog", x: 305, y: 80 },
          ],
          edges: [
            { from: "hit", to: "hot" },
            { from: "hot", to: "dot", label: "*ot" },
            { from: "hot", to: "lot", label: "*ot" },
            { from: "dot", to: "dog" },
            { from: "dog", to: "cog" },
          ],
        },
        state: [
          { label: "Queue", value: "[('dot', 3), ('lot', 3)]" },
          { label: "Cleared", value: "buckets['*ot']" },
        ],
        callout: "Clearing buckets['*ot'] ensures we never re-iterate that hub.",
      },
      {
        title: "Step 3: Reach 'dog' (4) -> 'cog' (5)",
        explanation:
          "'dot' reaches 'dog' at dist 4 via 'do*'. 'dog' reaches 'cog' at dist 5 via '*og' -> return 5.",
        graph: {
          label: "Shortest Ladder Found (Length 5)",
          nodes: [
            { id: "hit", label: "hit", x: 35, y: 80, highlight: true },
            { id: "hot", label: "hot", x: 105, y: 80, highlight: true },
            { id: "dot", label: "dot", x: 175, y: 40, highlight: true },
            { id: "lot", label: "lot", x: 175, y: 120 },
            { id: "dog", label: "dog", x: 245, y: 40, highlight: true },
            { id: "cog", label: "cog", x: 305, y: 80, highlight: true },
          ],
          edges: [
            { from: "hit", to: "hot", directed: true },
            { from: "hot", to: "dot", directed: true },
            { from: "hot", to: "lot" },
            { from: "dot", to: "dog", directed: true },
            { from: "dog", to: "cog", directed: true },
          ],
        },
        state: [
          { label: "Path", value: "hit -> hot -> dot -> dog -> cog" },
          { label: "Return", value: "5" },
        ],
        callout: "BFS guarantees the first hit on endWord has the minimum possible length.",
      },
    ],
  },

  128: {
    leetcodeId: 128,
    description:
      "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence (e.g., x, x+1, x+2, ...). You must write an algorithm that runs in O(n) time.",
    examples: [
      {
        input: "nums = [100,4,200,1,3,2]",
        output: "4",
        explanation: "The longest consecutive sequence is [1, 2, 3, 4], which has length 4.",
      },
      {
        input: "nums = [0,3,7,2,5,8,4,6,0,1]",
        output: "9",
        explanation: "The longest consecutive sequence is [0, 1, 2, 3, 4, 5, 6, 7, 8], length 9.",
      },
    ],
    constraints: [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
    ],
    analogy: {
      title: "Counting Ticket Chains Only From the First Person in Line",
      story:
        "Imagine numbered raffle tickets scattered on a table. If you tried counting upward from every single ticket, you'd recount the same chain over and over. Instead, dump all tickets into a quick-lookup box and ONLY start counting upward from a ticket x when x - 1 is NOT in the box — meaning x is the true head of a chain.",
      mapping: [
        {
          concept: "num_set = set(nums)",
          realWorld: "Quick-lookup box letting you check any ticket number in O(1)",
        },
        {
          concept: "if x - 1 not in num_set",
          realWorld: "Verifying x is the very start of a consecutive chain",
        },
        {
          concept: "while curr + 1 in num_set",
          realWorld: "Walking forward through the chain once, visiting each number at most twice total",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Sort and Linear Scan",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(1)",
      intuition:
        "Sort the array so consecutive elements sit adjacent. Walk through it, skipping duplicates, extending the current streak on +1 steps, and resetting otherwise.",
      code: `def longestConsecutive(nums: list[int]) -> int:
    if not nums:
        return 0
    nums.sort()
    best = cur = 1
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            continue
        if nums[i] == nums[i - 1] + 1:
            cur += 1
            best = max(best, cur)
        else:
            cur = 1
    return best`,
    },
    optimalSolution: {
      title: "Optimal HashSet Sequence-Start Expansion",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Insert all numbers into a set. Iterate over the set and only expand upward when x - 1 is absent. Every number is touched at most once in the outer loop and once in the while loop.",
      code: `def longestConsecutive(nums: list[int]) -> int:
    num_set = set(nums)
    best = 0
    for x in num_set:
        if x - 1 not in num_set:
            curr = x
            while curr + 1 in num_set:
                curr += 1
            best = max(best, curr - x + 1)
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Put all values in num_set and test x = 100",
        explanation:
          "99 is not in num_set, so 100 is a chain start. 101 is not in num_set -> streak length 1.",
        array: {
          label: "nums = [100, 4, 200, 1, 3, 2]",
          cells: [100, 4, 200, 1, 3, 2],
          highlights: [0],
          pointers: [{ index: 0, label: "start" }],
        },
        state: [
          { label: "Check", value: "99 not in set -> expand" },
          { label: "Chain", value: "[100] (len 1)" },
          { label: "best", value: "1" },
        ],
        callout: "Only sequence heads trigger the inner while loop.",
      },
      {
        title: "Step 2: Skip x = 4 (not a chain start)",
        explanation:
          "3 IS in num_set, so 4 is inside an existing chain. Skip immediately in O(1).",
        array: {
          label: "nums",
          cells: [100, 4, 200, 1, 3, 2],
          highlights: [1, 4],
          pointers: [{ index: 1, label: "skip (3 exists)" }],
        },
        state: [
          { label: "Check", value: "3 in set -> skip 4" },
          { label: "best", value: "1" },
        ],
        callout: "Skipping non-heads prevents O(n^2) redundant counting.",
      },
      {
        title: "Step 3: Expand from x = 1 -> [1, 2, 3, 4]",
        explanation:
          "0 is not in num_set, so 1 is a head. Count 1 -> 2 -> 3 -> 4 (length 4). 200 gives length 1; 3 and 2 are skipped.",
        array: {
          label: "nums",
          cells: [100, 4, 200, 1, 3, 2],
          highlights: [1, 3, 4, 5],
          pointers: [{ index: 3, label: "head = 1" }],
        },
        state: [
          { label: "Chain", value: "1 -> 2 -> 3 -> 4 (len 4)" },
          { label: "Return best", value: "4" },
        ],
        callout: "Each element is visited at most twice overall -> strict O(n) time.",
      },
    ],
  },

  130: {
    leetcodeId: 130,
    description:
      "You are given an m x n matrix board containing 'X' and 'O'. Capture all regions that are 4-directionally surrounded by 'X' by flipping all 'O's in those regions to 'X' in-place. Any 'O' connected to the border of the board cannot be captured.",
    examples: [
      {
        input: 'board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]',
        output: '[["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]',
        explanation:
          "The bottom 'O' at (3,1) is on the border so it survives; the inner 3 'O's are completely surrounded and flipped to 'X'.",
      },
      {
        input: 'board = [["X"]]',
        output: '[["X"]]',
        explanation: "A single 'X' has no 'O' regions to capture.",
      },
    ],
    constraints: [
      "m == board.length, n == board[i].length",
      "1 <= m, n <= 200",
      "board[i][j] is 'X' or 'O'.",
    ],
    analogy: {
      title: "Flooding a Walled Island From the Ocean Coastline",
      story:
        "Instead of testing every inland lake ('O') to see if it secretly leaks to the ocean, work backward: let ocean water flood inward from every 'O' on the four outer borders, marking every reachable 'O' as 'Safe' ('#'). When the flood finishes, any 'O' still untouched is a landlocked lake that gets filled in with 'X', and every '#' is restored back to 'O'.",
      mapping: [
        {
          concept: "Border 'O' cells",
          realWorld: "Coastal inlets where ocean water enters the island",
        },
        {
          concept: "DFS/BFS marking 'O' -> '#'",
          realWorld: "Flooding all connected water cells that cannot be captured",
        },
        {
          concept: "Final pass: 'O' -> 'X', '#' -> 'O'",
          realWorld: "Capturing landlocked lakes and restoring coastal water",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Region-by-Region BFS With Border Check",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "For every unvisited 'O', collect its full connected component via BFS and record whether any cell touches the border. If none does, flip the whole component to 'X'.",
      code: `from collections import deque

def solve(board: list[list[str]]) -> None:
    rows, cols = len(board), len(board[0])
    seen = set()

    for r in range(rows):
        for c in range(cols):
            if board[r][c] == "O" and (r, c) not in seen:
                comp, touches_border = [], False
                q = deque([(r, c)])
                seen.add((r, c))
                while q:
                    x, y = q.popleft()
                    comp.append((x, y))
                    if x in (0, rows - 1) or y in (0, cols - 1):
                        touches_border = True
                    for dx, dy in ((1,0), (-1,0), (0,1), (0,-1)):
                        nx, ny = x + dx, y + dy
                        if 0 <= nx < rows and 0 <= ny < cols and board[nx][ny] == "O" and (nx, ny) not in seen:
                            seen.add((nx, ny))
                            q.append((nx, ny))
                if not touches_border:
                    for x, y in comp:
                        board[x][y] = "X"`,
    },
    optimalSolution: {
      title: "Optimal Border-First Reverse DFS (In-Place Marking)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Launch DFS only from 'O's on the 4 borders, temporarily marking safe cells as '#'. Then sweep the grid once: remaining 'O's become 'X', and '#'s revert to 'O'.",
      code: `def solve(board: list[list[str]]) -> None:
    rows, cols = len(board), len(board[0])

    def dfs(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != "O":
            return
        board[r][c] = "#"
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)

    for r in range(rows):
        dfs(r, 0)
        dfs(r, cols - 1)
    for c in range(cols):
        dfs(0, c)
        dfs(rows - 1, c)

    for r in range(rows):
        for c in range(cols):
            if board[r][c] == "O":
                board[r][c] = "X"
            elif board[r][c] == "#":
                board[r][c] = "O"`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initial Board",
        explanation:
          "Identify all 'O' cells. Only (3, 1) sits on the outer border.",
        grid: {
          label: "Initial 4x4 Board",
          rows: [
            ["X", "X", "X", "X"],
            ["X", "O", "O", "X"],
            ["X", "X", "O", "X"],
            ["X", "O", "X", "X"],
          ],
          highlights: [[3, 1]],
        },
        state: [
          { label: "Border 'O's", value: "[(3, 1)]" },
          { label: "Interior 'O's", value: "(1,1), (1,2), (2,2)" },
        ],
        callout: "Only border-connected 'O's can escape capture.",
      },
      {
        title: "Step 2: Mark Border-Connected 'O's as '#'",
        explanation:
          "DFS from (3, 1) marks it '#'. Its neighbors are all 'X', so the interior 'O's remain untouched.",
        grid: {
          label: "After Border DFS",
          rows: [
            ["X", "X", "X", "X"],
            ["X", "O", "O", "X"],
            ["X", "X", "O", "X"],
            ["X", "#", "X", "X"],
          ],
          active: [3, 1],
          highlights: [[3, 1]],
          legend: [{ symbol: "#", meaning: "Safe (border-connected)" }],
        },
        state: [
          { label: "Safe ('#')", value: "[(3, 1)]" },
          { label: "Unmarked 'O'", value: "Trapped -> will flip to 'X'" },
        ],
        callout: "Reverse thinking avoids extra visited sets and component buffers.",
      },
      {
        title: "Step 3: Final Sweep ('O' -> 'X', '#' -> 'O')",
        explanation:
          "Flip all remaining 'O's to 'X' and restore '#' at (3, 1) back to 'O'.",
        grid: {
          label: "Final Board",
          rows: [
            ["X", "X", "X", "X"],
            ["X", "X", "X", "X"],
            ["X", "X", "X", "X"],
            ["X", "O", "X", "X"],
          ],
          highlights: [
            [1, 1],
            [1, 2],
            [2, 2],
          ],
        },
        state: [
          { label: "Captured", value: "3 cells flipped to 'X'" },
          { label: "Survived", value: "(3, 1) restored to 'O'" },
        ],
        callout: "Every cell is visited at most a constant number of times -> O(m * n).",
      },
    ],
  },

  131: {
    leetcodeId: 131,
    description:
      "Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.",
    examples: [
      {
        input: 's = "aab"',
        output: '[["a","a","b"],["aa","b"]]',
        explanation: 'Both ["a","a","b"] and ["aa","b"] partition "aab" into palindromes.',
      },
      {
        input: 's = "a"',
        output: '[["a"]]',
        explanation: 'A single character "a" is trivially a palindrome.',
      },
    ],
    constraints: [
      "1 <= s.length <= 16",
      "s contains only lowercase English letters.",
    ],
    analogy: {
      title: "Slicing a Ribbon Only at Mirror-Symmetric Cuts",
      story:
        "Imagine cutting a patterned ribbon from left to right so every piece reads identically forward and backward. At your current position, try every possible next cut point. If the piece between your scissors is symmetric, place it in your tray and recursively cut the rest of the ribbon; if not, skip that cut. When you reach the ribbon's end, snapshot the tray, then backtrack to try wider cuts.",
      mapping: [
        {
          concept: "start index",
          realWorld: "Where the remaining uncut ribbon begins",
        },
        {
          concept: "is_pal[start][end]",
          realWorld: "Pre-checked lookup table telling if a slice is mirror-symmetric in O(1)",
        },
        {
          concept: "path.append / path.pop",
          realWorld: "Placing a valid slice on the tray and removing it on backtrack",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Backtracking with Inline Palindrome Check",
      language: "python",
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n)",
      intuition:
        "From index start, try every ending index end. If s[start:end+1] is a palindrome, push it onto path, recurse from end + 1, and pop on return.",
      code: `def partition(s: str) -> list[list[str]]:
    res, path = [], []
    n = len(s)

    def dfs(start: int) -> None:
        if start == n:
            res.append(path[:])
            return
        for end in range(start, n):
            sub = s[start:end + 1]
            if sub == sub[::-1]:
                path.append(sub)
                dfs(end + 1)
                path.pop()

    dfs(0)
    return res`,
    },
    optimalSolution: {
      title: "Optimal Backtracking + Precomputed Palindrome DP Table",
      language: "python",
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Precompute an n x n boolean table is_pal[l][r] in O(n^2) so every palindrome test during backtracking runs in O(1) without slicing strings repeatedly.",
      code: `def partition(s: str) -> list[list[str]]:
    n = len(s)
    is_pal = [[False] * n for _ in range(n)]
    for l in range(n - 1, -1, -1):
        for r in range(l, n):
            if s[l] == s[r] and (r - l <= 2 or is_pal[l + 1][r - 1]):
                is_pal[l][r] = True

    res, path = [], []

    def dfs(start: int) -> None:
        if start == n:
            res.append(path[:])
            return
        for end in range(start, n):
            if is_pal[start][end]:
                path.append(s[start:end + 1])
                dfs(end + 1)
                path.pop()

    dfs(0)
    return res`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Start at index 0 — try cut "a"',
        explanation:
          's[0..0] = "a" is a palindrome. Push "a" and recurse on remaining suffix "ab" (start = 1).',
        array: {
          label: 's = "aab"',
          cells: ["a", "a", "b"],
          window: [0, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "start, end" }],
        },
        state: [
          { label: "path", value: '["a"]' },
          { label: "res", value: "[]" },
        ],
        callout: "Always branch only when is_pal[start][end] is True.",
      },
      {
        title: 'Step 2: Complete first partition ["a", "a", "b"]',
        explanation:
          'From start = 1, take "a" (valid), then from start = 2 take "b" (valid). Reached end -> record ["a", "a", "b"].',
        array: {
          label: 's = "aab"',
          cells: ["a", "a", "b"],
          window: [2, 2],
          highlights: [0, 1, 2],
          pointers: [{ index: 2, label: "end" }],
        },
        state: [
          { label: "path", value: '["a", "a", "b"]' },
          { label: "res", value: '[["a","a","b"]]' },
        ],
        callout: 'Backtrack to start = 1: "ab" is NOT a palindrome, so backtrack to start = 0.',
      },
      {
        title: 'Step 3: Backtrack to 0 — take wider cut "aa" then "b"',
        explanation:
          's[0..1] = "aa" is a palindrome! Push "aa", recurse on start = 2 ("b"), record ["aa", "b"]. Next cut "aab" fails.',
        array: {
          label: 's = "aab"',
          cells: ["a", "a", "b"],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "start" },
            { index: 1, label: "end" },
          ],
        },
        state: [
          { label: "path", value: '["aa", "b"]' },
          { label: "Return res", value: '[["a","a","b"], ["aa","b"]]' },
        ],
        callout: "DP table makes every palindrome check O(1) during the search.",
      },
    ],
  },

  133: {
    leetcodeId: 133,
    description:
      "Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph. Each node contains an integer val and a list of its neighbors.",
    examples: [
      {
        input: "adjList = [[2,4],[1,3],[2,4],[1,3]]",
        output: "[[2,4],[1,3],[2,4],[1,3]]",
        explanation:
          "All 4 nodes and their undirected edges (1-2, 2-3, 3-4, 4-1) are cloned into brand-new Node objects.",
      },
      {
        input: "adjList = [[]]",
        output: "[[]]",
        explanation: "A single node with no neighbors clones to a new node with an empty neighbor list.",
      },
    ],
    constraints: [
      "The number of nodes in the graph is in the range [0, 100].",
      "1 <= Node.val <= 100",
      "Node.val is unique for each node; no repeated edges and no self-loops.",
    ],
    analogy: {
      title: "Photocopying an Address Book With Circular References",
      story:
        "Suppose you must duplicate a network of friends where Alice lists Bob and Bob lists Alice. If you blindly create a new copy every time a name appears, you'll loop forever. Instead, keep a master ledger mapping each original person to their clone. Before cloning anyone, check the ledger: if their clone already exists, hand back that existing clone immediately.",
      mapping: [
        {
          concept: "clones = {orig: Node(orig.val)}",
          realWorld: "Master ledger mapping each original node to its single deep copy",
        },
        {
          concept: "if node in clones: return clones[node]",
          realWorld: "Stopping cycles by reusing an already-created clone",
        },
        {
          concept: "clones[curr].neighbors.append(clones[nb])",
          realWorld: "Rewiring friend lists using the cloned contacts",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Two-Pass BFS (Clone All Nodes, Then Wire Edges)",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      intuition:
        "First BFS discovers every reachable node and creates its empty clone in a dictionary. Second pass iterates through all original nodes and wires their clones' neighbor lists.",
      code: `from collections import deque

def cloneGraph(node: "Node | None") -> "Node | None":
    if not node:
        return None
    clones = {node: Node(node.val)}
    q = deque([node])
    while q:
        curr = q.popleft()
        for nb in curr.neighbors:
            if nb not in clones:
                clones[nb] = Node(nb.val)
                q.append(nb)
    for orig, copy in clones.items():
        copy.neighbors = [clones[nb] for nb in orig.neighbors]
    return clones[node]`,
    },
    optimalSolution: {
      title: "Optimal Single-Pass DFS with Memo Map",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      intuition:
        "Register clones[curr] BEFORE recursing on neighbors. Whenever a cycle points back to an already-seen node, return clones[curr] directly in O(1).",
      code: `def cloneGraph(node: "Node | None") -> "Node | None":
    if not node:
        return None
    clones = {}

    def dfs(curr: "Node") -> "Node":
        if curr in clones:
            return clones[curr]
        copy = Node(curr.val)
        clones[curr] = copy
        for nb in curr.neighbors:
            copy.neighbors.append(dfs(nb))
        return copy

    return dfs(node)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Clone node 1 and register in clones map",
        explanation:
          "Create clone 1' and store clones[1] = 1' BEFORE visiting neighbors 2 and 4.",
        graph: {
          label: "Original Graph (4-cycle)",
          nodes: [
            { id: "1", label: "1 -> 1'", x: 90, y: 40, highlight: true },
            { id: "2", label: "2", x: 230, y: 40 },
            { id: "3", label: "3", x: 230, y: 140 },
            { id: "4", label: "4", x: 90, y: 140 },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "2", to: "3" },
            { from: "3", to: "4" },
            { from: "4", to: "1" },
          ],
        },
        state: [
          { label: "clones", value: "{1: 1'}" },
          { label: "Action", value: "dfs(2)" },
        ],
        callout: "Registering before recursing is what breaks infinite cycles.",
      },
      {
        title: "Step 2: Clone 2 -> 3 -> 4; cycle hits 1 in map",
        explanation:
          "DFS creates 2', 3', 4'. When 4 checks neighbor 1, 1 is ALREADY in clones -> returns 1' immediately!",
        graph: {
          label: "Cycle Detected via clones Map",
          nodes: [
            { id: "1", label: "1'", x: 90, y: 40, highlight: true },
            { id: "2", label: "2'", x: 230, y: 40 },
            { id: "3", label: "3'", x: 230, y: 140 },
            { id: "4", label: "4'", x: 90, y: 140, highlight: true },
          ],
          edges: [
            { from: "1", to: "2", directed: true },
            { from: "2", to: "3", directed: true },
            { from: "3", to: "4", directed: true },
            { from: "4", to: "1", label: "hit!", directed: true },
          ],
        },
        state: [
          { label: "clones", value: "{1:1', 2:2', 3:3', 4:4'}" },
          { label: "4'.neighbors", value: "[3', 1']" },
        ],
        callout: "Every edge is wired as DFS unwinds, with zero duplicate nodes.",
      },
      {
        title: "Step 3: Unwind DFS and return 1'",
        explanation:
          "All remaining back-edges resolve from clones in O(1). Return clones[1] = 1' as the deep copy.",
        graph: {
          label: "Complete Deep Copy",
          nodes: [
            { id: "1", label: "1'", x: 90, y: 40, highlight: true },
            { id: "2", label: "2'", x: 230, y: 40, highlight: true },
            { id: "3", label: "3'", x: 230, y: 140, highlight: true },
            { id: "4", label: "4'", x: 90, y: 140, highlight: true },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "2", to: "3" },
            { from: "3", to: "4" },
            { from: "4", to: "1" },
          ],
        },
        state: [
          { label: "Nodes cloned", value: "4 / 4" },
          { label: "Return", value: "clones[1]" },
        ],
        callout: "Visits each vertex and edge once -> O(V + E) time, O(V) space.",
      },
    ],
  },

  134: {
    leetcodeId: 134,
    description:
      "There are n gas stations along a circular route, where the amount of gas at station i is gas[i] and it costs cost[i] gas to travel from station i to station (i + 1) % n. Starting with an empty tank at one station, return the starting station's index if you can complete the circuit once clockwise, otherwise return -1. If a solution exists, it is guaranteed to be unique.",
    examples: [
      {
        input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
        output: "3",
        explanation:
          "Start at station 3 (tank = 4 -> 3 -> 6 -> 4 -> 2 -> 0) and complete the full loop.",
      },
      {
        input: "gas = [2,3,4], cost = [3,4,3]",
        output: "-1",
        explanation: "Total gas (9) is less than total cost (10), so no full circuit is possible.",
      },
    ],
    constraints: [
      "n == gas.length == cost.length",
      "1 <= n <= 10^5",
      "0 <= gas[i], cost[i] <= 10^4",
    ],
    analogy: {
      title: "Skipping Every Failing Starting Line on a Circular Track",
      story:
        "Suppose you start a circular road trip at station A and run out of fuel trying to reach station B. Could any station between A and B have gotten you past B? Never — because you arrived at every intermediate station with at least 0 fuel left over, so starting there with an empty tank leaves you even worse off! Therefore, you can skip the entire failed stretch and reset your candidate start directly to B + 1.",
      mapping: [
        {
          concept: "sum(gas) < sum(cost)",
          realWorld: "More total fuel burned than exists on the whole loop -> impossible",
        },
        {
          concept: "tank < 0 -> start = i + 1, tank = 0",
          realWorld: "Discarding the entire failed segment and trying the next station",
        },
        {
          concept: "Single-pass surviving start",
          realWorld: "The unique station whose surplus carries you through the deficit ahead",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (Simulate From Every Station)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Try every index i as the starting station and simulate all n hops modulo n. Return the first i where the tank never drops below 0.",
      code: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:
    n = len(gas)
    for start in range(n):
        tank = 0
        ok = True
        for step in range(n):
            i = (start + step) % n
            tank += gas[i] - cost[i]
            if tank < 0:
                ok = False
                break
        if ok:
            return start
    return -1`,
    },
    optimalSolution: {
      title: "Optimal One-Pass Greedy Deficit Reset",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Track total_net across all stations and current tank from candidate start. Whenever tank < 0, reset start = i + 1 and tank = 0. At the end, if total_net >= 0, start is guaranteed to succeed.",
      code: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:
    total_net = 0
    tank = 0
    start = 0

    for i in range(len(gas)):
        diff = gas[i] - cost[i]
        total_net += diff
        tank += diff
        if tank < 0:
            start = i + 1
            tank = 0

    return start if total_net >= 0 else -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute net diffs gas[i] - cost[i]",
        explanation:
          "For gas=[1,2,3,4,5], cost=[3,4,5,1,2], net diffs are [-2, -2, -2, +3, +3]. Start at index 0.",
        array: {
          label: "net = gas[i] - cost[i]",
          cells: [-2, -2, -2, 3, 3],
          highlights: [0],
          pointers: [{ index: 0, label: "start, i" }],
        },
        state: [
          { label: "tank", value: "-2 (< 0!)" },
          { label: "Action", value: "Reset start = 1, tank = 0" },
        ],
        callout: "Station 0 immediately goes negative, so it cannot be the start.",
      },
      {
        title: "Step 2: Stations 1 and 2 also fail",
        explanation:
          "At i = 1, tank = -2 -> reset start = 2. At i = 2, tank = -2 -> reset start = 3, tank = 0.",
        array: {
          label: "net = gas[i] - cost[i]",
          cells: [-2, -2, -2, 3, 3],
          highlights: [1, 2],
          pointers: [
            { index: 2, label: "i (fail)" },
            { index: 3, label: "new start" },
          ],
        },
        state: [
          { label: "total_net", value: "-6" },
          { label: "start", value: "3" },
          { label: "tank", value: "0" },
        ],
        callout: "Stations 0, 1, 2 are all eliminated in O(1) each.",
      },
      {
        title: "Step 3: Stations 3 and 4 build +6 surplus -> return 3",
        explanation:
          "i = 3: tank = +3. i = 4: tank = +6. End of array reached with total_net = -6 + 6 = 0 >= 0 -> return 3.",
        array: {
          label: "net = gas[i] - cost[i]",
          cells: [-2, -2, -2, 3, 3],
          window: [3, 4],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "start" },
            { index: 4, label: "i" },
          ],
        },
        state: [
          { label: "tank", value: "+6" },
          { label: "total_net", value: "0 (>= 0)" },
          { label: "Return", value: "3" },
        ],
        callout: "Because total_net >= 0, the +6 surplus covers the -6 deficit on [0..2].",
      },
    ],
  },

  136: {
    leetcodeId: 136,
    description:
      "Given a non-empty array of integers nums, every element appears twice except for one element which appears only once. Find and return that single element in O(n) time and O(1) extra space.",
    examples: [
      {
        input: "nums = [2,2,1]",
        output: "1",
        explanation: "2 appears twice and cancels out; 1 appears once.",
      },
      {
        input: "nums = [4,1,2,1,2]",
        output: "4",
        explanation: "1 and 2 each appear twice; 4 is the unique number.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 3 * 10^4",
      "-3 * 10^4 <= nums[i] <= 3 * 10^4",
      "Every element appears twice except for one element which appears once.",
    ],
    analogy: {
      title: "Light Switches Toggled Twice Return to Off",
      story:
        "Imagine a row of light switches all starting in the OFF position, where each number flips a specific subset of switches (its binary 1-bits). Because XOR is commutative and associative, flipping the same pattern of switches twice always returns them to their original state. After every number toggles its switches, every duplicate pair completely erases itself, leaving only the single unpaired number lit up.",
      mapping: [
        {
          concept: "a ^ a == 0",
          realWorld: "Toggling the exact same switches twice cancels out to OFF",
        },
        {
          concept: "a ^ 0 == a",
          realWorld: "Toggling switches from OFF leaves that number's bit pattern lit",
        },
        {
          concept: "ans ^= x",
          realWorld: "Applying each number's switch pattern in any order",
        },
      ],
    },
    simpleSolution: {
      title: "Simple HashMap Frequency Counter",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Count occurrences of every number in a dictionary and return the key whose count is 1.",
      code: `from collections import Counter

def singleNumber(nums: list[int]) -> int:
    counts = Counter(nums)
    for x, freq in counts.items():
        if freq == 1:
            return x
    return 0`,
    },
    optimalSolution: {
      title: "Optimal Bitwise XOR Accumulation (O(1) Space)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "XOR all numbers together. Every pair of equal numbers cancels to 0, leaving 0 ^ unique = unique.",
      code: `def singleNumber(nums: list[int]) -> int:
    ans = 0
    for x in nums:
        ans ^= x
    return ans`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start ans = 0, XOR with 4 and 1",
        explanation:
          "0 ^ 4 = 4 (100b). Then 4 ^ 1 = 5 (101b).",
        array: {
          label: "nums = [4, 1, 2, 1, 2]",
          cells: [4, 1, 2, 1, 2],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "i" }],
        },
        state: [
          { label: "ans", value: "4 ^ 1 = 5 (101b)" },
        ],
        callout: "Order doesn't matter because XOR is commutative and associative.",
      },
      {
        title: "Step 2: XOR with 2, then cancel 1",
        explanation:
          "5 ^ 2 = 7 (111b). Next element is 1: 7 ^ 1 = 6 (110b) — both 1s have now canceled out!",
        array: {
          label: "nums",
          cells: [4, 1, 2, 1, 2],
          window: [0, 3],
          highlights: [1, 3],
          pointers: [{ index: 3, label: "1 cancels 1" }],
        },
        state: [
          { label: "ans", value: "6 (110b = 4 ^ 2)" },
        ],
        callout: "Every duplicate pair evaporates automatically.",
      },
      {
        title: "Step 3: Cancel 2 -> return 4",
        explanation:
          "6 ^ 2 = 4 (100b). Both 2s cancel out, leaving the unique element 4.",
        array: {
          label: "nums",
          cells: [4, 1, 2, 1, 2],
          highlights: [0],
          pointers: [{ index: 4, label: "2 cancels 2" }],
        },
        state: [
          { label: "ans", value: "4 (100b)" },
          { label: "Return", value: "4" },
        ],
        callout: "Zero extra memory, single linear pass -> O(n) time, O(1) space.",
      },
    ],
  },

  137: {
    leetcodeId: 137,
    description:
      "Given an integer array nums where every element appears three times except for one, which appears exactly once, find and return the single element. Your algorithm must run in O(n) time and O(1) extra space.",
    examples: [
      {
        input: "nums = [2,2,3,2]",
        output: "3",
        explanation: "2 appears three times; 3 appears once.",
      },
      {
        input: "nums = [0,1,0,1,0,1,99]",
        output: "99",
        explanation: "0 and 1 each appear three times; 99 appears once.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 3 * 10^4",
      "-2^31 <= nums[i] <= 2^31 - 1",
      "Each element appears exactly three times except for one element which appears once.",
    ],
    analogy: {
      title: "A 3-State Click Counter for Every Bit Column",
      story:
        "Standard XOR is a mod-2 click counter (0 -> 1 -> 0). Here duplicates come in triples, so we need a mod-3 click counter (0 -> 1 -> 2 -> 0) running independently in every bit position! Using two bitmasks, `ones` and `twos`, each bit column tracks whether we've seen a 1-bit once, twice, or three times (which resets back to 0). At the end, every tripled number resets to 0, leaving the unique number in `ones`.",
      mapping: [
        {
          concept: "ones = (ones ^ x) & ~twos",
          realWorld: "Moves bit count 0 -> 1, or clears it when advancing to 2 or resetting from 2",
        },
        {
          concept: "twos = (twos ^ x) & ~ones",
          realWorld: "Moves bit count 1 -> 2, or resets 2 -> 0 on the 3rd occurrence",
        },
        {
          concept: "return ones",
          realWorld: "All bits seen 1 (mod 3) times form the unique number",
        },
      ],
    },
    simpleSolution: {
      title: "Simple 32-Bit Column Counting Mod 3",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "For each of the 32 bit positions, count how many numbers have that bit set. Take count % 3 to recover the unique number's bit (adjusting bit 31 for two's complement negatives).",
      code: `def singleNumber(nums: list[int]) -> int:
    ans = 0
    for bit in range(32):
        cnt = sum((x >> bit) & 1 for x in nums)
        if cnt % 3:
            if bit == 31:
                ans -= (1 << 31)
            else:
                ans |= (1 << bit)
    return ans`,
    },
    optimalSolution: {
      title: "Optimal Bitwise Mod-3 State Machine (ones & twos)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Maintain two bitmasks `ones` and `twos` representing bits seen 1 and 2 times (mod 3). Two bitwise lines update all 32 bit columns in parallel in O(1) per element.",
      code: `def singleNumber(nums: list[int]) -> int:
    ones = 0
    twos = 0
    for x in nums:
        ones = (ones ^ x) & ~twos
        twos = (twos ^ x) & ~ones
    return ones`,
    },
    diagramSteps: [
      {
        title: "Step 1: Process first 2 (10b) -> count becomes 1",
        explanation:
          "ones = (0 ^ 2) & ~0 = 2 (10b). twos = (0 ^ 2) & ~2 = 0. Bit 1 has been seen once.",
        array: {
          label: "nums = [2, 2, 3, 2]",
          cells: [2, 2, 3, 2],
          highlights: [0],
          pointers: [{ index: 0, label: "x = 2" }],
        },
        state: [
          { label: "ones", value: "2 (10b)" },
          { label: "twos", value: "0 (00b)" },
        ],
        callout: "State (ones, twos) transitions: (0,0) -> (1,0) -> (0,1) -> (0,0).",
      },
      {
        title: "Step 2: Process second 2 -> count becomes 2",
        explanation:
          "ones = (2 ^ 2) & ~0 = 0. twos = (0 ^ 2) & ~0 = 2 (10b). Bit 1 moves from ones to twos.",
        array: {
          label: "nums",
          cells: [2, 2, 3, 2],
          highlights: [1],
          pointers: [{ index: 1, label: "x = 2" }],
        },
        state: [
          { label: "ones", value: "0 (00b)" },
          { label: "twos", value: "2 (10b)" },
        ],
        callout: "Seeing bit 1 a second time promotes it into twos.",
      },
      {
        title: "Step 3: Process 3 (11b) -> bit 1 resets, bit 0 enters ones",
        explanation:
          "Bit 1 hits its 3rd occurrence and resets to (0,0). Bit 0 enters ones (01b). Now ones = 1, twos = 0.",
        array: {
          label: "nums",
          cells: [2, 2, 3, 2],
          highlights: [2],
          pointers: [{ index: 2, label: "x = 3" }],
        },
        state: [
          { label: "ones", value: "1 (01b)" },
          { label: "twos", value: "0 (00b)" },
        ],
        callout: "Each bit column runs its own mod-3 counter independently.",
      },
      {
        title: "Step 4: Process final 2 (10b) -> return ones = 3",
        explanation:
          "ones = (1 ^ 2) & ~0 = 3 (11b). twos = (0 ^ 2) & ~3 = 0. Return ones = 3!",
        array: {
          label: "nums",
          cells: [2, 2, 3, 2],
          highlights: [2],
          pointers: [{ index: 3, label: "x = 2" }],
        },
        state: [
          { label: "ones", value: "3 (11b)" },
          { label: "twos", value: "0 (00b)" },
          { label: "Return", value: "3" },
        ],
        callout: "2 operations per element -> O(n) time, O(1) space, works for negatives too.",
      },
    ],
  },

  138: {
    leetcodeId: 138,
    description:
      "A linked list of length n is given such that each node contains an additional random pointer, which could point to any node in the list or null. Construct and return a deep copy of the list where none of the pointers in the new list point to nodes in the original list.",
    examples: [
      {
        input: "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
        output: "[[7,null],[13,0],[11,4],[10,2],[1,0]]",
        explanation:
          "Every node value, next pointer, and random pointer structure is duplicated with fresh Node instances.",
      },
      {
        input: "head = [[1,1],[2,1]]",
        output: "[[1,1],[2,1]]",
        explanation: "Node 1's random points to node 2 (index 1); node 2's random points to itself.",
      },
    ],
    constraints: [
      "0 <= n <= 1000",
      "-10^4 <= Node.val <= 10^4",
      "Node.random is null or points to some node in the linked list.",
    ],
    analogy: {
      title: "Standing Every Twin Right Behind Their Original Before Separating",
      story:
        "Imagine a line of people where each person is pointing a laser at some random person in the line, and you must clone the line without writing down a lookup directory. Have each clone stand immediately behind their original (A -> A' -> B -> B'). Now, if A points at C, where is C's clone? Standing right behind C (C.next)! Once every clone copies its laser target, unzip the two interleaved lines apart.",
      mapping: [
        {
          concept: "Interleave: A -> A' -> B -> B'",
          realWorld: "Placing each clone directly behind its original removes the need for a HashMap",
        },
        {
          concept: "curr.next.random = curr.random.next",
          realWorld: "Finding any target's clone simply by stepping one spot behind the target",
        },
        {
          concept: "Unzip original and cloned lists",
          realWorld: "Separating the two lines cleanly while restoring the original list",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Two-Pass HashMap Clone",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Pass 1 creates a clone for every node and stores clones[orig] = copy. Pass 2 wires copy.next and copy.random using the dictionary.",
      code: `def copyRandomList(head: "Node | None") -> "Node | None":
    if not head:
        return None
    clones = {None: None}
    curr = head
    while curr:
        clones[curr] = Node(curr.val)
        curr = curr.next

    curr = head
    while curr:
        clones[curr].next = clones[curr.next]
        clones[curr].random = clones[curr.random]
        curr = curr.next
    return clones[head]`,
    },
    optimalSolution: {
      title: "Optimal O(1) Space Node Interleaving (3 Passes)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Pass 1 inserts each clone right after its original. Pass 2 assigns clone.random = orig.random.next. Pass 3 unzips the interleaved list back into original and clone lists.",
      code: `def copyRandomList(head: "Node | None") -> "Node | None":
    if not head:
        return None

    curr = head
    while curr:
        nxt = curr.next
        curr.next = Node(curr.val, nxt)
        curr = nxt

    curr = head
    while curr:
        if curr.random:
            curr.next.random = curr.random.next
        curr = curr.next.next

    copy_head = head.next
    curr = head
    while curr:
        copy = curr.next
        curr.next = copy.next
        copy.next = copy.next.next if copy.next else None
        curr = curr.next
    return copy_head`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pass 1 — Interleave clones after originals",
        explanation:
          "Original list 7 -> 13 (with 13.random = 7) becomes 7 -> 7' -> 13 -> 13'.",
        graph: {
          label: "Interleaved List",
          nodes: [
            { id: "7", label: "7", x: 40, y: 80 },
            { id: "7c", label: "7'", x: 115, y: 80, highlight: true },
            { id: "13", label: "13", x: 195, y: 80 },
            { id: "13c", label: "13'", x: 275, y: 80, highlight: true },
          ],
          edges: [
            { from: "7", to: "7c", directed: true },
            { from: "7c", to: "13", directed: true },
            { from: "13", to: "13c", directed: true },
            { from: "13", to: "7", label: "rand", directed: true },
          ],
        },
        state: [
          { label: "Pass", value: "1 / 3 (Interleave)" },
          { label: "Rule", value: "orig.next == orig'" },
        ],
        callout: "Every original node now sits immediately before its own clone.",
      },
      {
        title: "Step 2: Pass 2 — Copy random pointers via .random.next",
        explanation:
          "13.random is 7, so 13'.random = 7.next = 7'. Works for any target in O(1) without a HashMap!",
        graph: {
          label: "Assigning Clone Random Pointers",
          nodes: [
            { id: "7", label: "7", x: 40, y: 80 },
            { id: "7c", label: "7'", x: 115, y: 80, highlight: true },
            { id: "13", label: "13", x: 195, y: 80 },
            { id: "13c", label: "13'", x: 275, y: 80, highlight: true },
          ],
          edges: [
            { from: "7", to: "7c", directed: true },
            { from: "7c", to: "13", directed: true },
            { from: "13", to: "13c", directed: true },
            { from: "13c", to: "7c", label: "rand", directed: true },
          ],
        },
        state: [
          { label: "Pass", value: "2 / 3 (Random links)" },
          { label: "13'.random", value: "13.random.next = 7'" },
        ],
        callout: "O(1) lookup of any cloned node via .next.",
      },
      {
        title: "Step 3: Pass 3 — Unzip into original and cloned lists",
        explanation:
          "Restore 7 -> 13 and extract 7' -> 13' (with 13'.random = 7'). Return 7'.",
        graph: {
          label: "Unzipped Lists (Original Restored + Deep Copy)",
          nodes: [
            { id: "7", label: "7", x: 80, y: 40 },
            { id: "13", label: "13", x: 220, y: 40 },
            { id: "7c", label: "7'", x: 80, y: 120, highlight: true },
            { id: "13c", label: "13'", x: 220, y: 120, highlight: true },
          ],
          edges: [
            { from: "7", to: "13", directed: true },
            { from: "13", to: "7", label: "rand", directed: true },
            { from: "7c", to: "13c", directed: true },
            { from: "13c", to: "7c", label: "rand", directed: true },
          ],
        },
        state: [
          { label: "Pass", value: "3 / 3 (Unzip)" },
          { label: "Extra space", value: "O(1)" },
        ],
        callout: "Three linear passes achieve O(n) time and O(1) auxiliary space.",
      },
    ],
  },

  139: {
    leetcodeId: 139,
    description:
      "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. The same word in the dictionary may be reused multiple times.",
    examples: [
      {
        input: 's = "leetcode", wordDict = ["leet","code"]',
        output: "true",
        explanation: '"leetcode" can be segmented as "leet code".',
      },
      {
        input: 's = "catsandog", wordDict = ["cats","dog","sand","and","cat"]',
        output: "false",
        explanation: 'No combination of dictionary words covers "catsandog" completely.',
      },
    ],
    constraints: [
      "1 <= s.length <= 300",
      "1 <= wordDict.length <= 1000",
      "1 <= wordDict[i].length <= 20",
      "s and wordDict[i] consist of only lowercase English letters.",
    ],
    analogy: {
      title: "Stepping Stones Across a River Using Approved Plank Lengths",
      story:
        "Think of the string as a river of length n with posts at indices 0 through n. You start safely on post 0 (dp[0] = True). Each dictionary word is a plank that can bridge from an earlier reachable post j to post i if the text s[j:i] matches that word. Mark post i reachable as soon as ANY reachable post j can bridge to it. You succeed if you reach the far bank dp[n].",
      mapping: [
        {
          concept: "dp[i] == True",
          realWorld: "Post i is safely reachable from the starting bank",
        },
        {
          concept: "dp[j] and s[j:i] in word_set",
          realWorld: "A valid dictionary plank bridging from reachable post j to post i",
        },
        {
          concept: "max_len bound on plank length",
          realWorld: "Never checking backward farther than the longest word in wordDict",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Top-Down DFS with Memoization",
      language: "python",
      timeComplexity: "O(n^2 * L)",
      spaceComplexity: "O(n + D)",
      intuition:
        "Try matching every dictionary word at the current index i. Memoize failed/succeeded indices so each starting position is solved once.",
      code: `from functools import lru_cache

def wordBreak(s: str, wordDict: list[str]) -> bool:
    word_set = set(wordDict)
    n = len(s)

    @lru_cache(maxsize=None)
    def can_break(i: int) -> bool:
        if i == n:
            return True
        for j in range(i + 1, n + 1):
            if s[i:j] in word_set and can_break(j):
                return True
        return False

    return can_break(0)`,
    },
    optimalSolution: {
      title: "Optimal Bottom-Up 1D DP Bounded by Max Word Length",
      language: "python",
      timeComplexity: "O(n * max_len^2)",
      spaceComplexity: "O(n + D)",
      intuition:
        "Let dp[i] mean s[:i] can be segmented. For each i from 1 to n, only check split points j within max_len characters behind i. Break early as soon as dp[i] turns True.",
      code: `def wordBreak(s: str, wordDict: list[str]) -> bool:
    word_set = set(wordDict)
    max_len = max((len(w) for w in word_set), default=0)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True

    for i in range(1, n + 1):
        for j in range(max(0, i - max_len), i):
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break
    return dp[n]`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Initialize dp[0] = True for s = "leetcode"',
        explanation:
          'Empty prefix "" is trivially valid (dp[0] = T). Indices 1..3 ("l", "le", "lee") match no word.',
        array: {
          label: 'dp[0..8] for "leetcode"',
          cells: ["T", "F", "F", "F", "F", "F", "F", "F", "F"],
          highlights: [0],
          pointers: [{ index: 0, label: "base" }],
        },
        state: [
          { label: "wordDict", value: '{"leet", "code"}' },
          { label: "dp[0..3]", value: "[T, F, F, F]" },
        ],
        callout: "dp[i] represents whether prefix s[:i] can be broken into dictionary words.",
      },
      {
        title: 'Step 2: i = 4 — "leet" bridges dp[0] -> dp[4]',
        explanation:
          'At i = 4, j = 0 has dp[0] == True and s[0:4] == "leet" in word_set. Mark dp[4] = True!',
        array: {
          label: 'dp[0..8] for "leetcode"',
          cells: ["T", "F", "F", "F", "T", "F", "F", "F", "F"],
          window: [0, 4],
          highlights: [0, 4],
          pointers: [
            { index: 0, label: "j" },
            { index: 4, label: "i (leet)" },
          ],
        },
        state: [
          { label: "Match", value: 'dp[0] and "leet" in set' },
          { label: "dp[4]", value: "True" },
        ],
        callout: "Prefix 'leet' is now a valid stepping stone for the rest of the string.",
      },
      {
        title: 'Step 3: i = 8 — "code" bridges dp[4] -> dp[8]',
        explanation:
          'Positions 5..7 fail. At i = 8, j = 4 has dp[4] == True and s[4:8] == "code" in word_set -> dp[8] = True. Return True!',
        array: {
          label: 'dp[0..8] for "leetcode"',
          cells: ["T", "F", "F", "F", "T", "F", "F", "F", "T"],
          window: [4, 8],
          highlights: [4, 8],
          pointers: [
            { index: 4, label: "j" },
            { index: 8, label: "i (code)" },
          ],
        },
        state: [
          { label: "Match", value: 'dp[4] and "code" in set' },
          { label: "Return dp[8]", value: "True" },
        ],
        callout: "Bounding lookback by max_len keeps inner loop <= 20 iterations.",
      },
    ],
  },

  141: {
    leetcodeId: 141,
    description:
      "Given head, the head of a linked list, determine if the linked list has a cycle in it (i.e., some node can be reached again by continuously following the next pointer). Return true if there is a cycle, otherwise return false.",
    examples: [
      {
        input: "head = [3,2,0,-4], pos = 1",
        output: "true",
        explanation: "The tail (-4) links back to node 2 (index 1), forming a cycle.",
      },
      {
        input: "head = [1], pos = -1",
        output: "false",
        explanation: "Node 1 points to null, so there is no cycle.",
      },
    ],
    constraints: [
      "The number of nodes in the list is in the range [0, 10^4].",
      "-10^5 <= Node.val <= 10^5",
      "Follow-up: solve using O(1) extra memory.",
    ],
    analogy: {
      title: "Two Runners on a Track: Fast Always Laps Slow",
      story:
        "Put a jogger (slow, 1 step per second) and a sprinter (fast, 2 steps per second) on a path. If the path is a straight road ending in a dead end, the sprinter reaches the finish line first. If the path loops into a circular track, both enter the loop and the sprinter closes the gap by 1 step every second — guaranteeing an exact collision without ever marking the pavement.",
      mapping: [
        {
          concept: "slow = slow.next",
          realWorld: "Jogger advancing 1 node per tick",
        },
        {
          concept: "fast = fast.next.next",
          realWorld: "Sprinter advancing 2 nodes per tick (closing loop gap by 1)",
        },
        {
          concept: "slow == fast",
          realWorld: "Sprinter laps the jogger -> proves a cycle exists",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Visited HashSet",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Traverse the list storing visited node references in a set. If you encounter a node already in the set, a cycle exists.",
      code: `def hasCycle(head: "ListNode | None") -> bool:
    seen = set()
    curr = head
    while curr:
        if curr in seen:
            return True
        seen.add(curr)
        curr = curr.next
    return False`,
    },
    optimalSolution: {
      title: "Optimal Floyd's Tortoise and Hare (O(1) Space)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Advance slow by 1 and fast by 2. If fast hits None, there is no cycle. If slow meets fast, a cycle is guaranteed.",
      code: `def hasCycle(head: "ListNode | None") -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start both pointers at head (3)",
        explanation:
          "List is 3 -> 2 -> 0 -> -4 -> (back to 2). Initialize slow = 3, fast = 3.",
        graph: {
          label: "Initial State (S, F at 3)",
          nodes: [
            { id: "3", label: "3 (S,F)", x: 40, y: 80, highlight: true },
            { id: "2", label: "2", x: 120, y: 80 },
            { id: "0", label: "0", x: 200, y: 40 },
            { id: "-4", label: "-4", x: 200, y: 120 },
          ],
          edges: [
            { from: "3", to: "2", directed: true },
            { from: "2", to: "0", directed: true },
            { from: "0", to: "-4", directed: true },
            { from: "-4", to: "2", directed: true },
          ],
        },
        state: [
          { label: "slow", value: "3" },
          { label: "fast", value: "3" },
        ],
        callout: "Check slow == fast AFTER moving so we don't trigger on step 0.",
      },
      {
        title: "Step 2: Tick 1 & 2 — Both enter the cycle",
        explanation:
          "Tick 1: slow=2, fast=0. Tick 2: slow=0, fast=2. Fast is now 1 step behind slow in the 3-node loop.",
        graph: {
          label: "After 2 Ticks (S=0, F=2)",
          nodes: [
            { id: "3", label: "3", x: 40, y: 80 },
            { id: "2", label: "2 (F)", x: 120, y: 80, highlight: true },
            { id: "0", label: "0 (S)", x: 200, y: 40, highlight: true },
            { id: "-4", label: "-4", x: 200, y: 120 },
          ],
          edges: [
            { from: "3", to: "2", directed: true },
            { from: "2", to: "0", directed: true },
            { from: "0", to: "-4", directed: true },
            { from: "-4", to: "2", directed: true },
          ],
        },
        state: [
          { label: "slow", value: "0" },
          { label: "fast", value: "2" },
        ],
        callout: "Gap shrinks by 1 node every tick so fast can never jump over slow.",
      },
      {
        title: "Step 3: Tick 3 — Collision at node -4 -> return True",
        explanation:
          "slow moves 0 -> -4; fast moves 2 -> 0 -> -4. slow is fast -> cycle confirmed!",
        graph: {
          label: "Collision at -4 (Return True)",
          nodes: [
            { id: "3", label: "3", x: 40, y: 80 },
            { id: "2", label: "2", x: 120, y: 80 },
            { id: "0", label: "0", x: 200, y: 40 },
            { id: "-4", label: "-4 (S=F)", x: 200, y: 120, highlight: true },
          ],
          edges: [
            { from: "3", to: "2", directed: true },
            { from: "2", to: "0", directed: true },
            { from: "0", to: "-4", directed: true },
            { from: "-4", to: "2", directed: true },
          ],
        },
        state: [
          { label: "slow == fast", value: "node -4" },
          { label: "Return", value: "True" },
        ],
        callout: "O(n) time and O(1) space with zero modification to the list.",
      },
    ],
  },

  142: {
    leetcodeId: 142,
    description:
      "Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null. Do not modify the linked list.",
    examples: [
      {
        input: "head = [3,2,0,-4], pos = 1",
        output: "tail connects to node index 1 (val = 2)",
        explanation: "The cycle starts at node 2 (index 1).",
      },
      {
        input: "head = [1], pos = -1",
        output: "no cycle (null)",
        explanation: "There is no cycle in the linked list, so return None.",
      },
    ],
    constraints: [
      "The number of nodes in the list is in the range [0, 10^4].",
      "-10^5 <= Node.val <= 10^5",
      "Follow-up: solve using O(1) memory.",
    ],
    analogy: {
      title: "The Entrance Gate Math of a Looped Racetrack",
      story:
        "Suppose the straight entry road to a circular track has length a, and the sprinter (2x speed) meets the jogger (1x speed) at distance b past the entrance gate. Because the sprinter ran twice as far, the remaining distance from the meeting spot forward to the entrance gate equals a (modulo full laps). So if you send one walker from the start of the road and another from the meeting spot at the SAME 1-step speed, they are guaranteed to shake hands right at the entrance gate!",
      mapping: [
        {
          concept: "Phase 1: slow (1x) meets fast (2x)",
          realWorld: "Confirming a loop exists and finding the meeting marker inside it",
        },
        {
          concept: "Phase 2: reset ptr = head, advance both by 1",
          realWorld: "Two equal-speed walkers starting at head and at the meeting spot",
        },
        {
          concept: "ptr == slow",
          realWorld: "Exact handshake at the cycle entrance node",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Visited HashSet",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Walk the list adding each node to a set. The very first node already present in the set is the cycle entrance.",
      code: `def detectCycle(head: "ListNode | None") -> "ListNode | None":
    seen = set()
    curr = head
    while curr:
        if curr in seen:
            return curr
        seen.add(curr)
        curr = curr.next
    return None`,
    },
    optimalSolution: {
      title: "Optimal Floyd's Two-Phase Algorithm (O(1) Space)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Phase 1 finds the meeting point of slow (1x) and fast (2x). Phase 2 starts a pointer at head and advances both head-pointer and slow by 1 step until they meet at the cycle start.",
      code: `def detectCycle(head: "ListNode | None") -> "ListNode | None":
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            ptr = head
            while ptr is not slow:
                ptr = ptr.next
                slow = slow.next
            return ptr
    return None`,
    },
    diagramSteps: [
      {
        title: "Step 1: Phase 1 — Slow & Fast meet inside cycle at -4",
        explanation:
          "Entry distance a = 1 (3 -> 2). After 3 ticks, slow and fast collide at node -4 (b = 2 steps past entrance 2).",
        graph: {
          label: "Phase 1 Collision at -4",
          nodes: [
            { id: "3", label: "3", x: 40, y: 80 },
            { id: "2", label: "2 (gate)", x: 120, y: 80 },
            { id: "0", label: "0", x: 200, y: 40 },
            { id: "-4", label: "-4 (S=F)", x: 200, y: 120, highlight: true },
          ],
          edges: [
            { from: "3", to: "2", label: "a=1", directed: true },
            { from: "2", to: "0", directed: true },
            { from: "0", to: "-4", directed: true },
            { from: "-4", to: "2", label: "c-b=1", directed: true },
          ],
        },
        state: [
          { label: "Phase 1", value: "Met at -4" },
          { label: "Math", value: "a = 1, remaining to gate = 1" },
        ],
        callout: "Distance from head to gate equals distance from meeting point to gate (mod loop length).",
      },
      {
        title: "Step 2: Phase 2 — Place ptr at head (3), keep slow at -4",
        explanation:
          "Both ptr (at 3) and slow (at -4) now move 1 step at a time.",
        graph: {
          label: "Phase 2 Start (ptr=3, slow=-4)",
          nodes: [
            { id: "3", label: "3 (ptr)", x: 40, y: 80, highlight: true },
            { id: "2", label: "2 (gate)", x: 120, y: 80 },
            { id: "0", label: "0", x: 200, y: 40 },
            { id: "-4", label: "-4 (S)", x: 200, y: 120, highlight: true },
          ],
          edges: [
            { from: "3", to: "2", directed: true },
            { from: "2", to: "0", directed: true },
            { from: "0", to: "-4", directed: true },
            { from: "-4", to: "2", directed: true },
          ],
        },
        state: [
          { label: "ptr", value: "3" },
          { label: "slow", value: "-4" },
        ],
        callout: "Both walkers advance at identical 1-step speed.",
      },
      {
        title: "Step 3: After 1 step, both meet at node 2 -> return 2",
        explanation:
          "ptr moves 3 -> 2; slow moves -4 -> 2. ptr is slow -> return node 2!",
        graph: {
          label: "Cycle Entrance Found (Node 2)",
          nodes: [
            { id: "3", label: "3", x: 40, y: 80 },
            { id: "2", label: "2 (ptr=S)", x: 120, y: 80, highlight: true },
            { id: "0", label: "0", x: 200, y: 40 },
            { id: "-4", label: "-4", x: 200, y: 120 },
          ],
          edges: [
            { from: "3", to: "2", directed: true },
            { from: "2", to: "0", directed: true },
            { from: "0", to: "-4", directed: true },
            { from: "-4", to: "2", directed: true },
          ],
        },
        state: [
          { label: "ptr == slow", value: "node 2" },
          { label: "Return", value: "Node(2)" },
        ],
        callout: "Finds the exact cycle entry in O(n) time and O(1) space.",
      },
    ],
  },

  153: {
    leetcodeId: 153,
    description:
      "Suppose a sorted array of unique elements of length n is rotated between 1 and n times. Given the rotated array nums, return the minimum element of this array in O(log n) time.",
    examples: [
      {
        input: "nums = [3,4,5,1,2]",
        output: "1",
        explanation: "The original array [1,2,3,4,5] was rotated 3 times; the minimum is 1.",
      },
      {
        input: "nums = [4,5,6,7,0,1,2]",
        output: "0",
        explanation: "The pivot drops from 7 to 0, so the minimum element is 0.",
      },
    ],
    constraints: [
      "n == nums.length",
      "1 <= n <= 5000",
      "-5000 <= nums[i] <= 5000",
      "All integers in nums are unique.",
    ],
    analogy: {
      title: "Finding the Cliff Drop Between Two Sorted Ramps",
      story:
        "A rotated sorted array is two upward-sloping ramps placed side by side: a higher left ramp and a lower right ramp, with the minimum sitting right at the bottom of the cliff drop. Compare the midpoint against the rightmost element: if mid is higher than right, you are on the upper left ramp, so the cliff MUST lie strictly to the right (`lo = mid + 1`). Otherwise you are already on the lower right ramp, so the minimum is at `mid` or to its left (`hi = mid`).",
      mapping: [
        {
          concept: "nums[mid] > nums[hi]",
          realWorld: "Midpoint is on the upper left ramp -> minimum is strictly right of mid",
        },
        {
          concept: "nums[mid] <= nums[hi]",
          realWorld: "Midpoint is on the lower right ramp -> keep mid as a candidate (hi = mid)",
        },
        {
          concept: "lo == hi",
          realWorld: "Search interval collapses onto the exact bottom of the cliff",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Linear Scan",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Scan through the array keeping track of the smallest element seen.",
      code: `def findMin(nums: list[int]) -> int:
    best = nums[0]
    for x in nums[1:]:
        if x < best:
            best = x
    return best`,
    },
    optimalSolution: {
      title: "Optimal Binary Search Comparing Mid With Right Endpoint",
      language: "python",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      intuition:
        "Use half-open convergence `while lo < hi`. Comparing nums[mid] against nums[hi] reliably tells which sorted half mid belongs to, even when the array is unrotated.",
      code: `def findMin(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compare mid = 2 (val 5) vs hi = 4 (val 2)",
        explanation:
          "5 > 2 means mid is on the upper left ramp. The minimum cannot be in [0..2], so set lo = mid + 1 = 3.",
        array: {
          label: "nums = [3, 4, 5, 1, 2]",
          cells: [3, 4, 5, 1, 2],
          window: [0, 4],
          highlights: [2, 4],
          pointers: [
            { index: 0, label: "lo" },
            { index: 2, label: "mid" },
            { index: 4, label: "hi" },
          ],
        },
        state: [
          { label: "Compare", value: "nums[2]=5 > nums[4]=2" },
          { label: "Action", value: "lo = 3" },
        ],
        callout: "Always compare with nums[hi], not nums[lo], so unrotated arrays work cleanly.",
      },
      {
        title: "Step 2: Compare mid = 3 (val 1) vs hi = 4 (val 2)",
        explanation:
          "1 <= 2 means mid is on the lower right ramp. Keep mid in range by setting hi = mid = 3.",
        array: {
          label: "nums",
          cells: [3, 4, 5, 1, 2],
          window: [3, 4],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "lo, mid" },
            { index: 4, label: "hi" },
          ],
        },
        state: [
          { label: "Compare", value: "nums[3]=1 <= nums[4]=2" },
          { label: "Action", value: "hi = 3" },
        ],
        callout: "hi = mid (not mid - 1) ensures we never discard the minimum itself.",
      },
      {
        title: "Step 3: Converged at lo == hi == 3 -> return 1",
        explanation:
          "Loop terminates because lo == hi == 3. Return nums[3] = 1.",
        array: {
          label: "nums",
          cells: [3, 4, 5, 1, 2],
          window: [3, 3],
          highlights: [3],
          pointers: [{ index: 3, label: "lo, hi (min)" }],
        },
        state: [
          { label: "lo == hi", value: "3" },
          { label: "Return", value: "1" },
        ],
        callout: "Halves search space every step -> O(log n) time, O(1) space.",
      },
    ],
  },

  160: {
    leetcodeId: 160,
    description:
      "Given the heads of two singly linked lists headA and headB, return the node at which the two lists intersect. If the two linked lists have no intersection at all, return null. The lists must retain their original structure.",
    examples: [
      {
        input: "listA = [4,1,8,4,5], listB = [5,6,1,8,4,5] (shared tail [8,4,5])",
        output: "Intersected at '8'",
        explanation: "Both lists merge at the shared node 8 and continue through 4 -> 5.",
      },
      {
        input: "listA = [2,6,4], listB = [1,5]",
        output: "null",
        explanation: "The two lists share no node references, so return None.",
      },
    ],
    constraints: [
      "The number of nodes of listA is m, listB is n (1 <= m, n <= 3 * 10^4).",
      "1 <= Node.val <= 10^5",
      "There are no cycles anywhere in the entire linked structure.",
    ],
    analogy: {
      title: "Two Walkers Swapping Trails So Both Cover Exact Distance A + B",
      story:
        "Suppose Trail A is 2 miles before a shared bridge and Trail B is 3 miles before the same bridge. If two walkers start at the same time, they reach the bridge at different times. The trick: the instant a walker finishes their trail, they teleport to the start of the OTHER trail! Now both walkers travel the exact same total distance (unique A + unique B + shared) before arriving at the bridge together — or both hit null simultaneously if no bridge exists.",
      mapping: [
        {
          concept: "pA = pA.next if pA else headB",
          realWorld: "Walker A switches onto Trail B after reaching the end of Trail A",
        },
        {
          concept: "pB = pB.next if pB else headA",
          realWorld: "Walker B switches onto Trail A after reaching the end of Trail B",
        },
        {
          concept: "pA is pB",
          realWorld: "Both meet at the intersection node (or both reach None together)",
        },
      ],
    },
    simpleSolution: {
      title: "Simple HashSet of List A Nodes",
      language: "python",
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(m)",
      intuition:
        "Store all node references of list A in a set, then walk list B and return the first node found in the set.",
      code: `def getIntersectionNode(headA: "ListNode", headB: "ListNode") -> "ListNode | None":
    nodes_a = set()
    curr = headA
    while curr:
        nodes_a.add(curr)
        curr = curr.next

    curr = headB
    while curr:
        if curr in nodes_a:
            return curr
        curr = curr.next
    return None`,
    },
    optimalSolution: {
      title: "Optimal Two-Pointer Trail-Switch (O(1) Space)",
      language: "python",
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(1)",
      intuition:
        "Advance pA and pB one step at a time, redirecting pA to headB when it hits None and pB to headA when it hits None. They synchronize after at most m + n steps.",
      code: `def getIntersectionNode(headA: "ListNode", headB: "ListNode") -> "ListNode | None":
    pA, pB = headA, headB
    while pA is not pB:
        pA = pA.next if pA else headB
        pB = pB.next if pB else headA
    return pA`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start pA at A1, pB at B1 (different prefix lengths)",
        explanation:
          "List A has prefix len 1 (A1 -> C1 -> C2). List B has prefix len 2 (B1 -> B2 -> C1 -> C2).",
        graph: {
          label: "Y-Shaped Intersecting Lists",
          nodes: [
            { id: "A1", label: "A1 (pA)", x: 100, y: 35, highlight: true },
            { id: "B1", label: "B1 (pB)", x: 35, y: 125, highlight: true },
            { id: "B2", label: "B2", x: 105, y: 125 },
            { id: "C1", label: "C1", x: 190, y: 80 },
            { id: "C2", label: "C2", x: 270, y: 80 },
          ],
          edges: [
            { from: "A1", to: "C1", directed: true },
            { from: "B1", to: "B2", directed: true },
            { from: "B2", to: "C1", directed: true },
            { from: "C1", to: "C2", directed: true },
          ],
        },
        state: [
          { label: "pA", value: "A1 (step 0)" },
          { label: "pB", value: "B1 (step 0)" },
        ],
        callout: "pA is 1 step ahead of pB, so they miss each other on the first pass through C1.",
      },
      {
        title: "Step 2: pA finishes first and switches to headB",
        explanation:
          "After 3 steps, pA hits None -> jumps to B1. One step later, pB hits None -> jumps to A1 (while pA is at B2).",
        graph: {
          label: "After Both Switch Trails (Synchronized!)",
          nodes: [
            { id: "A1", label: "A1 (pB)", x: 100, y: 35, highlight: true },
            { id: "B1", label: "B1", x: 35, y: 125 },
            { id: "B2", label: "B2 (pA)", x: 105, y: 125, highlight: true },
            { id: "C1", label: "C1", x: 190, y: 80 },
            { id: "C2", label: "C2", x: 270, y: 80 },
          ],
          edges: [
            { from: "A1", to: "C1", directed: true },
            { from: "B1", to: "B2", directed: true },
            { from: "B2", to: "C1", directed: true },
            { from: "C1", to: "C2", directed: true },
          ],
        },
        state: [
          { label: "pA", value: "B2 (1 step from C1)" },
          { label: "pB", value: "A1 (1 step from C1)" },
        ],
        callout: "The 1-step length difference has now been completely erased!",
      },
      {
        title: "Step 3: Next step — both arrive at C1 together -> return C1",
        explanation:
          "pA moves B2 -> C1; pB moves A1 -> C1. pA is pB -> return C1!",
        graph: {
          label: "Intersection Found at C1",
          nodes: [
            { id: "A1", label: "A1", x: 100, y: 35 },
            { id: "B1", label: "B1", x: 35, y: 125 },
            { id: "B2", label: "B2", x: 105, y: 125 },
            { id: "C1", label: "C1 (pA=pB)", x: 190, y: 80, highlight: true },
            { id: "C2", label: "C2", x: 270, y: 80 },
          ],
          edges: [
            { from: "A1", to: "C1", directed: true },
            { from: "B1", to: "B2", directed: true },
            { from: "B2", to: "C1", directed: true },
            { from: "C1", to: "C2", directed: true },
          ],
        },
        state: [
          { label: "pA == pB", value: "C1" },
          { label: "Return", value: "Node(C1)" },
        ],
        callout: "If disjoint, both hit None together after m + n steps and return None.",
      },
    ],
  },

  162: {
    leetcodeId: 162,
    description:
      "A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array nums where nums[i] != nums[i + 1] for all valid i, find any peak element and return its index in O(log n) time. Imagine that nums[-1] = nums[n] = -infinity.",
    examples: [
      {
        input: "nums = [1,2,3,1]",
        output: "2",
        explanation: "3 is a peak element (2 < 3 > 1) at index 2.",
      },
      {
        input: "nums = [1,2,1,3,5,6,4]",
        output: "5",
        explanation: "Index 1 (val 2) and index 5 (val 6) are both valid peaks; returning 5 is valid.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 1000",
      "-2^31 <= nums[i] <= 2^31 - 1",
      "nums[i] != nums[i + 1] for all valid i.",
    ],
    analogy: {
      title: "Always Walking Uphill on a Mountain Range With Cliffs at Both Ends",
      story:
        "Stand at the midpoint of a mountain range whose far-left and far-right edges drop off to negative infinity. Look one step to your right: if the slope goes UPHILL (`nums[mid] < nums[mid + 1]`), a summit is guaranteed somewhere to your right (even if it keeps climbing all the way to the right cliff). If the slope goes DOWNHILL (`nums[mid] > nums[mid + 1]`), either you are already on a summit or one lies to your left.",
      mapping: [
        {
          concept: "nums[mid] < nums[mid + 1]",
          realWorld: "Uphill slope to the right -> discard left half (lo = mid + 1)",
        },
        {
          concept: "nums[mid] > nums[mid + 1]",
          realWorld: "Downhill slope to the right -> peak is at mid or left (hi = mid)",
        },
        {
          concept: "nums[-1] = nums[n] = -inf",
          realWorld: "Steep drop-offs at both ends guarantee walking uphill always hits a peak",
        },
      ],
    },
    simpleSolution: {
      title: "Simple Linear Scan for First Local Maximum",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Walk left to right and return the first index i where nums[i] > nums[i + 1] (since everything before it was ascending, i is a peak). If strictly increasing, return n - 1.",
      code: `def findPeakElement(nums: list[int]) -> int:
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            return i
    return len(nums) - 1`,
    },
    optimalSolution: {
      title: "Optimal Binary Search on Local Slope",
      language: "python",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      intuition:
        "Binary search with `while lo < hi`. Compare nums[mid] with nums[mid + 1] and always move toward the higher neighbor, guaranteeing a peak remains inside [lo..hi].",
      code: `def findPeakElement(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    },
    diagramSteps: [
      {
        title: "Step 1: Check slope at mid = 3 (val 3 vs right neighbor 5)",
        explanation:
          "nums[3] = 3 < nums[4] = 5 -> rising slope! A peak must exist in [4..6], so set lo = 4.",
        array: {
          label: "nums = [1, 2, 1, 3, 5, 6, 4]",
          cells: [1, 2, 1, 3, 5, 6, 4],
          window: [0, 6],
          highlights: [3, 4],
          pointers: [
            { index: 0, label: "lo" },
            { index: 3, label: "mid" },
            { index: 6, label: "hi" },
          ],
        },
        state: [
          { label: "Slope", value: "3 < 5 (uphill)" },
          { label: "Action", value: "lo = mid + 1 = 4" },
        ],
        callout: "Even though index 1 is also a peak, we only need ANY peak -> O(log n).",
      },
      {
        title: "Step 2: Check slope at mid = 5 (val 6 vs right neighbor 4)",
        explanation:
          "nums[5] = 6 > nums[6] = 4 -> falling slope! Keep mid as candidate by setting hi = 5.",
        array: {
          label: "nums",
          cells: [1, 2, 1, 3, 5, 6, 4],
          window: [4, 6],
          highlights: [5, 6],
          pointers: [
            { index: 4, label: "lo" },
            { index: 5, label: "mid" },
            { index: 6, label: "hi" },
          ],
        },
        state: [
          { label: "Slope", value: "6 > 4 (downhill)" },
          { label: "Action", value: "hi = mid = 5" },
        ],
        callout: "Downhill means mid itself might be the peak, so keep it with hi = mid.",
      },
      {
        title: "Step 3: Check mid = 4 (val 5 < val 6) -> converge at index 5",
        explanation:
          "nums[4] = 5 < nums[5] = 6 -> lo = 5. Now lo == hi == 5 -> return 5 (value 6).",
        array: {
          label: "nums",
          cells: [1, 2, 1, 3, 5, 6, 4],
          window: [5, 5],
          highlights: [5],
          pointers: [{ index: 5, label: "lo, hi (peak)" }],
        },
        state: [
          { label: "lo == hi", value: "5 (nums[5] = 6)" },
          { label: "Return", value: "5" },
        ],
        callout: "Binary search works on unsorted arrays whenever a local invariant guarantees a target.",
      },
    ],
  },
};
