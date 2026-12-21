import type { ProblemGuide } from "./types";

export const SAMPLE_PROBLEM_GUIDES: Record<number, ProblemGuide> = {
  // Sample 1: Sliding Window (#3)
  3: {
    leetcodeId: 3,
    description:
      "Given a string s, find the length of the longest contiguous substring that contains no repeating characters.",
    examples: [
      {
        input: 's = "abcabcbb"',
        output: "3",
        explanation: 'The longest substring without duplicates is "abc", with length 3.',
      },
      {
        input: 's = "bbbbb"',
        output: "1",
        explanation: 'The longest substring without duplicates is "b", with length 1.',
      },
      {
        input: 's = "pwwkew"',
        output: "3",
        explanation:
          'The answer is "wke" (length 3). Note "pwke" is a subsequence, not a contiguous substring.',
      },
    ],
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols, and spaces.",
    ],
    analogy: {
      title: "The Museum Tour Group With Unique Badges",
      story:
        "Imagine walking down a hallway of museum rooms (characters) with a stretchy rope around your tour group (the sliding window). Everyone inside the rope must wear a unique colored badge. You expand the front of the rope (right pointer) one person at a time. The moment someone with a duplicate badge enters, you don't disband the whole tour — you simply move the back of the rope (left pointer) forward just past the earlier person with that same badge. At every valid moment, you record the largest group size you've ever held inside the rope.",
      mapping: [
        { concept: "String s", realWorld: "Line of visitors waiting in order" },
        { concept: "Window [L..R]", realWorld: "The stretchy rope around the current valid group" },
        { concept: "HashMap lastSeen", realWorld: "Clipboard tracking the last spot each badge color appeared" },
        { concept: "L = max(L, lastSeen[ch] + 1)", realWorld: "Jumping the back of the rope past the duplicate badge" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (Check Every Substring)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(min(n, alphabet))",
      intuition:
        "Try every starting index i and extend j to the right while adding characters to a set. Stop as soon as a duplicate appears and track the best length.",
      code: `def lengthOfLongestSubstring(s: str) -> int:
    best = 0
    n = len(s)

    for i in range(n):
        seen = set()
        for j in range(i, n):
            if s[j] in seen:
                break
            seen.add(s[j])
            best = max(best, j - i + 1)

    return best`,
    },
    optimalSolution: {
      title: "Optimal Sliding Window + Last-Seen Index Map",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(min(n, alphabet))",
      intuition:
        "Keep a window [left..right] with all unique characters. Store each character's most recent index in a dictionary. When a duplicate falls inside the current window, jump left directly to last_seen[ch] + 1 in O(1).",
      code: `def lengthOfLongestSubstring(s: str) -> int:
    last_seen = {}
    left = 0
    best = 0

    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1

        last_seen[ch] = right
        best = max(best, right - left + 1)

    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start with an empty window",
        explanation:
          'Input s = "abca". Place both L and R at index 0. Character "a" is unseen, so add it to last_seen and update best = 1.',
        array: {
          label: 's = "abca"',
          cells: ["a", "b", "c", "a"],
          window: [0, 0],
          highlights: [0],
          pointers: [
            { index: 0, label: "L,R" },
          ],
        },
        state: [
          { label: "Window", value: '"a" (len 1)' },
          { label: "last_seen", value: "{ a: 0 }" },
          { label: "best", value: "1" },
        ],
        callout: "No duplicate yet -> expand R on the next step.",
      },
      {
        title: 'Step 2: Expand R to index 1 ("b")',
        explanation:
          '"b" is not in last_seen. Record b -> 1. Window grows to "ab" (length 2).',
        array: {
          label: 's = "abca"',
          cells: ["a", "b", "c", "a"],
          window: [0, 1],
          highlights: [1],
          pointers: [
            { index: 0, label: "L" },
            { index: 1, label: "R" },
          ],
        },
        state: [
          { label: "Window", value: '"ab" (len 2)' },
          { label: "last_seen", value: "{ a: 0, b: 1 }" },
          { label: "best", value: "2" },
        ],
      },
      {
        title: 'Step 3: Expand R to index 2 ("c")',
        explanation:
          '"c" is unseen. Record c -> 2. Window grows to "abc" (length 3). New best = 3!',
        array: {
          label: 's = "abca"',
          cells: ["a", "b", "c", "a"],
          window: [0, 2],
          highlights: [2],
          pointers: [
            { index: 0, label: "L" },
            { index: 2, label: "R" },
          ],
        },
        state: [
          { label: "Window", value: '"abc" (len 3)' },
          { label: "last_seen", value: "{ a: 0, b: 1, c: 2 }" },
          { label: "best", value: "3" },
        ],
        callout: 'Peak unique window found: "abc" (length 3).',
      },
      {
        title: 'Step 4: Duplicate detected at R = 3 ("a")',
        explanation:
          '"a" is already in last_seen at index 0, which is >= L (0). We must shrink the left side past index 0.',
        array: {
          label: 's = "abca"',
          cells: ["a", "b", "c", "a"],
          window: [0, 3],
          highlights: [0, 3],
          pointers: [
            { index: 0, label: "L (dup)" },
            { index: 3, label: "R (dup)" },
          ],
        },
        state: [
          { label: "Conflict", value: 's[3] == "a" (last_seen[a] = 0 >= L)' },
          { label: "Action", value: "Jump L = 0 + 1 = 1" },
          { label: "best", value: "3" },
        ],
        callout: "Jumping L directly avoids re-scanning characters.",
      },
      {
        title: 'Step 5: Window slides to [1..3] ("bca") and finishes',
        explanation:
          'Update last_seen["a"] = 3. Window is now "bca" (length 3). End of string reached -> return best = 3.',
        array: {
          label: 's = "abca"',
          cells: ["a", "b", "c", "a"],
          window: [1, 3],
          highlights: [1, 2, 3],
          pointers: [
            { index: 1, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "Window", value: '"bca" (len 3)' },
          { label: "last_seen", value: "{ a: 3, b: 1, c: 2 }" },
          { label: "Return", value: "3" },
        ],
        callout: "Total work: each pointer moves right at most n times -> O(n).",
      },
    ],
  },

  // Sample 2: Multi-source BFS (#994)
  994: {
    leetcodeId: 994,
    description:
      "You are given an m x n grid where 0 = empty cell, 1 = fresh orange, and 2 = rotten orange. Every minute, any fresh orange 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum number of minutes until no fresh orange remains, or -1 if impossible.",
    examples: [
      {
        input: "grid = [[2,1,1],[1,1,0],[0,1,1]]",
        output: "4",
        explanation: "Rot spreads wave-by-wave from (0,0) and reaches (2,2) at minute 4.",
      },
      {
        input: "grid = [[2,1,1],[0,1,1],[1,0,1]]",
        output: "-1",
        explanation: "The fresh orange at bottom-left (2,0) is isolated by empty cells and never rots.",
      },
      {
        input: "grid = [[0,2]]",
        output: "0",
        explanation: "There are already 0 fresh oranges at minute 0.",
      },
    ],
    constraints: [
      "m == grid.length, n == grid[i].length",
      "1 <= m, n <= 10",
      "grid[i][j] is 0, 1, or 2.",
    ],
    analogy: {
      title: "Domino Waves From Multiple Fires at Once",
      story:
        "Picture a warehouse crate grid where several oranges are already spoiled at t = 0. Spoilage doesn't travel down one hallway completely before starting another (that would be DFS). Instead, it radiates outward simultaneously from ALL spoiled oranges at the exact same clock tick — like ripples from multiple pebbles dropped into a pond at the same moment. Each full ring of the ripple equals exactly 1 minute.",
      mapping: [
        { concept: "Initial Queue (all 2s)", realWorld: "All pebbles dropped into the pond at t = 0" },
        { concept: "One BFS level loop", realWorld: "One 1-minute ripple expanding 1 step in all 4 directions" },
        { concept: "Mark cell = 2 on push", realWorld: "Tagging an orange immediately so two neighbors don't double-queue it" },
        { concept: "fresh == 0 check at end", realWorld: "Verifying no isolated crate was left untouched" },
      ],
    },
    simpleSolution: {
      title: "Simple Minute-by-Minute Grid Scan",
      language: "python",
      timeComplexity: "O((m * n)^2)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Each minute, scan the whole grid to find every fresh orange touching a rotten one, collect them in a list, turn them all rotten at once, and repeat until nothing changes.",
      code: `def orangesRotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    minutes = 0

    while True:
        to_rot = []
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == 1:
                    for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                        nr, nc = r + dr, c + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 2:
                            to_rot.append((r, c))
                            break
        if not to_rot:
            break
        for r, c in to_rot:
            grid[r][c] = 2
        minutes += 1

    for row in grid:
        if 1 in row:
            return -1
    return minutes`,
    },
    optimalSolution: {
      title: "Optimal Multi-Source BFS (Deque + Level Loop)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Push all initially rotten oranges into a deque and count fresh oranges. Process one level per minute; mark fresh neighbors rotten as soon as you push them so each cell enters the queue at most once.",
      code: `from collections import deque

def orangesRotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    q = deque()
    fresh = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                q.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while q and fresh > 0:
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2  # mark when pushing, not popping!
                    fresh -= 1
                    q.append((nr, nc))
        minutes += 1

    return minutes if fresh == 0 else -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Minute 0 — Seed queue with all rotten cells",
        explanation:
          "Scan grid once. Enqueue all cells with value 2: (0,0). Count fresh cells (value 1): fresh = 6.",
        grid: {
          label: "Grid at t = 0",
          rows: [
            ["R", "F", "F"],
            ["F", "F", "."],
            [".", "F", "F"],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
          legend: [
            { symbol: "R", meaning: "Rotten (2)" },
            { symbol: "F", meaning: "Fresh (1)" },
            { symbol: ".", meaning: "Empty (0)" },
          ],
        },
        state: [
          { label: "Queue", value: "[(0,0)]" },
          { label: "fresh", value: "6" },
          { label: "minutes", value: "0" },
        ],
        callout: "All initial rotten cells enter the queue together at t = 0.",
      },
      {
        title: "Step 2: Minute 1 — First ripple from (0,0)",
        explanation:
          "Pop (0,0). Its fresh neighbors (0,1) and (1,0) turn rotten immediately on push. fresh drops 6 -> 4.",
        grid: {
          label: "Grid at t = 1",
          rows: [
            ["R", "R*", "F"],
            ["R*", "F", "."],
            [".", "F", "F"],
          ],
          highlights: [
            [0, 1],
            [1, 0],
          ],
          legend: [
            { symbol: "R*", meaning: "Newly rotten this minute" },
            { symbol: "F", meaning: "Fresh" },
          ],
        },
        state: [
          { label: "Queue", value: "[(0,1), (1,0)]" },
          { label: "fresh", value: "4" },
          { label: "minutes", value: "1" },
        ],
      },
      {
        title: "Step 3: Minute 2 — Second ripple",
        explanation:
          "Process level size 2: (0,1) rots (0,2) & (1,1); (1,0) sees (1,1) is ALREADY marked rotten on push -> no duplicate enqueue!",
        grid: {
          label: "Grid at t = 2",
          rows: [
            ["R", "R", "R*"],
            ["R", "R*", "."],
            [".", "F", "F"],
          ],
          highlights: [
            [0, 2],
            [1, 1],
          ],
        },
        state: [
          { label: "Queue", value: "[(0,2), (1,1)]" },
          { label: "fresh", value: "2" },
          { label: "minutes", value: "2" },
        ],
        callout: "Marking rotten when pushing prevents (1,1) from being queued twice.",
      },
      {
        title: "Step 4: Minute 3 — Third ripple",
        explanation:
          "(0,2) has no fresh neighbors. (1,1) rots (2,1). fresh drops 2 -> 1.",
        grid: {
          label: "Grid at t = 3",
          rows: [
            ["R", "R", "R"],
            ["R", "R", "."],
            [".", "R*", "F"],
          ],
          highlights: [[2, 1]],
        },
        state: [
          { label: "Queue", value: "[(2,1)]" },
          { label: "fresh", value: "1" },
          { label: "minutes", value: "3" },
        ],
      },
      {
        title: "Step 5: Minute 4 — Final fresh orange rots",
        explanation:
          "(2,1) rots (2,2). fresh hits 0, so the while loop terminates cleanly -> return 4.",
        grid: {
          label: "Grid at t = 4 (Done)",
          rows: [
            ["R", "R", "R"],
            ["R", "R", "."],
            [".", "R", "R*"],
          ],
          highlights: [[2, 2]],
        },
        state: [
          { label: "Queue", value: "[(2,2)]" },
          { label: "fresh", value: "0" },
          { label: "Return", value: "4" },
        ],
        callout: "Each cell visited once -> O(m * n) time, O(m * n) space.",
      },
    ],
  },
};

export function getProblemGuide(leetcodeId: number | null | undefined): ProblemGuide | null {
  if (!leetcodeId) return null;
  return SAMPLE_PROBLEM_GUIDES[leetcodeId] ?? null;
}

export const AVAILABLE_GUIDE_IDS = new Set<number>(
  Object.keys(SAMPLE_PROBLEM_GUIDES).map(Number)
);
