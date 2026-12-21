import type { ProblemGuide } from "./types";

export const BATCH_03_GUIDES: Record<number, ProblemGuide> = {
  // 79. Word Search
  79: {
    leetcodeId: 79,
    description:
      "Given an m x n grid of characters board and a string word, return true if word exists in the grid. The word can be constructed from letters of sequentially adjacent cells (horizontally or vertically neighboring), and the same letter cell may not be used more than once.",
    examples: [
      {
        input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
        output: "true",
        explanation:
          'Starting at (0,0) "A" -> (0,1) "B" -> (0,2) "C" -> (1,2) "C" -> (2,2) "E" -> (2,1) "D" spells "ABCCED".',
      },
      {
        input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCB"',
        output: "false",
        explanation:
          'After visiting (0,0) "A" -> (0,1) "B" -> (0,2) "C", you cannot reuse (0,1) "B".',
      },
    ],
    constraints: [
      "m == board.length, n == board[i].length",
      "1 <= m, n <= 6",
      "1 <= word.length <= 15",
      "board and word consist of only lowercase and uppercase English letters.",
    ],
    analogy: {
      title: "Tracing a Word on a Boggle Board With Wet Chalk",
      story:
        "Imagine tracing a target word on a tile floor with a piece of chalk. You step onto a tile matching the first letter and mark it with an X so you don't step back on it. From there you try stepping up, down, left, or right to match the next letter. If a direction hits a dead end, you erase your X on the way back out so another path can still use that tile.",
      mapping: [
        { concept: "board[r][c] = '#'", realWorld: "Marking a tile with an X while standing on the current trail" },
        { concept: "4-directional DFS", realWorld: "Testing North, South, East, and West neighbor tiles" },
        { concept: "Restore board[r][c] = ch", realWorld: "Wiping the chalk mark clean when backtracking from a dead end" },
      ],
    },
    simpleSolution: {
      title: "DFS Backtracking With Visited Set",
      language: "python",
      timeComplexity: "O(m * n * 3^L)",
      spaceComplexity: "O(L)",
      intuition:
        "Start a DFS from every cell matching word[0]. Track visited coordinates in a set so no cell is reused in the current path, and remove the cell from the set when backtracking.",
      code: `def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])
    visited = set()

    def dfs(r: int, c: int, idx: int) -> bool:
        if idx == len(word):
            return True
        if (
            r < 0 or r >= rows or c < 0 or c >= cols
            or (r, c) in visited or board[r][c] != word[idx]
        ):
            return False

        visited.add((r, c))
        found = (
            dfs(r + 1, c, idx + 1)
            or dfs(r - 1, c, idx + 1)
            or dfs(r, c + 1, idx + 1)
            or dfs(r, c - 1, idx + 1)
        )
        visited.remove((r, c))
        return found

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False`,
    },
    optimalSolution: {
      title: "In-Place Backtracking With Frequency & Rarity Pruning",
      language: "python",
      timeComplexity: "O(m * n * 3^L)",
      spaceComplexity: "O(L)",
      intuition:
        "Check character counts first to fail fast if the board lacks needed letters. Reverse the word if its last letter is rarer than its first to shrink the branching factor, and mark visited cells in-place with '#' to avoid set hashing overhead.",
      code: `from collections import Counter

def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])
    board_cnt = Counter(ch for row in board for ch in row)
    word_cnt = Counter(word)
    if any(word_cnt[ch] > board_cnt[ch] for ch in word_cnt):
        return False
    if board_cnt[word[0]] > board_cnt[word[-1]]:
        word = word[::-1]

    def dfs(r: int, c: int, idx: int) -> bool:
        if idx == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[idx]:
            return False

        saved = board[r][c]
        board[r][c] = "#"
        found = (
            dfs(r + 1, c, idx + 1)
            or dfs(r - 1, c, idx + 1)
            or dfs(r, c + 1, idx + 1)
            or dfs(r, c - 1, idx + 1)
        )
        board[r][c] = saved
        return found

    for r in range(rows):
        for c in range(cols):
            if board[r][c] == word[0] and dfs(r, c, 0):
                return True
    return False`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Match word[0] = "A" at (0,0)',
        explanation:
          'Searching for "ABCC" in a 2x3 board. Start at (0,0), match "A", and mark it "#" in-place.',
        grid: {
          label: 'board (target = "ABCC")',
          rows: [
            ["#", "B", "C"],
            ["S", "F", "C"],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
          legend: [{ symbol: "#", meaning: "Visited in current path" }],
        },
        state: [
          { label: "Matched", value: '"A"' },
          { label: "idx", value: "1 (need 'B')" },
        ],
        callout: "In-place '#' prevents revisiting (0,0) without extra hash-set lookups.",
      },
      {
        title: 'Step 2: Advance right to "B" and "C"',
        explanation:
          'From (0,0), step right to (0,1) matching "B", then right to (0,2) matching "C".',
        grid: {
          label: "board after matching A -> B -> C",
          rows: [
            ["#", "#", "#"],
            ["S", "F", "C"],
          ],
          active: [0, 2],
          highlights: [
            [0, 0],
            [0, 1],
            [0, 2],
          ],
        },
        state: [
          { label: "Matched", value: '"ABC"' },
          { label: "idx", value: "3 (need 'C')" },
        ],
        callout: "Each step branches into at most 3 unvisited directions.",
      },
      {
        title: 'Step 3: Step down to (1,2) "C" — Complete!',
        explanation:
          'Neighbor (1,2) holds "C", matching word[3]. idx reaches len(word) = 4, so DFS returns True.',
        grid: {
          label: "Complete path found",
          rows: [
            ["#", "#", "#"],
            ["S", "F", "#"],
          ],
          active: [1, 2],
          highlights: [
            [0, 0],
            [0, 1],
            [0, 2],
            [1, 2],
          ],
        },
        state: [
          { label: "Matched", value: '"ABCC"' },
          { label: "Return", value: "True" },
        ],
        callout: "Cells are restored as the call stack unwinds, leaving board intact.",
      },
    ],
  },

  // 84. Largest Rectangle in Histogram
  84: {
    leetcodeId: 84,
    description:
      "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
    examples: [
      {
        input: "heights = [2,1,5,6,2,3]",
        output: "10",
        explanation:
          "Bars at indices 2 and 3 have heights 5 and 6; together they form a rectangle of height 5 and width 2, giving area 10.",
      },
      {
        input: "heights = [2,4]",
        output: "4",
        explanation:
          "A rectangle of height 4 (width 1) or height 2 (width 2) both yield the maximum area 4.",
      },
    ],
    constraints: [
      "1 <= heights.length <= 10^5",
      "0 <= heights[i] <= 10^4",
    ],
    analogy: {
      title: "Expanding a Billboard Across Rooftops Until Blocked",
      story:
        "Picture a row of city buildings of varying heights. If you hang a horizontal billboard flush with a building's roof, you can stretch it left and right until you hit a shorter building that drops out from under it. A monotonic increasing stack remembers tall buildings waiting to see where their right drop-off happens; the moment a shorter building arrives, every taller building on the stack finally knows its exact left and right boundaries.",
      mapping: [
        { concept: "Increasing stack", realWorld: "Buildings whose roofs can still extend further right" },
        { concept: "Popping on shorter bar", realWorld: "Hitting a lower roof that caps the right edge of taller roofs" },
        { concept: "Width = i - stack[-1] - 1", realWorld: "Distance between the nearest shorter roof on the left and right" },
      ],
    },
    simpleSolution: {
      title: "Expand Left and Right From Each Bar",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For every bar i, treat heights[i] as the limiting height of a rectangle. Walk left and right while neighboring bars are at least as tall as heights[i], then compute area.",
      code: `def largestRectangleArea(heights: list[int]) -> int:
    n = len(heights)
    best = 0

    for i in range(n):
        h = heights[i]
        left = i
        while left > 0 and heights[left - 1] >= h:
            left -= 1
        right = i
        while right < n - 1 and heights[right + 1] >= h:
            right += 1
        best = max(best, h * (right - left + 1))

    return best`,
    },
    optimalSolution: {
      title: "Monotonic Increasing Stack With Sentinel 0",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain a stack of bar indices with non-decreasing heights. When a shorter bar arrives at index i, pop taller bars: each popped bar's height extends from the new stack top + 1 to i - 1. Appending a sentinel 0 flushes all remaining bars at the end.",
      code: `def largestRectangleArea(heights: list[int]) -> int:
    stack = []  # indices of bars in increasing height order
    best = 0

    for i, h in enumerate(heights + [0]):
        while stack and heights[stack[-1]] > h:
            height = heights[stack.pop()]
            left_bound = stack[-1] if stack else -1
            width = i - left_bound - 1
            best = max(best, height * width)
        stack.append(i)

    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Push 2, pop 2 on shorter bar 1",
        explanation:
          "Input [2,1,5,6,2,3]. Push idx 0 (h=2). At idx 1 (h=1 < 2), pop idx 0: width = 1 - (-1) - 1 = 1, area = 2. Push idx 1.",
        array: {
          label: "heights",
          cells: [2, 1, 5, 6, 2, 3],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "i=1" }],
        },
        state: [
          { label: "Stack (idx)", value: "[1]" },
          { label: "Popped area", value: "2 * 1 = 2" },
          { label: "best", value: "2" },
        ],
        callout: "Index 1 (h=1) acts as the right boundary for bar 0 (h=2).",
      },
      {
        title: "Step 2: Push increasing bars 5 and 6",
        explanation:
          "Bars at idx 2 (h=5) and idx 3 (h=6) are taller than the stack top, so both push onto the stack.",
        array: {
          label: "heights",
          cells: [2, 1, 5, 6, 2, 3],
          window: [1, 3],
          highlights: [2, 3],
          pointers: [{ index: 3, label: "i=3" }],
        },
        state: [
          { label: "Stack (idx)", value: "[1, 2, 3] (h: 1,5,6)" },
          { label: "best", value: "2" },
        ],
        callout: "Stack stays strictly increasing in height.",
      },
      {
        title: "Step 3: Bar 2 at i=4 triggers two pops",
        explanation:
          "h=2 < 6 -> pop idx 3 (h=6, w=4-2-1=1, area=6). Next h=2 < 5 -> pop idx 2 (h=5, w=4-1-1=2, area=10!). Push idx 4.",
        array: {
          label: "heights",
          cells: [2, 1, 5, 6, 2, 3],
          window: [2, 3],
          highlights: [2, 3, 4],
          pointers: [{ index: 4, label: "i=4" }],
        },
        state: [
          { label: "Stack (idx)", value: "[1, 4] (h: 1,2)" },
          { label: "Popped areas", value: "6*1=6, 5*2=10" },
          { label: "best", value: "10" },
        ],
        callout: "Peak rectangle found: height 5 across indices [2..3] = 10.",
      },
      {
        title: "Step 4: Sentinel 0 at i=6 flushes remaining stack",
        explanation:
          "After pushing idx 5 (h=3), sentinel 0 pops idx 5 (3*1=3), idx 4 (2*4=8), and idx 1 (1*6=6). Final best = 10.",
        array: {
          label: "heights + [0]",
          cells: [2, 1, 5, 6, 2, 3, 0],
          highlights: [6],
          pointers: [{ index: 6, label: "sentinel" }],
        },
        state: [
          { label: "Stack (idx)", value: "[6]" },
          { label: "Return", value: "10" },
        ],
        callout: "Every index is pushed and popped at most once -> O(n) total.",
      },
    ],
  },

  // 85. Maximal Rectangle
  85: {
    leetcodeId: 85,
    description:
      "Given a rows x cols binary matrix filled with '0's and '1's, find the largest rectangle containing only '1's and return its area.",
    examples: [
      {
        input:
          'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
        output: "6",
        explanation:
          "Rows 1..2 and cols 2..4 form a 2 x 3 rectangle of all '1's with area 6.",
      },
      {
        input: 'matrix = [["0"]]',
        output: "0",
        explanation: "There are no '1's in the matrix, so the largest rectangle area is 0.",
      },
    ],
    constraints: [
      "rows == matrix.length, cols == matrix[i].length",
      "1 <= rows, cols <= 200",
      "matrix[i][j] is '0' or '1'.",
    ],
    analogy: {
      title: "Stacking Building Blocks Row by Row",
      story:
        "Imagine scanning a blueprint from the top floor downward, one floor at a time. Each time a column has a '1', its tower of solid blocks grows 1 unit taller; if a column hits a '0', that tower collapses back to height 0. Standing on any row, the towers above you form a histogram — so finding the biggest solid rectangle resting on that row is literally the Largest Rectangle in Histogram problem.",
      mapping: [
        { concept: "heights[c] += 1 or 0", realWorld: "Growing a vertical stack of '1's or resetting it on '0'" },
        { concept: "Each row's heights[]", realWorld: "A histogram resting on the current horizontal floor" },
        { concept: "Monotonic stack pass", realWorld: "Finding the widest solid billboard across that row's towers" },
      ],
    },
    simpleSolution: {
      title: "Row-Wise Width Precomputation + Upward Expansion",
      language: "python",
      timeComplexity: "O(rows^2 * cols)",
      spaceComplexity: "O(rows * cols)",
      intuition:
        "Compute consecutive '1's ending at each cell (r, c) in its row. Then treat (r, c) as the bottom-right corner and walk upward row by row, keeping the minimum width seen so far.",
      code: `def maximalRectangle(matrix: list[list[str]]) -> int:
    if not matrix or not matrix[0]:
        return 0
    rows, cols = len(matrix), len(matrix[0])
    width = [[0] * cols for _ in range(rows)]
    best = 0

    for r in range(rows):
        for c in range(cols):
            if matrix[r][c] == "1":
                width[r][c] = (width[r][c - 1] if c > 0 else 0) + 1
                min_w = width[r][c]
                for up in range(r, -1, -1):
                    if width[up][c] == 0:
                        break
                    min_w = min(min_w, width[up][c])
                    best = max(best, min_w * (r - up + 1))

    return best`,
    },
    optimalSolution: {
      title: "Row-by-Row Histogram + Monotonic Stack",
      language: "python",
      timeComplexity: "O(rows * cols)",
      spaceComplexity: "O(cols)",
      intuition:
        "Maintain a 1D heights array of consecutive '1's above each column. After updating heights for a row, run the O(cols) monotonic stack histogram algorithm to find the best rectangle ending on that row.",
      code: `def maximalRectangle(matrix: list[list[str]]) -> int:
    if not matrix or not matrix[0]:
        return 0
    cols = len(matrix[0])
    heights = [0] * (cols + 1)  # trailing 0 acts as sentinel
    best = 0

    for row in matrix:
        for c in range(cols):
            heights[c] = heights[c] + 1 if row[c] == "1" else 0

        stack = []
        for i, h in enumerate(heights):
            while stack and heights[stack[-1]] > h:
                height = heights[stack.pop()]
                left_bound = stack[-1] if stack else -1
                best = max(best, height * (i - left_bound - 1))
            stack.append(i)

    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Row 0 initializes histogram heights",
        explanation:
          "Process row 0 = [1,0,1,0,0]. Heights become [1,0,1,0,0]. Best histogram area on row 0 is 1.",
        grid: {
          label: "matrix (processing row 0)",
          rows: [
            ["1", "0", "1", "0", "0"],
            ["1", "0", "1", "1", "1"],
            ["1", "1", "1", "1", "1"],
          ],
          highlights: [
            [0, 0],
            [0, 2],
          ],
        },
        state: [
          { label: "heights", value: "[1, 0, 1, 0, 0]" },
          { label: "Row best", value: "1" },
          { label: "best", value: "1" },
        ],
        callout: "Each row transforms the 2D grid into a 1D histogram.",
      },
      {
        title: "Step 2: Row 1 grows columns 0 and 2",
        explanation:
          "Row 1 = [1,0,1,1,1]. Columns with '1' increment; col 1 resets to 0. Histogram [2,0,2,1,1] yields area 3 (cols 2..4, h=1).",
        grid: {
          label: "matrix (processing row 1)",
          rows: [
            ["1", "0", "1", "0", "0"],
            ["1", "0", "1", "1", "1"],
            ["1", "1", "1", "1", "1"],
          ],
          highlights: [
            [1, 2],
            [1, 3],
            [1, 4],
          ],
        },
        state: [
          { label: "heights", value: "[2, 0, 2, 1, 1]" },
          { label: "Row best", value: "3" },
          { label: "best", value: "3" },
        ],
        callout: "A '0' cell immediately resets that column's tower to 0.",
      },
      {
        title: "Step 3: Row 2 forms the 2x3 maximal rectangle",
        explanation:
          "Row 2 is all '1's -> heights = [3,1,3,2,2]. Monotonic stack finds height 2 across cols [2..4] -> area 2 * 3 = 6!",
        grid: {
          label: "Best 2x3 rectangle highlighted",
          rows: [
            ["1", "0", "1", "0", "0"],
            ["1", "0", "1", "1", "1"],
            ["1", "1", "1", "1", "1"],
          ],
          highlights: [
            [1, 2],
            [1, 3],
            [1, 4],
            [2, 2],
            [2, 3],
            [2, 4],
          ],
        },
        state: [
          { label: "heights", value: "[3, 1, 3, 2, 2]" },
          { label: "Row best", value: "6" },
          { label: "Return", value: "6" },
        ],
        callout: "Running LC #84 once per row achieves O(rows * cols) time.",
      },
    ],
  },

  // 90. Subsets II
  90: {
    leetcodeId: 90,
    description:
      "Given an integer array nums that may contain duplicates, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.",
    examples: [
      {
        input: "nums = [1,2,2]",
        output: "[[],[1],[1,2],[1,2,2],[2],[2,2]]",
        explanation:
          "The two 2s only produce [2] and [1,2] once each, avoiding duplicate subsets.",
      },
      {
        input: "nums = [0]",
        output: "[[],[0]]",
        explanation: "A single-element array has two subsets: empty and [0].",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10",
      "-10 <= nums[i] <= 10",
    ],
    analogy: {
      title: "Packing Identical Socks Into Travel Kits",
      story:
        "Suppose you have one red shirt and two identical blue socks laid out in sorted order. When deciding what to pack at a given decision point, you can pick the first blue sock (and optionally the second one right after it), OR skip blue socks altogether. What you never want to do is skip the first blue sock and then pick the second identical blue sock — that produces the exact same kit you already counted.",
      mapping: [
        { concept: "nums.sort()", realWorld: "Grouping identical items side by side" },
        { concept: "i > start and nums[i] == nums[i-1]", realWorld: "Skipping a duplicate item at the same decision level" },
        { concept: "path.append / pop", realWorld: "Placing an item into the kit and taking it back out to try alternatives" },
      ],
    },
    simpleSolution: {
      title: "Generate All Subsets + Deduplicate With Set",
      language: "python",
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n * 2^n)",
      intuition:
        "Sort nums so identical subsets have identical element order, generate all 2^n subsets via include/exclude recursion, and store tuples in a set to remove duplicates.",
      code: `def subsetsWithDup(nums: list[int]) -> list[list[int]]:
    nums.sort()
    seen = set()
    path = []

    def dfs(i: int) -> None:
        if i == len(nums):
            seen.add(tuple(path))
            return
        path.append(nums[i])
        dfs(i + 1)
        path.pop()
        dfs(i + 1)

    dfs(0)
    return [list(t) for t in seen]`,
    },
    optimalSolution: {
      title: "Sort + Backtracking With Same-Level Duplicate Skip",
      language: "python",
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort nums first. In the backtracking loop from start to n-1, if i > start and nums[i] == nums[i - 1], skip nums[i] because any subset starting with this duplicate at this depth was already generated by the earlier copy.",
      code: `def subsetsWithDup(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = []
    path = []

    def backtrack(start: int) -> None:
        res.append(path.copy())
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort nums and record empty subset []",
        explanation:
          "Sort nums = [1, 2, 2]. Start backtrack(0): record [] and pick i=0 (val=1) to explore subsets starting with 1.",
        array: {
          label: "sorted nums",
          cells: [1, 2, 2],
          highlights: [0],
          pointers: [{ index: 0, label: "start=0, i=0" }],
        },
        state: [
          { label: "path", value: "[1]" },
          { label: "res", value: "[[], [1]]" },
        ],
        callout: "Sorting brings duplicate 2s together so adjacent checks work.",
      },
      {
        title: "Step 2: Extend [1] with first 2, then second 2",
        explanation:
          "From start=1, pick i=1 (2) -> record [1,2]. Recurse with start=2, pick i=2 (2) -> record [1,2,2] (allowed because i == start).",
        array: {
          label: "sorted nums",
          cells: [1, 2, 2],
          window: [0, 2],
          highlights: [1, 2],
          pointers: [
            { index: 1, label: "picked" },
            { index: 2, label: "i==start" },
          ],
        },
        state: [
          { label: "path", value: "[1, 2, 2]" },
          { label: "res", value: "[[], [1], [1,2], [1,2,2]]" },
        ],
        callout: "Using a duplicate in a deeper call (i == start) is valid!",
      },
      {
        title: "Step 3: Backtrack to [1] and skip duplicate at i=2",
        explanation:
          "Back at start=1 with path=[1], loop advances to i=2. Since i > start and nums[2] == nums[1], skip it to avoid a second [1,2].",
        array: {
          label: "sorted nums",
          cells: [1, 2, 2],
          highlights: [2],
          pointers: [
            { index: 1, label: "start=1" },
            { index: 2, label: "i=2 (skip!)" },
          ],
        },
        state: [
          { label: "path", value: "[1]" },
          { label: "Condition", value: "i > start and nums[2] == nums[1]" },
        ],
        callout: "The guard `i > start` skips duplicate branches at the same level.",
      },
      {
        title: "Step 4: Top-level picks [2], [2,2], skips last 2",
        explanation:
          "Back at start=0, i=1 produces [2] and [2,2]; i=2 is skipped at top level. All 6 unique subsets collected.",
        array: {
          label: "sorted nums",
          cells: [1, 2, 2],
          highlights: [1],
          pointers: [
            { index: 0, label: "start=0" },
            { index: 1, label: "i=1" },
          ],
        },
        state: [
          { label: "res", value: "[[],[1],[1,2],[1,2,2],[2],[2,2]]" },
          { label: "Count", value: "6 unique subsets" },
        ],
        callout: "Zero hash-set overhead — duplicates are pruned before creation.",
      },
    ],
  },

  // 91. Decode Ways
  91: {
    leetcodeId: 91,
    description:
      "A message containing letters A-Z can be encoded into numbers using 'A' -> '1', 'B' -> '2', ..., 'Z' -> '26'. Given a string s containing only digits, return the total number of ways to decode it.",
    examples: [
      {
        input: 's = "226"',
        output: "3",
        explanation:
          '"226" can be decoded as "BZ" (2 26), "VF" (22 6), or "BBF" (2 2 6).',
      },
      {
        input: 's = "06"',
        output: "0",
        explanation:
          '"06" cannot be mapped to "F" because leading zeros are invalid.',
      },
    ],
    constraints: [
      "1 <= s.length <= 100",
      "s contains only digits and may contain leading zero(s).",
    ],
    analogy: {
      title: "Climbing Stairs Where Some 1-Step or 2-Step Tiles Are Cracked",
      story:
        "Think of decoding a digit string like climbing a staircase of length n, taking either 1 step (a single valid digit 1-9) or 2 steps (a valid pair 10-26). Unlike regular Climbing Stairs, some steps are blocked: you cannot take a 1-step onto '0', and you cannot take a 2-step if the pair is outside 10..26. The number of ways to reach step i is simply the sum of valid ways from step i-1 and step i-2.",
      mapping: [
        { concept: "dp[i]", realWorld: "Number of valid decodings for the first i digits" },
        { concept: "s[i-1] != '0'", realWorld: "1-step tile is solid (maps to A-I)" },
        { concept: "10 <= int(s[i-2:i]) <= 26", realWorld: "2-step leap is solid (maps to J-Z)" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Recursion With Memoization",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "From index i, try taking 1 digit (if not '0') and 2 digits (if between '10' and '26'). Cache results per index i so each suffix is solved once.",
      code: `from functools import lru_cache

def numDecodings(s: str) -> int:
    n = len(s)

    @lru_cache(maxsize=None)
    def dfs(i: int) -> int:
        if i == n:
            return 1
        if s[i] == "0":
            return 0
        ways = dfs(i + 1)
        if i + 1 < n and 10 <= int(s[i : i + 2]) <= 26:
            ways += dfs(i + 2)
        return ways

    return dfs(0)`,
    },
    optimalSolution: {
      title: "Bottom-Up O(1)-Space Dynamic Programming",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Because dp[i] only depends on dp[i-1] and dp[i-2], replace the DP array with two rolling variables prev2 and prev1.",
      code: `def numDecodings(s: str) -> int:
    if not s or s[0] == "0":
        return 0

    prev2, prev1 = 1, 1  # dp[0], dp[1]
    for i in range(1, len(s)):
        cur = 0
        if s[i] != "0":
            cur += prev1
        two_digit = int(s[i - 1 : i + 1])
        if 10 <= two_digit <= 26:
            cur += prev2
        prev2, prev1 = prev1, cur

    return prev1`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Base cases for s = "226"',
        explanation:
          'Empty prefix has 1 way (dp[0]=1). First digit "2" != "0", so dp[1]=1 ("B").',
        array: {
          label: 'dp for s = "226"',
          cells: [1, 1, "?", "?"],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "prev2" },
            { index: 1, label: "prev1" },
          ],
        },
        state: [
          { label: "Prefix", value: '"2"' },
          { label: "prev2, prev1", value: "1, 1" },
        ],
        callout: "If s[0] == '0', return 0 immediately.",
      },
      {
        title: 'Step 2: Process index 1 ("2", pair "22")',
        explanation:
          '1-digit "2" is valid (+prev1 = 1). 2-digit "22" is in [10..26] (+prev2 = 1). Total dp[2] = 2 ("BB", "V").',
        array: {
          label: 'dp for s = "226"',
          cells: [1, 1, 2, "?"],
          highlights: [2],
          pointers: [
            { index: 1, label: "prev2" },
            { index: 2, label: "prev1" },
          ],
        },
        state: [
          { label: "1-digit / 2-digit", value: '"2" (ok), "22" (ok)' },
          { label: "dp[2]", value: "1 + 1 = 2" },
        ],
        callout: "Both 1-step and 2-step transitions succeed here.",
      },
      {
        title: 'Step 3: Process index 2 ("6", pair "26")',
        explanation:
          '1-digit "6" is valid (+prev1 = 2). 2-digit "26" is in [10..26] (+prev2 = 1). Total dp[3] = 3.',
        array: {
          label: 'dp for s = "226"',
          cells: [1, 1, 2, 3],
          highlights: [3],
          pointers: [
            { index: 2, label: "prev2" },
            { index: 3, label: "prev1" },
          ],
        },
        state: [
          { label: "Decodings", value: '"BBF", "VF", "BZ"' },
          { label: "Return", value: "3" },
        ],
        callout: "Only two variables needed -> O(n) time and O(1) space.",
      },
    ],
  },

  // 92. Reverse Linked List II
  92: {
    leetcodeId: 92,
    description:
      "Given the head of a singly linked list and two integers left and right where left <= right, reverse the nodes of the list from position left to position right (1-indexed), and return the reversed list.",
    examples: [
      {
        input: "head = [1,2,3,4,5], left = 2, right = 4",
        output: "[1,4,3,2,5]",
        explanation: "Nodes at positions 2, 3, and 4 (values 2, 3, 4) are reversed in place to 4, 3, 2.",
      },
      {
        input: "head = [5], left = 1, right = 1",
        output: "[5]",
        explanation: "A single-node range remains unchanged.",
      },
    ],
    constraints: [
      "The number of nodes in the list is n.",
      "1 <= n <= 500",
      "-500 <= Node.val <= 500",
      "1 <= left <= right <= n",
    ],
    analogy: {
      title: "Re-Linking Train Cars Mid-Train by Pulling Each Next Car to the Front",
      story:
        "Imagine a train where cars 2 through 4 need to be reversed without unhitching the engine (car 1) or the caboose (car 5). Stand right behind car 1 (prev). Keep grabbing the car immediately behind car 2 and sliding it straight into the slot right after car 1. First car 3 jumps ahead of car 2; then car 4 jumps ahead of car 3. After two moves, cars 2-3-4 are neatly flipped to 4-3-2.",
      mapping: [
        { concept: "dummy -> head", realWorld: "A temporary anchor engine so even reversing from car 1 works identically" },
        { concept: "prev (before left)", realWorld: "The stationary car right in front of the reversal zone" },
        { concept: "Move nxt after prev", realWorld: "Sliding the next unreversed car to the front of the sub-list" },
      ],
    },
    simpleSolution: {
      title: "Two-Pass Extract Values and Write Back",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(right - left)",
      intuition:
        "Walk to position left, collect the nodes (or values) from left to right in an array, reverse the values, and write them back into those nodes.",
      code: `def reverseBetween(head, left: int, right: int):
    if not head or left == right:
        return head

    nodes = []
    curr = head
    pos = 1
    while curr and pos <= right:
        if pos >= left:
            nodes.append(curr)
        curr = curr.next
        pos += 1

    l, r = 0, len(nodes) - 1
    while l < r:
        nodes[l].val, nodes[r].val = nodes[r].val, nodes[l].val
        l += 1
        r -= 1

    return head`,
    },
    optimalSolution: {
      title: "One-Pass Head-Insertion Reversal (O(1) Space)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Use a dummy node before head and advance prev to position left - 1. Let curr = prev.next (the tail of the reversed section). Repeat right - left times: detach nxt = curr.next and splice it immediately after prev.",
      code: `def reverseBetween(head, left: int, right: int):
    if not head or left == right:
        return head

    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(left - 1):
        prev = prev.next

    curr = prev.next
    for _ in range(right - left):
        nxt = curr.next
        curr.next = nxt.next
        nxt.next = prev.next
        prev.next = nxt

    return dummy.next`,
    },
    diagramSteps: [
      {
        title: "Step 1: Anchor prev at node 1 and curr at node 2",
        explanation:
          "List [1,2,3,4,5], left=2, right=4. Advance prev to node 1 (index left-1). curr starts at node 2.",
        graph: {
          label: "Initial pointers (left=2, right=4)",
          nodes: [
            { id: "1", label: "1(p)", x: 40, y: 80, highlight: true },
            { id: "2", label: "2(c)", x: 105, y: 80, highlight: true },
            { id: "3", label: "3", x: 170, y: 80 },
            { id: "4", label: "4", x: 235, y: 80 },
            { id: "5", label: "5", x: 300, y: 80 },
          ],
          edges: [
            { from: "1", to: "2", directed: true },
            { from: "2", to: "3", directed: true },
            { from: "3", to: "4", directed: true },
            { from: "4", to: "5", directed: true },
          ],
        },
        state: [
          { label: "prev / curr", value: "1 / 2" },
          { label: "Swaps left", value: "2 (right - left)" },
        ],
        callout: "prev stays fixed at 1; curr stays fixed at 2 as it slides rightward.",
      },
      {
        title: "Step 2: Splice node 3 right after prev (node 1)",
        explanation:
          "Detach nxt = 3 from after curr(2), link 2 -> 4, link 3 -> 2, and link 1 -> 3.",
        graph: {
          label: "After iteration 1: 1 -> 3 -> 2 -> 4 -> 5",
          nodes: [
            { id: "1", label: "1(p)", x: 40, y: 80 },
            { id: "3", label: "3", x: 105, y: 80, highlight: true },
            { id: "2", label: "2(c)", x: 170, y: 80 },
            { id: "4", label: "4", x: 235, y: 80 },
            { id: "5", label: "5", x: 300, y: 80 },
          ],
          edges: [
            { from: "1", to: "3", directed: true },
            { from: "3", to: "2", directed: true },
            { from: "2", to: "4", directed: true },
            { from: "4", to: "5", directed: true },
          ],
        },
        state: [
          { label: "Moved nxt", value: "3 -> front of sublist" },
          { label: "Swaps left", value: "1" },
        ],
        callout: "Node 2 automatically becomes the neighbor of 4.",
      },
      {
        title: "Step 3: Splice node 4 right after prev — Done!",
        explanation:
          "Detach nxt = 4 from after curr(2), link 2 -> 5, link 4 -> 3, and link 1 -> 4. Result: [1,4,3,2,5].",
        graph: {
          label: "Final list: 1 -> 4 -> 3 -> 2 -> 5",
          nodes: [
            { id: "1", label: "1", x: 40, y: 80 },
            { id: "4", label: "4", x: 105, y: 80, highlight: true },
            { id: "3", label: "3", x: 170, y: 80, highlight: true },
            { id: "2", label: "2", x: 235, y: 80, highlight: true },
            { id: "5", label: "5", x: 300, y: 80 },
          ],
          edges: [
            { from: "1", to: "4", directed: true },
            { from: "4", to: "3", directed: true },
            { from: "3", to: "2", directed: true },
            { from: "2", to: "5", directed: true },
          ],
        },
        state: [
          { label: "Moved nxt", value: "4 -> front of sublist" },
          { label: "Return", value: "[1, 4, 3, 2, 5]" },
        ],
        callout: "Single pass, 4 pointer assignments per iteration, O(1) extra space.",
      },
    ],
  },

  // 97. Interleaving String
  97: {
    leetcodeId: 97,
    description:
      "Given strings s1, s2, and s3, find whether s3 is formed by an interleaving of s1 and s2. An interleaving preserves the relative order of characters from both s1 and s2.",
    examples: [
      {
        input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"',
        output: "true",
        explanation:
          'Split s1 into "aa" + "bc" + "c" and s2 into "dbbc" + "a"; interleaving them produces "aadbbcbcac".',
      },
      {
        input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbbaccc"',
        output: "false",
        explanation:
          "No valid interleaving of s1 and s2 can produce s3 while keeping both strings in order.",
      },
    ],
    constraints: [
      "0 <= s1.length, s2.length <= 100",
      "0 <= s3.length <= 200",
      "s1, s2, and s3 consist of lowercase English letters.",
    ],
    analogy: {
      title: "Riffle-Shuffling Two Decks to Match a Target Sequence",
      story:
        "Imagine holding two small decks of letter cards, s1 in your left hand and s2 in your right hand. You want to deal them face-up one by one to spell s3. At any point, if you've dealt i cards from the left deck and j cards from the right deck, the next card dealt must be s3[i + j]. You can either take the top of the left deck (move down in a grid) or the top of the right deck (move right in a grid) — reaching the bottom-right corner means a valid shuffle exists.",
      mapping: [
        { concept: "dp[i][j]", realWorld: "Whether dealing i cards from s1 and j cards from s2 can match s3[:i+j]" },
        { concept: "Move down (i-1 -> i)", realWorld: "Dealing the next card from left deck s1[i-1]" },
        { concept: "Move right (j-1 -> j)", realWorld: "Dealing the next card from right deck s2[j-1]" },
      ],
    },
    simpleSolution: {
      title: "Top-Down DFS With Memoization",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "At state (i, j), we have matched i chars of s1 and j chars of s2, so the next target char is s3[i + j]. Try advancing i if s1[i] matches, or j if s2[j] matches, and memoize (i, j).",
      code: `from functools import lru_cache

def isInterleave(s1: str, s2: str, s3: str) -> bool:
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False

    @lru_cache(maxsize=None)
    def dfs(i: int, j: int) -> bool:
        if i == m and j == n:
            return True
        k = i + j
        if i < m and s1[i] == s3[k] and dfs(i + 1, j):
            return True
        if j < n and s2[j] == s3[k] and dfs(i, j + 1):
            return True
        return False

    return dfs(0, 0)`,
    },
    optimalSolution: {
      title: "Bottom-Up 1D Rolling DP",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(min(m, n))",
      intuition:
        "Each cell dp[i][j] depends only on the cell directly above (dp[i-1][j]) and to the left (dp[i][j-1]). Swap s1 and s2 so s2 is shorter, and update a single 1D boolean array in place.",
      code: `def isInterleave(s1: str, s2: str, s3: str) -> bool:
    if len(s1) + len(s2) != len(s3):
        return False
    if len(s2) > len(s1):
        s1, s2 = s2, s1

    m, n = len(s1), len(s2)
    dp = [False] * (n + 1)
    dp[0] = True

    for j in range(1, n + 1):
        dp[j] = dp[j - 1] and s2[j - 1] == s3[j - 1]

    for i in range(1, m + 1):
        dp[0] = dp[0] and s1[i - 1] == s3[i - 1]
        for j in range(1, n + 1):
            from_s1 = dp[j] and s1[i - 1] == s3[i + j - 1]
            from_s2 = dp[j - 1] and s2[j - 1] == s3[i + j - 1]
            dp[j] = from_s1 or from_s2

    return dp[n]`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Initialize row 0 & col 0 for s1="ab", s2="bc", s3="abbc"',
        explanation:
          'dp[0][0]=T. Matching only s2 across row 0 fails at "b"!="a". Matching only s1 down col 0 succeeds for "a" and "ab".',
        grid: {
          label: 'DP Grid (rows=s1="ab", cols=s2="bc")',
          rows: [
            ["T", "F", "F"],
            ["T", ".", "."],
            ["T", ".", "."],
          ],
          highlights: [
            [0, 0],
            [1, 0],
            [2, 0],
          ],
          legend: [
            { symbol: "T", meaning: "Reachable prefix" },
            { symbol: "F", meaning: "Not reachable" },
          ],
        },
        state: [
          { label: "s3", value: '"abbc"' },
          { label: "Base edges", value: "col 0 = [T, T, T], row 0 = [T, F, F]" },
        ],
        callout: "Moving down consumes s1; moving right consumes s2.",
      },
      {
        title: "Step 2: Fill row 1 (i=1, used 'a' from s1)",
        explanation:
          "At (1,1), s3[1]='b' matches s2[0]='b' and left (1,0) is T -> T. At (1,2), s3[2]='b' != s2[1]='c' -> F.",
        grid: {
          label: "DP Grid after row 1",
          rows: [
            ["T", "F", "F"],
            ["T", "T", "F"],
            ["T", ".", "."],
          ],
          active: [1, 1],
          highlights: [
            [0, 0],
            [1, 0],
            [1, 1],
          ],
        },
        state: [
          { label: "(1,1) prefix", value: '"ab" (a from s1, b from s2)' },
          { label: "dp[1][1]", value: "True" },
        ],
        callout: "Cell (i,j) checks s3[i+j-1] against s1[i-1] (up) or s2[j-1] (left).",
      },
      {
        title: "Step 3: Fill row 2 and reach bottom-right (2,2)",
        explanation:
          "(2,1) gets T from up (1,1) via s1[1]='b' == s3[2]. (2,2) gets T from left (2,1) via s2[1]='c' == s3[3]. Return True!",
        grid: {
          label: "Completed DP Grid -> True",
          rows: [
            ["T", "F", "F"],
            ["T", "T", "F"],
            ["T", "T", "T"],
          ],
          active: [2, 2],
          highlights: [
            [0, 0],
            [1, 0],
            [1, 1],
            [2, 1],
            [2, 2],
          ],
        },
        state: [
          { label: "Path", value: "(0,0)->(1,0)->(1,1)->(2,1)->(2,2)" },
          { label: "Return", value: "True" },
        ],
        callout: "Rolling 1D array compresses space from O(m*n) to O(min(m,n)).",
      },
    ],
  },

  // 98. Validate Binary Search Tree
  98: {
    leetcodeId: 98,
    description:
      "Given the root of a binary tree, determine if it is a valid binary search tree (BST). A valid BST requires every node in the left subtree to have a value strictly less than the node's value, every node in the right subtree to have a value strictly greater, and both subtrees to also be valid BSTs.",
    examples: [
      {
        input: "root = [2,1,3]",
        output: "true",
        explanation: "Left child 1 < 2 and right child 3 > 2, so the tree is a valid BST.",
      },
      {
        input: "root = [5,1,4,null,null,3,6]",
        output: "false",
        explanation: "The right child of 5 is 4, which violates the BST rule since 4 < 5.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 10^4].",
      "-2^31 <= Node.val <= 2^31 - 1",
    ],
    analogy: {
      title: "Tightening Speed-Limit Signs at Every Fork in the Road",
      story:
        "Checking only your immediate parent isn't enough for a BST — a node deep inside the right subtree of 5 still has to stay greater than 5! Think of traveling down a branching highway where every left turn posts a stricter upper speed limit (must be < current node) and every right turn posts a stricter lower speed limit (must be > current node). Every node must obey the exact (low, high) corridor inherited from all its ancestors.",
      mapping: [
        { concept: "low, high bounds", realWorld: "Strict (min, max) corridor inherited from ancestor turns" },
        { concept: "Left branch: (low, node.val)", realWorld: "Taking a left fork tightens the upper limit" },
        { concept: "Right branch: (node.val, high)", realWorld: "Taking a right fork tightens the lower limit" },
      ],
    },
    simpleSolution: {
      title: "Inorder Traversal to List + Strict Increase Check",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "An inorder traversal (left, root, right) of a valid BST produces a strictly increasing sequence. Collect all values in a list and verify every adjacent pair satisfies vals[i] < vals[i + 1].",
      code: `def isValidBST(root) -> bool:
    vals = []

    def inorder(node) -> None:
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)

    inorder(root)
    return all(vals[i] < vals[i + 1] for i in range(len(vals) - 1))`,
    },
    optimalSolution: {
      title: "Top-Down DFS With Strict (low, high) Bounds",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Pass down valid open bounds (low, high) starting from (-inf, +inf). Fail immediately on the first node outside (low, high), avoiding storing all n values.",
      code: `def isValidBST(root) -> bool:
    def dfs(node, low: float, high: float) -> bool:
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return (
            dfs(node.left, low, node.val)
            and dfs(node.right, node.val, high)
        )

    return dfs(root, float("-inf"), float("inf"))`,
    },
    diagramSteps: [
      {
        title: "Step 1: Check root 5 with bounds (-inf, +inf)",
        explanation:
          "Root 5 lies in (-inf, +inf). Left child inherits (-inf, 5); right child inherits (5, +inf).",
        graph: {
          label: "Tree [5, 1, 7, null, null, 4, 8]",
          nodes: [
            { id: "5", label: "5", x: 160, y: 30, highlight: true },
            { id: "1", label: "1", x: 90, y: 90 },
            { id: "7", label: "7", x: 230, y: 90 },
            { id: "4", label: "4", x: 185, y: 150 },
            { id: "8", label: "8", x: 275, y: 150 },
          ],
          edges: [
            { from: "5", to: "1" },
            { from: "5", to: "7" },
            { from: "7", to: "4" },
            { from: "7", to: "8" },
          ],
        },
        state: [
          { label: "Node", value: "5" },
          { label: "Bounds", value: "(-inf, +inf) -> OK" },
        ],
        callout: "Every ancestor turn narrows the allowed range for descendants.",
      },
      {
        title: "Step 2: Left child 1 and right child 7 both pass",
        explanation:
          "1 is in (-inf, 5) -> OK. 7 is in (5, +inf) -> OK. Going left from 7 narrows bounds to (5, 7).",
        graph: {
          label: "Checking children 1 and 7",
          nodes: [
            { id: "5", label: "5", x: 160, y: 30 },
            { id: "1", label: "1", x: 90, y: 90, highlight: true },
            { id: "7", label: "7", x: 230, y: 90, highlight: true },
            { id: "4", label: "4", x: 185, y: 150 },
            { id: "8", label: "8", x: 275, y: 150 },
          ],
          edges: [
            { from: "5", to: "1" },
            { from: "5", to: "7" },
            { from: "7", to: "4" },
            { from: "7", to: "8" },
          ],
        },
        state: [
          { label: "Node 1 bounds", value: "(-inf, 5) -> OK" },
          { label: "Node 7 bounds", value: "(5, +inf) -> OK" },
        ],
        callout: "Checking only parent-child would miss the trap waiting at node 4!",
      },
      {
        title: "Step 3: Node 4 fails bounds (5, 7) -> return False",
        explanation:
          "Even though 4 < 7, node 4 is inside root 5's right subtree so it must be > 5. 4 not in (5, 7) -> invalid BST!",
        graph: {
          label: "Violation caught at node 4",
          nodes: [
            { id: "5", label: "5", x: 160, y: 30 },
            { id: "1", label: "1", x: 90, y: 90 },
            { id: "7", label: "7", x: 230, y: 90 },
            { id: "4", label: "4!", x: 185, y: 150, highlight: true },
            { id: "8", label: "8", x: 275, y: 150 },
          ],
          edges: [
            { from: "5", to: "1" },
            { from: "5", to: "7" },
            { from: "7", to: "4" },
            { from: "7", to: "8" },
          ],
        },
        state: [
          { label: "Node 4 bounds", value: "(5, 7) -> FAIL (4 <= 5)" },
          { label: "Return", value: "False" },
        ],
        callout: "Early termination avoids visiting remaining nodes once violated.",
      },
    ],
  },

  // 99. Recover Binary Search Tree
  99: {
    leetcodeId: 99,
    description:
      "You are given the root of a binary search tree (BST) where the values of exactly two nodes of the tree were swapped by mistake. Recover the tree without changing its structure.",
    examples: [
      {
        input: "root = [1,3,null,null,2]",
        output: "[3,1,null,null,2]",
        explanation:
          "3 cannot be a left child of 1 because 3 > 1. Swapping 1 and 3 restores the valid BST.",
      },
      {
        input: "root = [3,1,4,null,null,2]",
        output: "[2,1,4,null,null,3]",
        explanation:
          "2 is in the right subtree of 3. Swapping 2 and 3 restores the valid BST.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [2, 1000].",
      "-2^31 <= Node.val <= 2^31 - 1",
    ],
    analogy: {
      title: "Spotting Two Swapped Books on an Alphabetized Shelf",
      story:
        "If someone swaps exactly two books on a sorted shelf — say turning [1, 2, 3, 4] into [1, 4, 3, 2] — and you scan left to right looking for drops where the previous book is larger than the current book, you'll see either one drop (if adjacent books swapped) or two drops (if non-adjacent books swapped). The first wrong book is always the earlier book of the first drop, and the second wrong book is always the later book of the last drop. Swap their labels back and the shelf is sorted!",
      mapping: [
        { concept: "Inorder traversal", realWorld: "Scanning the BST in sorted left-to-right shelf order" },
        { concept: "prev.val > curr.val", realWorld: "A drop where a larger book sits before a smaller book" },
        { concept: "first, second swap", realWorld: "Swapping the two misplaced book labels back in place" },
      ],
    },
    simpleSolution: {
      title: "Inorder List + Identify Swapped Pair",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Collect all nodes in inorder sequence, scan the list to find the 1 or 2 inversions where nodes[i].val > nodes[i+1].val, and swap the first inversion's left node with the last inversion's right node.",
      code: `def recoverTree(root) -> None:
    nodes = []

    def inorder(node) -> None:
        if not node:
            return
        inorder(node.left)
        nodes.append(node)
        inorder(node.right)

    inorder(root)
    first = second = None
    for i in range(len(nodes) - 1):
        if nodes[i].val > nodes[i + 1].val:
            if not first:
                first = nodes[i]
            second = nodes[i + 1]

    first.val, second.val = second.val, first.val`,
    },
    optimalSolution: {
      title: "Morris Inorder Traversal (O(1) Extra Space)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Perform an inorder traversal without recursion or an explicit stack by temporarily threading each node's inorder predecessor's right pointer back to the node. Track prev, first, and second on the fly, then swap first.val and second.val.",
      code: `def recoverTree(root) -> None:
    first = second = prev = None
    curr = root

    while curr:
        if not curr.left:
            if prev and prev.val > curr.val:
                if not first:
                    first = prev
                second = curr
            prev = curr
            curr = curr.right
        else:
            pred = curr.left
            while pred.right and pred.right is not curr:
                pred = pred.right
            if not pred.right:
                pred.right = curr  # create thread
                curr = curr.left
            else:
                pred.right = None  # remove thread
                if prev and prev.val > curr.val:
                    if not first:
                        first = prev
                    second = curr
                prev = curr
                curr = curr.right

    first.val, second.val = second.val, first.val`,
    },
    diagramSteps: [
      {
        title: "Step 1: Inorder traversal starts at 1, then visits 3",
        explanation:
          "Tree [3,1,4,null,null,2] has inorder sequence [1, 3, 2, 4]. Visiting 1 then 3 is increasing (no drop yet).",
        graph: {
          label: "Corrupted BST (inorder: 1, 3, 2, 4)",
          nodes: [
            { id: "3", label: "3", x: 160, y: 35, highlight: true },
            { id: "1", label: "1", x: 95, y: 95, highlight: true },
            { id: "4", label: "4", x: 225, y: 95 },
            { id: "2", label: "2", x: 185, y: 155 },
          ],
          edges: [
            { from: "3", to: "1" },
            { from: "3", to: "4" },
            { from: "4", to: "2" },
          ],
        },
        state: [
          { label: "Visited", value: "[1, 3]" },
          { label: "first / second", value: "None / None" },
        ],
        callout: "Morris threading visits nodes in exact inorder without a stack.",
      },
      {
        title: "Step 2: Drop detected at prev=3 > curr=2",
        explanation:
          "Next inorder node is 2. Since prev(3) > curr(2), record first = node(3) and second = node(2).",
        graph: {
          label: "Inversion: 3 > 2",
          nodes: [
            { id: "3", label: "3*", x: 160, y: 35, highlight: true },
            { id: "1", label: "1", x: 95, y: 95 },
            { id: "4", label: "4", x: 225, y: 95 },
            { id: "2", label: "2*", x: 185, y: 155, highlight: true },
          ],
          edges: [
            { from: "3", to: "1" },
            { from: "3", to: "4" },
            { from: "4", to: "2" },
          ],
        },
        state: [
          { label: "Inversion", value: "prev=3 > curr=2" },
          { label: "first / second", value: "node(3) / node(2)" },
        ],
        callout: "If a second drop occurs later, only `second` gets updated.",
      },
      {
        title: "Step 3: Finish at 4 and swap first.val with second.val",
        explanation:
          "Node 4 > 2 (no second drop). Swap values of node(3) and node(2) -> valid BST with inorder [1, 2, 3, 4].",
        graph: {
          label: "Recovered BST (inorder: 1, 2, 3, 4)",
          nodes: [
            { id: "2", label: "2", x: 160, y: 35, highlight: true },
            { id: "1", label: "1", x: 95, y: 95 },
            { id: "4", label: "4", x: 225, y: 95 },
            { id: "3", label: "3", x: 185, y: 155, highlight: true },
          ],
          edges: [
            { from: "2", to: "1" },
            { from: "2", to: "4" },
            { from: "4", to: "3" },
          ],
        },
        state: [
          { label: "Swapped", value: "3 <-> 2" },
          { label: "Extra Space", value: "O(1)" },
        ],
        callout: "Tree pointers stay untouched; only the two node values swap.",
      },
    ],
  },

  // 100. Same Tree
  100: {
    leetcodeId: 100,
    description:
      "Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical and the nodes have the same value.",
    examples: [
      {
        input: "p = [1,2,3], q = [1,2,3]",
        output: "true",
        explanation: "Both trees have the exact same shape and matching node values at every position.",
      },
      {
        input: "p = [1,2], q = [1,null,2]",
        output: "false",
        explanation: "In p, 2 is a left child; in q, 2 is a right child, so their structures differ.",
      },
    ],
    constraints: [
      "The number of nodes in both trees is in the range [0, 100].",
      "-10^4 <= Node.val <= 10^4",
    ],
    analogy: {
      title: "Comparing Two Blueprints With Two Fingers in Lockstep",
      story:
        "Imagine laying two house blueprints side by side and placing your left finger on room 1 of blueprint A and your right finger on room 1 of blueprint B. At every step, both fingers must either land on empty space together, or land on rooms with the exact same label and then move into the left hallway together and the right hallway together. If one finger hits a wall while the other finds a room, the blueprints don't match.",
      mapping: [
        { concept: "not p and not q", realWorld: "Both fingers reach empty space simultaneously (match)" },
        { concept: "not p or not q or p.val != q.val", realWorld: "One blueprint has a room where the other has a wall, or labels differ" },
        { concept: "isSameTree(p.left, q.left)", realWorld: "Moving both fingers into the left hallway in lockstep" },
      ],
    },
    simpleSolution: {
      title: "Serialize Both Trees With Null Markers and Compare",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Record a preorder traversal of each tree that explicitly includes None for missing children, then check if the two lists are equal.",
      code: `def isSameTree(p, q) -> bool:
    def serialize(node, out: list) -> None:
        if not node:
            out.append(None)
            return
        out.append(node.val)
        serialize(node.left, out)
        serialize(node.right, out)

    a, b = [], []
    serialize(p, a)
    serialize(q, b)
    return a == b`,
    },
    optimalSolution: {
      title: "Synchronized Recursive DFS With Early Exit",
      language: "python",
      timeComplexity: "O(min(m, n))",
      spaceComplexity: "O(min(h1, h2))",
      intuition:
        "Compare nodes p and q simultaneously. Return True if both are None, False if only one is None or values differ, and otherwise recursively verify left and right pairs.",
      code: `def isSameTree(p, q) -> bool:
    if not p and not q:
        return True
    if not p or not q or p.val != q.val:
        return False
    return isSameTree(p.left, q.left) and isSameTree(p.right, q.right)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compare roots p=1 and q=1",
        explanation:
          "Both roots exist and hold value 1. Proceed in lockstep to compare (p.left, q.left) and (p.right, q.right).",
        graph: {
          label: "Tree p (left) vs Tree q (right)",
          nodes: [
            { id: "p1", label: "1", x: 90, y: 35, highlight: true },
            { id: "p2", label: "2", x: 55, y: 100 },
            { id: "p3", label: "3", x: 125, y: 100 },
            { id: "q1", label: "1", x: 230, y: 35, highlight: true },
            { id: "q2", label: "2", x: 195, y: 100 },
            { id: "q3", label: "3", x: 265, y: 100 },
          ],
          edges: [
            { from: "p1", to: "p2" },
            { from: "p1", to: "p3" },
            { from: "q1", to: "q2" },
            { from: "q1", to: "q3" },
          ],
        },
        state: [
          { label: "Pair", value: "(p=1, q=1)" },
          { label: "Match?", value: "Yes" },
        ],
        callout: "Values match -> recurse on left children next.",
      },
      {
        title: "Step 2: Compare left children (2, 2)",
        explanation:
          "p.left = 2 and q.left = 2 match. Both of their children are (None, None) -> returns True.",
        graph: {
          label: "Left children match",
          nodes: [
            { id: "p1", label: "1", x: 90, y: 35 },
            { id: "p2", label: "2", x: 55, y: 100, highlight: true },
            { id: "p3", label: "3", x: 125, y: 100 },
            { id: "q1", label: "1", x: 230, y: 35 },
            { id: "q2", label: "2", x: 195, y: 100, highlight: true },
            { id: "q3", label: "3", x: 265, y: 100 },
          ],
          edges: [
            { from: "p1", to: "p2" },
            { from: "p1", to: "p3" },
            { from: "q1", to: "q2" },
            { from: "q1", to: "q3" },
          ],
        },
        state: [
          { label: "Pair", value: "(p=2, q=2)" },
          { label: "Left subtree", value: "True" },
        ],
        callout: "Two None pointers base-case to True.",
      },
      {
        title: "Step 3: Compare right children (3, 3) -> True",
        explanation:
          "p.right = 3 and q.right = 3 match with matching None leaves. Both subtrees return True -> trees are identical!",
        graph: {
          label: "Right children match -> Return True",
          nodes: [
            { id: "p1", label: "1", x: 90, y: 35 },
            { id: "p2", label: "2", x: 55, y: 100 },
            { id: "p3", label: "3", x: 125, y: 100, highlight: true },
            { id: "q1", label: "1", x: 230, y: 35 },
            { id: "q2", label: "2", x: 195, y: 100 },
            { id: "q3", label: "3", x: 265, y: 100, highlight: true },
          ],
          edges: [
            { from: "p1", to: "p2" },
            { from: "p1", to: "p3" },
            { from: "q1", to: "q2" },
            { from: "q1", to: "q3" },
          ],
        },
        state: [
          { label: "Pair", value: "(p=3, q=3)" },
          { label: "Return", value: "True" },
        ],
        callout: "Short-circuit `and` exits immediately on any mismatch.",
      },
    ],
  },

  // 101. Symmetric Tree
  101: {
    leetcodeId: 101,
    description:
      "Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).",
    examples: [
      {
        input: "root = [1,2,2,3,4,4,3]",
        output: "true",
        explanation:
          "The left subtree [2,3,4] is the exact mirror image of the right subtree [2,4,3].",
      },
      {
        input: "root = [1,2,2,null,3,null,3]",
        output: "false",
        explanation:
          "Both 3s are right children, so folding the tree across the center does not align them.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 1000].",
      "-100 <= Node.val <= 100",
    ],
    analogy: {
      title: "Folding a Butterfly's Wings Along Its Spine",
      story:
        "Picture folding a paper butterfly right down the center line (the root). For the two wings to match perfectly, the outer edge of the left wing (left.left) must land on the outer edge of the right wing (right.right), and the inner edge of the left wing (left.right) must land on the inner edge of the right wing (right.left).",
      mapping: [
        { concept: "isMirror(left, right)", realWorld: "Comparing two corresponding spots on opposite wings" },
        { concept: "(left.left, right.right)", realWorld: "Outer wing edges folding onto each other" },
        { concept: "(left.right, right.left)", realWorld: "Inner wing edges folding onto each other" },
      ],
    },
    simpleSolution: {
      title: "Iterative Queue Pairing Mirrored Nodes",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Push (root.left, root.right) into a queue. Repeatedly pop a pair (a, b), verify they match, and enqueue (a.left, b.right) and (a.right, b.left).",
      code: `from collections import deque

def isSymmetric(root) -> bool:
    if not root:
        return True
    q = deque([(root.left, root.right)])

    while q:
        a, b = q.popleft()
        if not a and not b:
            continue
        if not a or not b or a.val != b.val:
            return False
        q.append((a.left, b.right))
        q.append((a.right, b.left))

    return True`,
    },
    optimalSolution: {
      title: "Recursive Mirror DFS",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Define isMirror(a, b): return True if both are None, False if one is None or values differ, otherwise check isMirror(a.left, b.right) and isMirror(a.right, b.left).",
      code: `def isSymmetric(root) -> bool:
    def is_mirror(a, b) -> bool:
        if not a and not b:
            return True
        if not a or not b or a.val != b.val:
            return False
        return is_mirror(a.left, b.right) and is_mirror(a.right, b.left)

    return is_mirror(root.left, root.right) if root else True`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compare root's children (2, 2)",
        explanation:
          "Start at root 1 and pair (root.left=2, root.right=2). Both exist and equal 2.",
        graph: {
          label: "Tree [1, 2, 2, 3, 4, 4, 3]",
          nodes: [
            { id: "1", label: "1", x: 160, y: 25 },
            { id: "2L", label: "2", x: 95, y: 80, highlight: true },
            { id: "2R", label: "2", x: 225, y: 80, highlight: true },
            { id: "3L", label: "3", x: 55, y: 145 },
            { id: "4L", label: "4", x: 130, y: 145 },
            { id: "4R", label: "4", x: 190, y: 145 },
            { id: "3R", label: "3", x: 265, y: 145 },
          ],
          edges: [
            { from: "1", to: "2L" },
            { from: "1", to: "2R" },
            { from: "2L", to: "3L" },
            { from: "2L", to: "4L" },
            { from: "2R", to: "4R" },
            { from: "2R", to: "3R" },
          ],
        },
        state: [
          { label: "Pair", value: "(2L, 2R) -> Match" },
          { label: "Next pairs", value: "Outer (3L, 3R), Inner (4L, 4R)" },
        ],
        callout: "Mirror pairing crosses left-with-right instead of left-with-left.",
      },
      {
        title: "Step 2: Compare outer pair (a.left=3, b.right=3)",
        explanation:
          "Outer nodes 3 and 3 match, and both are leaves -> returns True.",
        graph: {
          label: "Outer mirror pair (3, 3)",
          nodes: [
            { id: "1", label: "1", x: 160, y: 25 },
            { id: "2L", label: "2", x: 95, y: 80 },
            { id: "2R", label: "2", x: 225, y: 80 },
            { id: "3L", label: "3", x: 55, y: 145, highlight: true },
            { id: "4L", label: "4", x: 130, y: 145 },
            { id: "4R", label: "4", x: 190, y: 145 },
            { id: "3R", label: "3", x: 265, y: 145, highlight: true },
          ],
          edges: [
            { from: "1", to: "2L" },
            { from: "1", to: "2R" },
            { from: "2L", to: "3L" },
            { from: "2L", to: "4L" },
            { from: "2R", to: "4R" },
            { from: "2R", to: "3R" },
          ],
        },
        state: [
          { label: "Outer pair", value: "(3, 3) -> True" },
        ],
        callout: "Outer branches align when folded across the vertical center.",
      },
      {
        title: "Step 3: Compare inner pair (a.right=4, b.left=4) -> True",
        explanation:
          "Inner nodes 4 and 4 match and are leaves -> returns True. Entire tree is symmetric!",
        graph: {
          label: "Inner mirror pair (4, 4) -> Return True",
          nodes: [
            { id: "1", label: "1", x: 160, y: 25 },
            { id: "2L", label: "2", x: 95, y: 80 },
            { id: "2R", label: "2", x: 225, y: 80 },
            { id: "3L", label: "3", x: 55, y: 145 },
            { id: "4L", label: "4", x: 130, y: 145, highlight: true },
            { id: "4R", label: "4", x: 190, y: 145, highlight: true },
            { id: "3R", label: "3", x: 265, y: 145 },
          ],
          edges: [
            { from: "1", to: "2L" },
            { from: "1", to: "2R" },
            { from: "2L", to: "3L" },
            { from: "2L", to: "4L" },
            { from: "2R", to: "4R" },
            { from: "2R", to: "3R" },
          ],
        },
        state: [
          { label: "Inner pair", value: "(4, 4) -> True" },
          { label: "Return", value: "True" },
        ],
        callout: "Recursive DFS uses only O(h) stack space vs O(w) for BFS.",
      },
    ],
  },

  // 102. Binary Tree Level Order Traversal
  102: {
    leetcodeId: 102,
    description:
      "Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).",
    examples: [
      {
        input: "root = [3,9,20,null,null,15,7]",
        output: "[[3],[9,20],[15,7]]",
        explanation: "Level 0 has [3], level 1 has [9,20], and level 2 has [15,7].",
      },
      {
        input: "root = [1]",
        output: "[[1]]",
        explanation: "A single-node tree has one level containing [1].",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 2000].",
      "-1000 <= Node.val <= 1000",
    ],
    analogy: {
      title: "Taking a Corporate Org-Chart Photo One Floor at a Time",
      story:
        "Imagine photographing a company's org chart floor by floor: first the CEO alone (level 0), then all VPs standing left to right (level 1), then all managers (level 2). Before each photo, you count exactly how many people are currently waiting in line (`len(q)`). You photograph only those people and send their direct reports to the back of the line for the next floor's photo.",
      mapping: [
        { concept: "deque q", realWorld: "Line of employees waiting to be photographed" },
        { concept: "for _ in range(len(q))", realWorld: "Freezing the count so only the current floor enters this photo" },
        { concept: "q.append(left / right)", realWorld: "Sending direct reports to the back of the line for the next floor" },
      ],
    },
    simpleSolution: {
      title: "DFS With Depth Parameter",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Perform a preorder DFS passing the current depth. Append a new sublist whenever depth == len(res), and append node.val to res[depth].",
      code: `def levelOrder(root) -> list[list[int]]:
    res = []

    def dfs(node, depth: int) -> None:
        if not node:
            return
        if depth == len(res):
            res.append([])
        res[depth].append(node.val)
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 0)
    return res`,
    },
    optimalSolution: {
      title: "Iterative BFS With Level-Size Snapshot",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      intuition:
        "Use a deque initialized with root. On each outer iteration, snapshot level_size = len(q), pop exactly level_size nodes into the current level list, and push their non-null children.",
      code: `from collections import deque

def levelOrder(root) -> list[list[int]]:
    if not root:
        return []
    res = []
    q = deque([root])

    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        res.append(level)

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Level 0 — Process root 3",
        explanation:
          "Queue starts with [3] (size 1). Pop 3 into level 0 and enqueue children 9 and 20.",
        graph: {
          label: "Level 0 highlighted",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30, highlight: true },
            { id: "9", label: "9", x: 95, y: 90 },
            { id: "20", label: "20", x: 225, y: 90 },
            { id: "15", label: "15", x: 180, y: 150 },
            { id: "7", label: "7", x: 270, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Queue after", value: "[9, 20]" },
          { label: "res", value: "[[3]]" },
        ],
        callout: "Snapshot len(q) = 1 separates level 0 from level 1.",
      },
      {
        title: "Step 2: Level 1 — Process 9 and 20",
        explanation:
          "Snapshot len(q) = 2. Pop 9 (no children) and 20 (enqueue 15, 7). Append [9, 20].",
        graph: {
          label: "Level 1 highlighted",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30 },
            { id: "9", label: "9", x: 95, y: 90, highlight: true },
            { id: "20", label: "20", x: 225, y: 90, highlight: true },
            { id: "15", label: "15", x: 180, y: 150 },
            { id: "7", label: "7", x: 270, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Queue after", value: "[15, 7]" },
          { label: "res", value: "[[3], [9, 20]]" },
        ],
        callout: "Left child is always enqueued before right child.",
      },
      {
        title: "Step 3: Level 2 — Process 15 and 7 -> Done",
        explanation:
          "Snapshot len(q) = 2. Pop 15 and 7 (both leaves). Queue is empty -> return [[3],[9,20],[15,7]].",
        graph: {
          label: "Level 2 highlighted",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30 },
            { id: "9", label: "9", x: 95, y: 90 },
            { id: "20", label: "20", x: 225, y: 90 },
            { id: "15", label: "15", x: 180, y: 150, highlight: true },
            { id: "7", label: "7", x: 270, y: 150, highlight: true },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Queue after", value: "[]" },
          { label: "Return", value: "[[3], [9, 20], [15, 7]]" },
        ],
        callout: "Each node enters and leaves the deque exactly once -> O(n).",
      },
    ],
  },

  // 103. Binary Tree Zigzag Level Order Traversal
  103: {
    leetcodeId: 103,
    description:
      "Given the root of a binary tree, return the zigzag level order traversal of its nodes' values (i.e., from left to right, then right to left for the next level, and alternating between).",
    examples: [
      {
        input: "root = [3,9,20,null,null,15,7]",
        output: "[[3],[20,9],[15,7]]",
        explanation:
          "Level 0 goes L->R [3], level 1 goes R->L [20,9], and level 2 goes L->R [15,7].",
      },
      {
        input: "root = [1]",
        output: "[[1]]",
        explanation: "A single-node tree has only level 0: [[1]].",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 2000].",
      "-100 <= Node.val <= 100",
    ],
    analogy: {
      title: "Mowing a Lawn Back and Forth Row by Row",
      story:
        "When you mow a lawn, you don't walk all the way back to the left edge for every strip — you mow row 0 left-to-right, turn around and mow row 1 right-to-left, then row 2 left-to-right. In BFS, we still read the tree normally left-to-right into a queue, but we drop each level's values into a double-ended tray: append to the right on even rows, and append to the left on odd rows.",
      mapping: [
        { concept: "Standard BFS queue", realWorld: "Discovering each row's nodes in consistent left-to-right order" },
        { concept: "left_to_right toggle", realWorld: "Flipping mowing direction after every completed row" },
        { concept: "level.append vs appendleft", realWorld: "Recording the row forward or backward in O(1) per node" },
      ],
    },
    simpleSolution: {
      title: "Standard BFS + Reverse Odd Levels",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Run regular level-order BFS. Keep a boolean flag left_to_right; if False, reverse the level list before appending it to the result.",
      code: `from collections import deque

def zigzagLevelOrder(root) -> list[list[int]]:
    if not root:
        return []
    res = []
    q = deque([root])
    left_to_right = True

    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        if not left_to_right:
            level.reverse()
        res.append(level)
        left_to_right = not left_to_right

    return res`,
    },
    optimalSolution: {
      title: "BFS With Deque Level Builder (Zero Reversal)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      intuition:
        "Build each level in a deque: use append() on left-to-right levels and appendleft() on right-to-left levels so values land directly in zigzag order without an extra reverse pass.",
      code: `from collections import deque

def zigzagLevelOrder(root) -> list[list[int]]:
    if not root:
        return []
    res = []
    q = deque([root])
    left_to_right = True

    while q:
        level = deque()
        for _ in range(len(q)):
            node = q.popleft()
            if left_to_right:
                level.append(node.val)
            else:
                level.appendleft(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        res.append(list(level))
        left_to_right = not left_to_right

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Level 0 (L -> R) collects [3]",
        explanation:
          "left_to_right = True. Pop 3, append to level -> [3]. Enqueue 9 and 20. Flip direction.",
        graph: {
          label: "Level 0: L -> R",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30, highlight: true },
            { id: "9", label: "9", x: 95, y: 90 },
            { id: "20", label: "20", x: 225, y: 90 },
            { id: "15", label: "15", x: 180, y: 150 },
            { id: "7", label: "7", x: 270, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Direction", value: "L -> R" },
          { label: "res", value: "[[3]]" },
        ],
        callout: "BFS queue always enqueues left then right regardless of zigzag direction.",
      },
      {
        title: "Step 2: Level 1 (R -> L) uses appendleft -> [20, 9]",
        explanation:
          "left_to_right = False. Pop 9 -> appendleft -> [9]. Pop 20 -> appendleft -> [20, 9]. Enqueue 15, 7.",
        graph: {
          label: "Level 1: R -> L ([20, 9])",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30 },
            { id: "9", label: "9", x: 95, y: 90, highlight: true },
            { id: "20", label: "20", x: 225, y: 90, highlight: true },
            { id: "15", label: "15", x: 180, y: 150 },
            { id: "7", label: "7", x: 270, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Direction", value: "R -> L (appendleft)" },
          { label: "res", value: "[[3], [20, 9]]" },
        ],
        callout: "appendleft reverses the output order on the fly in O(1).",
      },
      {
        title: "Step 3: Level 2 (L -> R) collects [15, 7] -> Done",
        explanation:
          "left_to_right = True. Pop 15 and 7 using append -> [15, 7]. Return [[3],[20,9],[15,7]].",
        graph: {
          label: "Level 2: L -> R ([15, 7])",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30 },
            { id: "9", label: "9", x: 95, y: 90 },
            { id: "20", label: "20", x: 225, y: 90 },
            { id: "15", label: "15", x: 180, y: 150, highlight: true },
            { id: "7", label: "7", x: 270, y: 150, highlight: true },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Direction", value: "L -> R" },
          { label: "Return", value: "[[3], [20, 9], [15, 7]]" },
        ],
        callout: "Clean O(n) time with zero post-pass list reversals.",
      },
    ],
  },

  // 104. Maximum Depth of Binary Tree
  104: {
    leetcodeId: 104,
    description:
      "Given the root of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    examples: [
      {
        input: "root = [3,9,20,null,null,15,7]",
        output: "3",
        explanation: "The longest root-to-leaf path is 3 -> 20 -> 15 (or 7), which has 3 nodes.",
      },
      {
        input: "root = [1,null,2]",
        output: "2",
        explanation: "The longest path is 1 -> 2, which has depth 2.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 10^4].",
      "-100 <= Node.val <= 100",
    ],
    analogy: {
      title: "Asking Sub-Managers How Deep Their Teams Go",
      story:
        "Suppose a CEO wants to know the deepest chain of command in the company. Instead of walking every hallway personally, the CEO asks both direct reports: 'How deep is your branch?' Each manager asks their own reports and replies with 1 + the deeper of the two answers. An empty desk replies 0.",
      mapping: [
        { concept: "if not root: return 0", realWorld: "An empty desk has depth 0" },
        { concept: "max(left, right)", realWorld: "Picking the deeper of the two sub-teams" },
        { concept: "1 + max(...)", realWorld: "Counting yourself on top of your deepest sub-team" },
      ],
    },
    simpleSolution: {
      title: "Iterative BFS Counting Levels",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(w)",
      intuition:
        "Traverse the tree level by level with a queue and increment depth once per completed level.",
      code: `from collections import deque

def maxDepth(root) -> int:
    if not root:
        return 0
    q = deque([root])
    depth = 0

    while q:
        for _ in range(len(q)):
            node = q.popleft()
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        depth += 1

    return depth`,
    },
    optimalSolution: {
      title: "Bottom-Up Recursive DFS",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "The maximum depth of any node is 0 if it is None, or 1 + max(maxDepth(node.left), maxDepth(node.right)).",
      code: `def maxDepth(root) -> int:
    if not root:
        return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
    },
    diagramSteps: [
      {
        title: "Step 1: Leaves 9, 15, and 7 each return depth 1",
        explanation:
          "Each leaf has None children (returning 0), so 1 + max(0, 0) = 1.",
        graph: {
          label: "Leaf nodes return 1",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30 },
            { id: "9", label: "9(1)", x: 95, y: 90, highlight: true },
            { id: "20", label: "20", x: 225, y: 90 },
            { id: "15", label: "15(1)", x: 180, y: 150, highlight: true },
            { id: "7", label: "7(1)", x: 270, y: 150, highlight: true },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "Leaf depths", value: "d(9)=1, d(15)=1, d(7)=1" },
        ],
        callout: "Postorder recursion bubbles subtree heights upward.",
      },
      {
        title: "Step 2: Node 20 combines children -> depth 2",
        explanation:
          "Node 20 receives 1 from 15 and 1 from 7, returning 1 + max(1, 1) = 2.",
        graph: {
          label: "Node 20 returns 2",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30 },
            { id: "9", label: "9(1)", x: 95, y: 90 },
            { id: "20", label: "20(2)", x: 225, y: 90, highlight: true },
            { id: "15", label: "15(1)", x: 180, y: 150 },
            { id: "7", label: "7(1)", x: 270, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "d(20)", value: "1 + max(1, 1) = 2" },
        ],
        callout: "Each node does O(1) work after its children finish.",
      },
      {
        title: "Step 3: Root 3 combines 1 and 2 -> depth 3",
        explanation:
          "Root 3 computes 1 + max(d(9)=1, d(20)=2) = 3 and returns 3.",
        graph: {
          label: "Root 3 returns 3",
          nodes: [
            { id: "3", label: "3(3)", x: 160, y: 30, highlight: true },
            { id: "9", label: "9(1)", x: 95, y: 90 },
            { id: "20", label: "20(2)", x: 225, y: 90 },
            { id: "15", label: "15(1)", x: 180, y: 150 },
            { id: "7", label: "7(1)", x: 270, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "d(3)", value: "1 + max(1, 2) = 3" },
          { label: "Return", value: "3" },
        ],
        callout: "O(n) time, O(h) recursion stack space.",
      },
    ],
  },

  // 105. Construct Binary Tree from Preorder and Inorder Traversal
  105: {
    leetcodeId: 105,
    description:
      "Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree (with unique values), construct and return the binary tree.",
    examples: [
      {
        input: "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
        output: "[3,9,20,null,null,15,7]",
        explanation:
          "3 is the root (first in preorder). In inorder, [9] is left of 3 and [15,20,7] is right of 3.",
      },
      {
        input: "preorder = [-1], inorder = [-1]",
        output: "[-1]",
        explanation: "A single value constructs a one-node tree.",
      },
    ],
    constraints: [
      "1 <= preorder.length <= 3000",
      "inorder.length == preorder.length",
      "-3000 <= preorder[i], inorder[i] <= 3000",
      "preorder and inorder consist of unique values.",
    ],
    analogy: {
      title: "Rebuilding a Family Tree From Birth-Order and Left-to-Right Seating Lists",
      story:
        "Imagine two lists of guests: preorder always lists the head of a family before their left side and right side, while inorder lists everyone in left-to-right seating order. So the very next name on the preorder list is always the current family's root! Spot that name on the seating chart (using a quick lookup map), and everyone seated to their left belongs to the left subtree while everyone to their right belongs to the right subtree.",
      mapping: [
        { concept: "preorder[pre_idx]", realWorld: "Next root to create in top-down order" },
        { concept: "idx_map[root_val]", realWorld: "Instant O(1) lookup of the root's seat in inorder" },
        { concept: "[in_l .. mid-1] / [mid+1 .. in_r]", realWorld: "Left and right seating slices for the two subtrees" },
      ],
    },
    simpleSolution: {
      title: "Recursive Slicing With inorder.index()",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Pop/read preorder[0] as root, locate it in inorder with .index(), and recursively build left and right subtrees using array slices.",
      code: `def buildTree(preorder: list[int], inorder: list[int]):
    if not preorder or not inorder:
        return None

    root_val = preorder[0]
    mid = inorder.index(root_val)
    root = TreeNode(root_val)
    root.left = buildTree(preorder[1 : mid + 1], inorder[:mid])
    root.right = buildTree(preorder[mid + 1 :], inorder[mid + 1 :])
    return root`,
    },
    optimalSolution: {
      title: "HashMap Index Lookup + Preorder Cursor (O(n))",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Map each value in inorder to its index in O(n) upfront. Advance a single preorder index left-to-right while passing [in_left, in_right] index bounds instead of slicing arrays.",
      code: `def buildTree(preorder: list[int], inorder: list[int]):
    idx_map = {val: i for i, val in enumerate(inorder)}
    pre_idx = 0

    def build(in_left: int, in_right: int):
        nonlocal pre_idx
        if in_left > in_right:
            return None

        root_val = preorder[pre_idx]
        pre_idx += 1
        root = TreeNode(root_val)
        mid = idx_map[root_val]

        root.left = build(in_left, mid - 1)
        root.right = build(mid + 1, in_right)
        return root

    return build(0, len(inorder) - 1)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pick root 3 from preorder[0] and split inorder",
        explanation:
          "preorder=[3,9,20,15,7], inorder=[9,3,15,20,7]. Root is 3 (inorder idx 1), splitting inorder into [9] and [15,20,7].",
        graph: {
          label: "Root 3 created",
          nodes: [{ id: "3", label: "3", x: 160, y: 35, highlight: true }],
          edges: [],
        },
        state: [
          { label: "pre_idx", value: "0 -> val 3" },
          { label: "Left / Right inorder", value: "[9] / [15, 20, 7]" },
        ],
        callout: "Always build root.left before root.right to match preorder's sequence.",
      },
      {
        title: "Step 2: Build left subtree [9], then right root 20",
        explanation:
          "pre_idx=1 gives 9 (leaf in slice [0..0]). Next pre_idx=2 gives 20 (inorder idx 3), splitting [15,20,7] into [15] and [7].",
        graph: {
          label: "Attached 9 (left) and 20 (right)",
          nodes: [
            { id: "3", label: "3", x: 160, y: 35 },
            { id: "9", label: "9", x: 95, y: 95, highlight: true },
            { id: "20", label: "20", x: 225, y: 95, highlight: true },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
          ],
        },
        state: [
          { label: "pre_idx", value: "1 (9), 2 (20)" },
          { label: "20's slices", value: "Left [15], Right [7]" },
        ],
        callout: "HashMap lookup finds mid = idx_map[20] = 3 in O(1).",
      },
      {
        title: "Step 3: Attach 15 and 7 to 20 -> Tree complete!",
        explanation:
          "pre_idx=3 creates 15 as 20.left; pre_idx=4 creates 7 as 20.right. All 5 nodes placed in O(n) time.",
        graph: {
          label: "Completed Binary Tree",
          nodes: [
            { id: "3", label: "3", x: 160, y: 30 },
            { id: "9", label: "9", x: 95, y: 90 },
            { id: "20", label: "20", x: 225, y: 90 },
            { id: "15", label: "15", x: 180, y: 150, highlight: true },
            { id: "7", label: "7", x: 270, y: 150, highlight: true },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "pre_idx", value: "5 (done)" },
          { label: "Time / Space", value: "O(n) / O(n)" },
        ],
        callout: "Passing index bounds eliminates O(n^2) array slicing copies.",
      },
    ],
  },

  // 108. Convert Sorted Array to Binary Search Tree
  108: {
    leetcodeId: 108,
    description:
      "Given an integer array nums where the elements are sorted in ascending order, convert it to a height-balanced binary search tree (where the depth of the two subtrees of every node never differs by more than one).",
    examples: [
      {
        input: "nums = [-10,-3,0,5,9]",
        output: "[0,-3,9,-10,null,5]",
        explanation:
          "Choosing the middle element 0 as root splits [-10,-3] left and [5,9] right, keeping heights balanced.",
      },
      {
        input: "nums = [1,3]",
        output: "[3,1]",
        explanation: "Either [1,null,3] or [3,1] is a valid height-balanced BST.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4",
      "nums is sorted in a strictly increasing order.",
    ],
    analogy: {
      title: "Balancing a Seesaw by Always Picking the Middle Weight",
      story:
        "If you have a sorted lineup of weights and want to hang them into a perfectly balanced mobile, you always pick the exact middle weight as the center pivot. That guarantees the left half and right half have the same number of items (within 1), and because the line is sorted, every left weight is lighter and every right weight is heavier. Repeat the same rule on both halves!",
      mapping: [
        { concept: "mid = (left + right) // 2", realWorld: "Picking the center pivot so both sides stay equal in size" },
        { concept: "[left .. mid-1]", realWorld: "All smaller elements forming the balanced left arm" },
        { concept: "[mid+1 .. right]", realWorld: "All larger elements forming the balanced right arm" },
      ],
    },
    simpleSolution: {
      title: "Divide & Conquer With Array Slicing",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Pick the middle element of nums as root, then recursively build root.left from nums[:mid] and root.right from nums[mid+1:].",
      code: `def sortedArrayToBST(nums: list[int]):
    if not nums:
        return None
    mid = len(nums) // 2
    root = TreeNode(nums[mid])
    root.left = sortedArrayToBST(nums[:mid])
    root.right = sortedArrayToBST(nums[mid + 1 :])
    return root`,
    },
    optimalSolution: {
      title: "In-Place Index Bounds Divide & Conquer (O(n))",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(log n)",
      intuition:
        "Pass (left, right) index boundaries instead of copying slices. Each element becomes a TreeNode exactly once in O(1) work, and recursion depth is O(log n).",
      code: `def sortedArrayToBST(nums: list[int]):
    def build(left: int, right: int):
        if left > right:
            return None
        mid = (left + right) // 2
        node = TreeNode(nums[mid])
        node.left = build(left, mid - 1)
        node.right = build(mid + 1, right)
        return node

    return build(0, len(nums) - 1)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pick middle index 2 (val = 0) as root",
        explanation:
          "Range [0..4] -> mid = 2 -> root = 0. Left half is [0..1] ([-10,-3]), right half is [3..4] ([5,9]).",
        array: {
          label: "nums = [-10, -3, 0, 5, 9]",
          cells: [-10, -3, 0, 5, 9],
          window: [0, 4],
          highlights: [2],
          pointers: [
            { index: 0, label: "L" },
            { index: 2, label: "mid" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Root", value: "0" },
          { label: "Sub-ranges", value: "Left [0..1], Right [3..4]" },
        ],
        callout: "Equal-sized halves guarantee height difference <= 1 everywhere.",
      },
      {
        title: "Step 2: Build left subtree from [0..1]",
        explanation:
          "Range [0..1] -> mid = 0 -> node = -10. Its left [0..-1] is None; its right [1..1] creates leaf -3.",
        array: {
          label: "Left half [0..1]",
          cells: [-10, -3, 0, 5, 9],
          window: [0, 1],
          highlights: [0],
          pointers: [
            { index: 0, label: "L,mid" },
            { index: 1, label: "R" },
          ],
        },
        state: [
          { label: "Left subtree", value: "-10 -> right(-3)" },
        ],
        callout: "Index bounds avoid allocating any temporary sub-arrays.",
      },
      {
        title: "Step 3: Build right subtree from [3..4] -> Done!",
        explanation:
          "Range [3..4] -> mid = 3 -> node = 5, with right child 9 from [4..4]. Resulting BST has height 3 and is balanced.",
        array: {
          label: "Right half [3..4]",
          cells: [-10, -3, 0, 5, 9],
          window: [3, 4],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "L,mid" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Right subtree", value: "5 -> right(9)" },
          { label: "Height", value: "3 (balanced)" },
        ],
        callout: "O(n) time and O(log n) recursion stack space.",
      },
    ],
  },

  // 110. Balanced Binary Tree
  110: {
    leetcodeId: 110,
    description:
      "Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.",
    examples: [
      {
        input: "root = [3,9,20,null,null,15,7]",
        output: "true",
        explanation:
          "At root 3, left height is 1 and right height is 2 (|1 - 2| <= 1), and all subtrees are balanced.",
      },
      {
        input: "root = [1,2,2,3,3,null,null,4,4]",
        output: "false",
        explanation:
          "At root 1, left subtree has height 3 while right subtree has height 1 (|3 - 1| = 2 > 1).",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 5000].",
      "-10^4 <= Node.val <= 10^4",
    ],
    analogy: {
      title: "A Quality-Control Signal That Immediately Pulls the Emergency Cord",
      story:
        "If you inspect balance from the top down, you end up re-measuring the same lower branches over and over (O(n^2)). Instead, inspect from the bottom up: every node reports its height to its parent, UNLESS it discovers an imbalance (|left - right| > 1) — in which case it returns a special alarm code (-1). The moment any parent sees -1 from a child, it skips further work and passes -1 straight to the top.",
      mapping: [
        { concept: "Return height >= 0", realWorld: "Subtree is balanced and reports its exact height" },
        { concept: "Return -1", realWorld: "Pulling the emergency cord — imbalance detected below" },
        { concept: "if left == -1: return -1", realWorld: "Short-circuiting without even inspecting the right branch" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Height Check at Every Node",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(h)",
      intuition:
        "At every node, compute left and right heights using a helper, verify |lh - rh| <= 1, and recursively check both children. Recomputing heights per node takes O(n^2) on skewed trees.",
      code: `def isBalanced(root) -> bool:
    def height(node) -> int:
        if not node:
            return 0
        return 1 + max(height(node.left), height(node.right))

    if not root:
        return True
    if abs(height(root.left) - height(root.right)) > 1:
        return False
    return isBalanced(root.left) and isBalanced(root.right)`,
    },
    optimalSolution: {
      title: "Bottom-Up Single-Pass DFS With -1 Sentinel",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Compute height bottom-up in one postorder pass. Return -1 immediately whenever a subtree is unbalanced, propagating -1 all the way up to root.",
      code: `def isBalanced(root) -> bool:
    def check(node) -> int:
        if not node:
            return 0
        left = check(node.left)
        if left == -1:
            return -1
        right = check(node.right)
        if right == -1 or abs(left - right) > 1:
            return -1
        return 1 + max(left, right)

    return check(root) != -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Bottom-up check reaches deep leaf 4",
        explanation:
          "Tree [1,2,2,3,null,null,null,4]. Leaf 4 returns height 1. Node 3 has left=1, right=0 (diff 1 <= 1) -> returns 2.",
        graph: {
          label: "Imbalanced tree check",
          nodes: [
            { id: "1", label: "1", x: 160, y: 25 },
            { id: "2L", label: "2", x: 100, y: 75 },
            { id: "2R", label: "2", x: 220, y: 75 },
            { id: "3", label: "3(h=2)", x: 65, y: 125, highlight: true },
            { id: "4", label: "4(h=1)", x: 40, y: 165, highlight: true },
          ],
          edges: [
            { from: "1", to: "2L" },
            { from: "1", to: "2R" },
            { from: "2L", to: "3" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "check(4)", value: "1" },
          { label: "check(3)", value: "2 (|1 - 0| <= 1)" },
        ],
        callout: "Every node is visited at most once from the bottom up.",
      },
      {
        title: "Step 2: Left child 2 detects imbalance -> returns -1",
        explanation:
          "At left node 2, left=2 and right=0 -> |2 - 0| = 2 > 1! It immediately returns sentinel -1.",
        graph: {
          label: "Node 2 triggers -1 sentinel",
          nodes: [
            { id: "1", label: "1", x: 160, y: 25 },
            { id: "2L", label: "2(-1!)", x: 100, y: 75, highlight: true },
            { id: "2R", label: "2", x: 220, y: 75 },
            { id: "3", label: "3(h=2)", x: 65, y: 125 },
            { id: "4", label: "4(h=1)", x: 40, y: 165 },
          ],
          edges: [
            { from: "1", to: "2L" },
            { from: "1", to: "2R" },
            { from: "2L", to: "3" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "Node 2L", value: "left=2, right=0 -> diff=2" },
          { label: "check(2L)", value: "-1" },
        ],
        callout: "Returning -1 combines height and validity in one integer.",
      },
      {
        title: "Step 3: Root 1 sees left == -1 and exits early",
        explanation:
          "Root 1 gets left = -1, skips checking right child 2 altogether, and returns False!",
        graph: {
          label: "Root 1 short-circuits -> False",
          nodes: [
            { id: "1", label: "1(-1)", x: 160, y: 25, highlight: true },
            { id: "2L", label: "2(-1)", x: 100, y: 75 },
            { id: "2R", label: "2(skip)", x: 220, y: 75 },
            { id: "3", label: "3", x: 65, y: 125 },
            { id: "4", label: "4", x: 40, y: 165 },
          ],
          edges: [
            { from: "1", to: "2L" },
            { from: "1", to: "2R" },
            { from: "2L", to: "3" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "check(root)", value: "-1" },
          { label: "Return", value: "False" },
        ],
        callout: "O(n) worst-case time vs O(n^2) for top-down height calls.",
      },
    ],
  },

  // 112. Path Sum
  112: {
    leetcodeId: 112,
    description:
      "Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum. A leaf is a node with no children.",
    examples: [
      {
        input: "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
        output: "true",
        explanation: "The root-to-leaf path 5 -> 4 -> 11 -> 2 sums to 22.",
      },
      {
        input: "root = [1,2,3], targetSum = 5",
        output: "false",
        explanation: "The two root-to-leaf paths sum to 3 (1->2) and 4 (1->3); neither equals 5.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 5000].",
      "-1000 <= Node.val <= 1000",
      "-1000 <= targetSum <= 1000",
    ],
    analogy: {
      title: "Spending an Exact Travel Budget Down a Branching Trail",
      story:
        "Imagine starting at the trailhead with a wallet holding targetSum dollars. Every checkpoint you pass deducts its toll (node.val) from your remaining budget. You only win if you arrive at a true dead-end campsite (a leaf with no further trails) with your remaining budget equal to that campsite's exact toll — stopping mid-trail at a fork doesn't count!",
      mapping: [
        { concept: "targetSum - root.val", realWorld: "Remaining travel budget after paying the current checkpoint's toll" },
        { concept: "not root.left and not root.right", realWorld: "Verifying you reached a true leaf campsite, not a fork" },
        { concept: "hasPathSum(left) or hasPathSum(right)", realWorld: "Succeeding if either branch leads to an exact-budget campsite" },
      ],
    },
    simpleSolution: {
      title: "Iterative Stack Tracking (Node, Running Sum)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Use an explicit stack storing (node, running_sum). When popping a leaf node, check if running_sum == targetSum; otherwise push its non-null children with updated sums.",
      code: `def hasPathSum(root, targetSum: int) -> bool:
    if not root:
        return False
    stack = [(root, root.val)]

    while stack:
        node, total = stack.pop()
        if not node.left and not node.right and total == targetSum:
            return True
        if node.right:
            stack.append((node.right, total + node.right.val))
        if node.left:
            stack.append((node.left, total + node.left.val))

    return False`,
    },
    optimalSolution: {
      title: "Recursive DFS Subtracting Remaining Target",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Subtract root.val from targetSum as you descend. At a leaf node, check if remaining == root.val. Short-circuit immediately with `or` once a valid path is found.",
      code: `def hasPathSum(root, targetSum: int) -> bool:
    if not root:
        return False
    if not root.left and not root.right:
        return root.val == targetSum
    rem = targetSum - root.val
    return hasPathSum(root.left, rem) or hasPathSum(root.right, rem)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at root 5 with targetSum = 22",
        explanation:
          "Root 5 is not a leaf. Deduct 5 -> remaining = 17. Descend left to node 4.",
        graph: {
          label: "targetSum = 22",
          nodes: [
            { id: "5", label: "5", x: 160, y: 25, highlight: true },
            { id: "4", label: "4", x: 95, y: 75 },
            { id: "8", label: "8", x: 225, y: 75 },
            { id: "11", label: "11", x: 65, y: 125 },
            { id: "7", label: "7", x: 35, y: 165 },
            { id: "2", label: "2", x: 105, y: 165 },
          ],
          edges: [
            { from: "5", to: "4" },
            { from: "5", to: "8" },
            { from: "4", to: "11" },
            { from: "11", to: "7" },
            { from: "11", to: "2" },
          ],
        },
        state: [
          { label: "Path", value: "[5]" },
          { label: "Remaining", value: "22 - 5 = 17" },
        ],
        callout: "Never stop at an internal node even if remaining hits 0.",
      },
      {
        title: "Step 2: Descend 4 -> 11, leaf 7 misses",
        explanation:
          "At 4: rem = 13. At 11: rem = 2. Left leaf 7 has 7 != 2 -> returns False, so DFS tries right child 2.",
        graph: {
          label: "Checking leaves under 11 (rem = 2)",
          nodes: [
            { id: "5", label: "5", x: 160, y: 25 },
            { id: "4", label: "4", x: 95, y: 75, highlight: true },
            { id: "8", label: "8", x: 225, y: 75 },
            { id: "11", label: "11", x: 65, y: 125, highlight: true },
            { id: "7", label: "7(no)", x: 35, y: 165 },
            { id: "2", label: "2", x: 105, y: 165 },
          ],
          edges: [
            { from: "5", to: "4" },
            { from: "5", to: "8" },
            { from: "4", to: "11" },
            { from: "11", to: "7" },
            { from: "11", to: "2" },
          ],
        },
        state: [
          { label: "Path", value: "[5, 4, 11]" },
          { label: "Remaining", value: "2 (leaf 7 failed)" },
        ],
        callout: "Leaf check `not node.left and not node.right` is essential.",
      },
      {
        title: "Step 3: Leaf 2 matches remaining = 2 -> Return True!",
        explanation:
          "Node 2 is a leaf and 2 == rem (2). Short-circuit `or` bubbles True straight to the root without visiting 8.",
        graph: {
          label: "Valid path: 5 -> 4 -> 11 -> 2 = 22",
          nodes: [
            { id: "5", label: "5", x: 160, y: 25, highlight: true },
            { id: "4", label: "4", x: 95, y: 75, highlight: true },
            { id: "8", label: "8", x: 225, y: 75 },
            { id: "11", label: "11", x: 65, y: 125, highlight: true },
            { id: "7", label: "7", x: 35, y: 165 },
            { id: "2", label: "2(ok!)", x: 105, y: 165, highlight: true },
          ],
          edges: [
            { from: "5", to: "4" },
            { from: "5", to: "8" },
            { from: "4", to: "11" },
            { from: "11", to: "7" },
            { from: "11", to: "2" },
          ],
        },
        state: [
          { label: "Matched path", value: "5 + 4 + 11 + 2 = 22" },
          { label: "Return", value: "True" },
        ],
        callout: "Right subtree (8) is skipped completely thanks to short-circuiting.",
      },
    ],
  },

  // 113. Path Sum II
  113: {
    leetcodeId: 113,
    description:
      "Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths where the sum of the node values in the path equals targetSum. Each path should be returned as a list of the node values.",
    examples: [
      {
        input: "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
        output: "[[5,4,11,2],[5,8,4,5]]",
        explanation:
          "Two root-to-leaf paths sum to 22: 5+4+11+2 = 22 and 5+8+4+5 = 22.",
      },
      {
        input: "root = [1,2,3], targetSum = 5",
        output: "[]",
        explanation: "No root-to-leaf path sums to 5.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 5000].",
      "-1000 <= Node.val <= 1000",
      "-1000 <= targetSum <= 1000",
    ],
    analogy: {
      title: "Keeping One Shared Notebook While Exploring Every Cave Branch",
      story:
        "Instead of photocopying your entire travel log at every fork in a cave system, carry one shared notebook (path). Whenever you step into a room, jot its name on the last line. If you reach a dead-end leaf whose toll matches your exact remaining budget, photocopy the notebook into your final answers folder. Before walking back out of any room, erase its last line (`path.pop()`) so the next branch starts clean.",
      mapping: [
        { concept: "path.append(node.val)", realWorld: "Writing the current room onto the shared notebook" },
        { concept: "res.append(path.copy())", realWorld: "Photocopying the notebook only when a winning leaf is reached" },
        { concept: "path.pop()", realWorld: "Erasing the last entry when stepping back to explore sibling trails" },
      ],
    },
    simpleSolution: {
      title: "DFS Passing New Path Copies at Every Step",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Pass a brand-new list `path + [node.val]` to each recursive call. Simple to write, but allocates a new list at every single node.",
      code: `def pathSum(root, targetSum: int) -> list[list[int]]:
    res = []

    def dfs(node, rem: int, path: list[int]) -> None:
        if not node:
            return
        cur = path + [node.val]
        if not node.left and not node.right and rem == node.val:
            res.append(cur)
            return
        dfs(node.left, rem - node.val, cur)
        dfs(node.right, rem - node.val, cur)

    dfs(root, targetSum, [])
    return res`,
    },
    optimalSolution: {
      title: "DFS Backtracking With One Shared Path List",
      language: "python",
      timeComplexity: "O(n * h)",
      spaceComplexity: "O(h)",
      intuition:
        "Maintain a single mutable path list. Append node.val on entry, copy it into res only at matching leaves, and pop() on exit. Auxiliary space stays O(h) excluding output.",
      code: `def pathSum(root, targetSum: int) -> list[list[int]]:
    res = []
    path = []

    def dfs(node, rem: int) -> None:
        if not node:
            return
        path.append(node.val)
        if not node.left and not node.right and rem == node.val:
            res.append(path.copy())
        else:
            dfs(node.left, rem - node.val)
            dfs(node.right, rem - node.val)
        path.pop()

    dfs(root, targetSum)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Explore left branch and snapshot [5, 4, 11, 2]",
        explanation:
          "Shared path grows [5] -> [5,4] -> [5,4,11] -> [5,4,11,2]. Leaf 2 matches rem=2, so copy path into res.",
        graph: {
          label: "First matching path found",
          nodes: [
            { id: "5", label: "5", x: 160, y: 25, highlight: true },
            { id: "4L", label: "4", x: 95, y: 75, highlight: true },
            { id: "8", label: "8", x: 225, y: 75 },
            { id: "11", label: "11", x: 65, y: 120, highlight: true },
            { id: "2", label: "2", x: 65, y: 165, highlight: true },
            { id: "4R", label: "4", x: 255, y: 120 },
            { id: "5R", label: "5", x: 255, y: 165 },
          ],
          edges: [
            { from: "5", to: "4L" },
            { from: "5", to: "8" },
            { from: "4L", to: "11" },
            { from: "11", to: "2" },
            { from: "8", to: "4R" },
            { from: "4R", to: "5R" },
          ],
        },
        state: [
          { label: "path", value: "[5, 4, 11, 2]" },
          { label: "res", value: "[[5, 4, 11, 2]]" },
        ],
        callout: "Always append `path.copy()`, never `path` directly!",
      },
      {
        title: "Step 2: Backtrack pops 2, 11, 4 back to [5]",
        explanation:
          "Each finished recursive call runs path.pop(), cleanly unwinding path back to [5] before descending right to 8.",
        graph: {
          label: "Unwound back to root 5",
          nodes: [
            { id: "5", label: "5", x: 160, y: 25, highlight: true },
            { id: "4L", label: "4", x: 95, y: 75 },
            { id: "8", label: "8", x: 225, y: 75 },
            { id: "11", label: "11", x: 65, y: 120 },
            { id: "2", label: "2", x: 65, y: 165 },
            { id: "4R", label: "4", x: 255, y: 120 },
            { id: "5R", label: "5", x: 255, y: 165 },
          ],
          edges: [
            { from: "5", to: "4L" },
            { from: "5", to: "8" },
            { from: "4L", to: "11" },
            { from: "11", to: "2" },
            { from: "8", to: "4R" },
            { from: "4R", to: "5R" },
          ],
        },
        state: [
          { label: "path", value: "[5]" },
          { label: "rem", value: "17" },
        ],
        callout: "Reusing one list keeps working memory at O(h).",
      },
      {
        title: "Step 3: Explore right branch and snapshot [5, 8, 4, 5]",
        explanation:
          "Descend 8 (rem=9) -> 4 (rem=5) -> leaf 5 (rem==5!). Copy [5,8,4,5] into res. Return both paths.",
        graph: {
          label: "Second matching path found",
          nodes: [
            { id: "5", label: "5", x: 160, y: 25, highlight: true },
            { id: "4L", label: "4", x: 95, y: 75 },
            { id: "8", label: "8", x: 225, y: 75, highlight: true },
            { id: "11", label: "11", x: 65, y: 120 },
            { id: "2", label: "2", x: 65, y: 165 },
            { id: "4R", label: "4", x: 255, y: 120, highlight: true },
            { id: "5R", label: "5", x: 255, y: 165, highlight: true },
          ],
          edges: [
            { from: "5", to: "4L" },
            { from: "5", to: "8" },
            { from: "4L", to: "11" },
            { from: "11", to: "2" },
            { from: "8", to: "4R" },
            { from: "4R", to: "5R" },
          ],
        },
        state: [
          { label: "path", value: "[5, 8, 4, 5]" },
          { label: "Return", value: "[[5,4,11,2], [5,8,4,5]]" },
        ],
        callout: "Every matching leaf is captured without intermediate list copies.",
      },
    ],
  },

  // 115. Distinct Subsequences
  115: {
    leetcodeId: 115,
    description:
      "Given two strings s and t, return the number of distinct subsequences of s which equals t. A subsequence is formed by deleting zero or more characters from s without disturbing the relative order of the remaining characters.",
    examples: [
      {
        input: 's = "rabbbit", t = "rabbit"',
        output: "3",
        explanation:
          'There are 3 ways to pick two "b"s out of the three "b"s in "rabbbit" to form "rabbit".',
      },
      {
        input: 's = "babgbag", t = "bag"',
        output: "5",
        explanation:
          'Five distinct index combinations in "babgbag" spell "bag".',
      },
    ],
    constraints: [
      "1 <= s.length, t.length <= 1000",
      "s and t consist of English letters.",
      "The answer is guaranteed to fit in a 32-bit signed integer.",
    ],
    analogy: {
      title: "Counting Ways to Highlight a Secret Message in a Newspaper Line",
      story:
        "Imagine reading a line of newspaper text (s) left to right with a highlighter to spell a target word (t). For each letter in the newspaper, you always have the option to skip it and keep whatever progress you already had. If that newspaper letter happens to match the next letter you need in t, you gain a second option: highlight it to extend every partial match from the previous step! The total ways at each cell is simply skip + (take if chars match).",
      mapping: [
        { concept: "dp[i][j]", realWorld: "Ways to highlight t[:j] using the first i characters of s" },
        { concept: "dp[i-1][j]", realWorld: "Skipping s[i-1] (keeping previous ways to form t[:j])" },
        { concept: "+ dp[i-1][j-1] if s[i-1] == t[j-1]", realWorld: "Highlighting s[i-1] to complete t[j-1]" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Recursion With Memoization",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "At indices (i, j) in (s, t), if j == len(t) we found 1 valid subsequence; if i == len(s) we ran out of characters (0). Always allow skipping s[i], and if s[i] == t[j], also add matching both.",
      code: `from functools import lru_cache

def numDistinct(s: str, t: str) -> int:
    m, n = len(s), len(t)

    @lru_cache(maxsize=None)
    def dfs(i: int, j: int) -> int:
        if j == n:
            return 1
        if i == m or m - i < n - j:
            return 0
        ways = dfs(i + 1, j)  # skip s[i]
        if s[i] == t[j]:
            ways += dfs(i + 1, j + 1)  # take s[i]
        return ways

    return dfs(0, 0)`,
    },
    optimalSolution: {
      title: "Bottom-Up 1D DP (Reverse Inner Loop)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(n)",
      intuition:
        "Keep a 1D array dp of size len(t) + 1 with dp[0] = 1 (empty target always has 1 way). For each char ch in s, iterate j backward from len(t) down to 1 so dp[j-1] still holds the previous row's value: if ch == t[j-1], do dp[j] += dp[j-1].",
      code: `def numDistinct(s: str, t: str) -> int:
    m, n = len(s), len(t)
    if m < n:
        return 0

    dp = [0] * (n + 1)
    dp[0] = 1

    for ch in s:
        for j in range(n, 0, -1):
            if ch == t[j - 1]:
                dp[j] += dp[j - 1]

    return dp[n]`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Base column dp[i][0] = 1 for s="babg", t="bg"',
        explanation:
          'There is always 1 way to form empty string "" (delete everything). Row 0 has dp[0][1..2] = 0.',
        grid: {
          label: 'DP Table (rows=s="babg", cols=t="bg")',
          rows: [
            [1, 0, 0],
            [1, ".", "."],
            [1, ".", "."],
            [1, ".", "."],
            [1, ".", "."],
          ],
          highlights: [
            [0, 0],
            [1, 0],
            [2, 0],
            [3, 0],
            [4, 0],
          ],
        },
        state: [
          { label: "s / t", value: '"babg" / "bg"' },
          { label: "dp[0]", value: "1 (base case)" },
        ],
        callout: "Empty target t='' is matched in exactly 1 way by any prefix of s.",
      },
      {
        title: 'Step 2: Process "b", "a", "b" -> two ways to form "b"',
        explanation:
          'Row 1 ("b") matches t[0]="b" -> dp[1][1]=1. Row 2 ("a") copies above. Row 3 ("b") matches t[0]="b" again -> dp[3][1] = 1 + 1 = 2.',
        grid: {
          label: 'After s[:3] = "bab"',
          rows: [
            [1, 0, 0],
            [1, 1, 0],
            [1, 1, 0],
            [1, 2, 0],
            [1, ".", "."],
          ],
          active: [3, 1],
          highlights: [
            [1, 1],
            [3, 1],
          ],
        },
        state: [
          { label: 'Ways for "b"', value: "2 (s[0] or s[2])" },
          { label: 'Ways for "bg"', value: "0" },
        ],
        callout: "When s[i-1] == t[j-1], add diagonal dp[i-1][j-1] to top dp[i-1][j].",
      },
      {
        title: 'Step 3: Process "g" -> completes 2 distinct "bg" subsequences',
        explanation:
          'Row 4 ("g") matches t[1]="g": dp[4][2] = dp[3][2] (0) + dp[3][1] (2) = 2. Return 2!',
        grid: {
          label: "Completed DP Table -> 2",
          rows: [
            [1, 0, 0],
            [1, 1, 0],
            [1, 1, 0],
            [1, 2, 0],
            [1, 2, 2],
          ],
          active: [4, 2],
          highlights: [
            [3, 1],
            [4, 2],
          ],
        },
        state: [
          { label: "Matches", value: "(s[0],s[3]) and (s[2],s[3])" },
          { label: "Return", value: "2" },
        ],
        callout: "Iterating j backward compresses the table to O(n) space.",
      },
    ],
  },
};
