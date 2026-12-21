import type { ProblemGuide } from "./types";

export const BATCH_02_GUIDES: Record<number, ProblemGuide> = {
  // #42: Trapping Rain Water
  42: {
    leetcodeId: 42,
    description:
      "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    examples: [
      {
        input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        output: "6",
        explanation:
          "The elevation bars form valleys that hold 1 + 1 + 2 + 1 + 1 = 6 units of rainwater.",
      },
      {
        input: "height = [4,2,0,3,2,5]",
        output: "9",
        explanation:
          "Between the outer walls of heights 4 and 5, water fills up to level 4 across the interior bars: (4-2)+(4-0)+(4-3)+(4-2) = 9.",
      },
    ],
    constraints: [
      "n == height.length",
      "1 <= n <= 2 * 10^4",
      "0 <= height[i] <= 10^5",
    ],
    analogy: {
      title: "Filling Rooftop Pools Between Two Retaining Walls",
      story:
        "Picture standing on a row of terraced rooftops during a rainstorm. Above any single tile, water can only rise as high as the shorter of the tallest wall to its left and the tallest wall to its right. By walking inward from both ends at once, you always know which side has the lower retaining wall, so you can immediately measure the exact depth of water on that side without ever looking back.",
      mapping: [
        { concept: "left_max and right_max", realWorld: "Tallest retaining wall seen so far from each end" },
        { concept: "Move pointer with smaller max", realWorld: "Measure water on the side limited by the shorter wall" },
        { concept: "max_side - height[i]", realWorld: "Depth of puddle standing above rooftop tile i" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (Scan Left & Right Max per Bar)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For every bar i, scan left to find the tallest wall to its left and scan right to find the tallest wall to its right. Water above bar i is min(left_max, right_max) - height[i].",
      code: `def trap(height: list[int]) -> int:
    n = len(height)
    water = 0
    for i in range(1, n - 1):
        left_max = max(height[:i + 1])
        right_max = max(height[i:])
        water += min(left_max, right_max) - height[i]
    return water`,
    },
    optimalSolution: {
      title: "Optimal Two Pointers (Inward Retaining Walls)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Maintain left and right pointers along with left_max and right_max. Whenever left_max <= right_max, the water level at left is strictly bounded by left_max, so process left and advance it; otherwise process right.",
      code: `def trap(height: list[int]) -> int:
    if not height:
        return 0
    left, right = 0, len(height) - 1
    left_max, right_max = height[left], height[right]
    water = 0

    while left < right:
        if left_max <= right_max:
            left += 1
            left_max = max(left_max, height[left])
            water += left_max - height[left]
        else:
            right -= 1
            right_max = max(right_max, height[right])
            water += right_max - height[right]

    return water`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize outer pointers",
        explanation:
          "Input height = [3, 0, 2, 0, 4]. Start L at 0 (left_max = 3) and R at 4 (right_max = 4).",
        array: {
          label: "height",
          cells: [3, 0, 2, 0, 4],
          highlights: [0, 4],
          pointers: [
            { index: 0, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "left_max / right_max", value: "3 / 4" },
          { label: "water", value: "0" },
        ],
        callout: "left_max (3) <= right_max (4), so left side is the bottleneck.",
      },
      {
        title: "Step 2: Advance L to index 1 (height 0)",
        explanation:
          "left_max stays 3. Because right_max >= 3, bar 1 traps 3 - 0 = 3 units of water.",
        array: {
          label: "height",
          cells: [3, 0, 2, 0, 4],
          highlights: [1],
          pointers: [
            { index: 1, label: "L (+3)" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "left_max / right_max", value: "3 / 4" },
          { label: "water", value: "3" },
        ],
        callout: "We never need to know if a taller wall lies between L and R.",
      },
      {
        title: "Step 3: Advance L across indices 2 and 3",
        explanation:
          "At index 2 (height 2), trap 3 - 2 = 1. At index 3 (height 0), trap 3 - 0 = 3. Total water reaches 7.",
        array: {
          label: "height",
          cells: [3, 0, 2, 0, 4],
          highlights: [2, 3],
          pointers: [
            { index: 3, label: "L (+3)" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "left_max / right_max", value: "3 / 4" },
          { label: "water", value: "7" },
        ],
        callout: "Next step L meets R at index 4 -> loop terminates, return 7.",
      },
    ],
  },

  // #45: Jump Game II
  45: {
    leetcodeId: 45,
    description:
      "You are given a 0-indexed array of integers nums of length n. You are initially positioned at nums[0], and each element nums[i] represents the maximum jump length from index i. Return the minimum number of jumps to reach nums[n - 1]. You can assume you can always reach the last index.",
    examples: [
      {
        input: "nums = [2,3,1,1,4]",
        output: "2",
        explanation:
          "Jump 1 step from index 0 to index 1, then 3 steps from index 1 to the last index 4.",
      },
      {
        input: "nums = [2,3,0,1,4]",
        output: "2",
        explanation:
          "Jump from index 0 to index 1, then jump 3 steps directly over the 0 to index 4.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "0 <= nums[i] <= 1000",
      "It is guaranteed that you can reach nums[n - 1].",
    ],
    analogy: {
      title: "Road Trip Refueling Between Highway Exits",
      story:
        "Imagine driving along a highway where each mile marker tells you how far a gas station there can carry you. You don't stop at the first station you pass — instead, you drive until your current tank runs dry (end of current jump range) while remembering the station along that stretch that gives the farthest next range. Only when you hit the boundary do you commit to a refill and extend your horizon.",
      mapping: [
        { concept: "current_end", realWorld: "Farthest mile marker reachable on your current tank" },
        { concept: "farthest", realWorld: "Best next horizon seen among all stations passed so far" },
        { concept: "jumps += 1", realWorld: "Committing to the single best refill before the tank empties" },
      ],
    },
    simpleSolution: {
      title: "Simple Dynamic Programming (O(n^2))",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Let dp[i] be the minimum jumps to reach index i. For each index i, update dp[j] = min(dp[j], dp[i] + 1) for every reachable j within i + nums[i].",
      code: `def jump(nums: list[int]) -> int:
    n = len(nums)
    dp = [float("inf")] * n
    dp[0] = 0
    for i in range(n):
        for j in range(i + 1, min(n, i + nums[i] + 1)):
            dp[j] = min(dp[j], dp[i] + 1)
    return dp[-1]`,
    },
    optimalSolution: {
      title: "Optimal Greedy BFS-by-Levels",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Treat each jump as a BFS level [left..current_end]. While scanning indices in the current level, track the farthest index reachable for the next level. Whenever i reaches current_end, increment jumps and set current_end = farthest.",
      code: `def jump(nums: list[int]) -> int:
    jumps = 0
    current_end = 0
    farthest = 0

    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == current_end:
            jumps += 1
            current_end = farthest

    return jumps`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at index 0 (Jump 1 boundary)",
        explanation:
          "At i = 0, farthest = max(0, 0 + 2) = 2. Since i == current_end (0), take jump 1 and set current_end = 2.",
        array: {
          label: "nums = [2, 3, 1, 1, 4]",
          cells: [2, 3, 1, 1, 4],
          window: [0, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "i, end" }],
        },
        state: [
          { label: "jumps", value: "1" },
          { label: "current_end", value: "2" },
          { label: "farthest", value: "2" },
        ],
        callout: "Jump 1 can land anywhere in [1..2].",
      },
      {
        title: "Step 2: Scan level 1 at i = 1",
        explanation:
          "From index 1 (value 3), we can reach 1 + 3 = 4. Update farthest = 4. i != current_end, so keep scanning.",
        array: {
          label: "nums = [2, 3, 1, 1, 4]",
          cells: [2, 3, 1, 1, 4],
          window: [1, 2],
          highlights: [1],
          pointers: [
            { index: 1, label: "i" },
            { index: 2, label: "end" },
          ],
        },
        state: [
          { label: "jumps", value: "1" },
          { label: "current_end", value: "2" },
          { label: "farthest", value: "4" },
        ],
        callout: "Index 1 unlocks the final index 4 for the next jump.",
      },
      {
        title: "Step 3: Reach level boundary at i = 2",
        explanation:
          "At i = 2, i + nums[2] = 3 (farthest remains 4). Since i == current_end (2), take jump 2 and set current_end = 4.",
        array: {
          label: "nums = [2, 3, 1, 1, 4]",
          cells: [2, 3, 1, 1, 4],
          window: [3, 4],
          highlights: [2, 4],
          pointers: [
            { index: 2, label: "i" },
            { index: 4, label: "new end" },
          ],
        },
        state: [
          { label: "jumps", value: "2" },
          { label: "current_end", value: "4" },
          { label: "Return", value: "2" },
        ],
        callout: "Loop stops before last index; minimum jumps = 2.",
      },
    ],
  },

  // #46: Permutations
  46: {
    leetcodeId: 46,
    description:
      "Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.",
    examples: [
      {
        input: "nums = [1,2,3]",
        output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
        explanation: "There are 3! = 6 unique orderings of the 3 distinct elements.",
      },
      {
        input: "nums = [0,1]",
        output: "[[0,1],[1,0]]",
        explanation: "There are 2! = 2 orderings: [0,1] and [1,0].",
      },
    ],
    constraints: [
      "1 <= nums.length <= 6",
      "-10 <= nums[i] <= 10",
      "All the integers of nums are unique.",
    ],
    analogy: {
      title: "Arranging Guests in a Row of Empty Chairs",
      story:
        "Suppose you have n distinct guests and n chairs lined up for a photo. For the first chair, you try seating each guest one by one. With that guest seated, you recursively fill the remaining chairs with whoever is still standing. Once a photo is snapped, you ask the last guest to stand back up (backtrack) so the next guest can take that seat.",
      mapping: [
        { concept: "path", realWorld: "Guests currently seated from left to right" },
        { concept: "used array / swap", realWorld: "Tracking which guests are already seated vs. standing" },
        { concept: "path.pop() / swap back", realWorld: "Asking a guest to stand up to try another arrangement" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive List Slicing",
      language: "python",
      timeComplexity: "O(n * n!)",
      spaceComplexity: "O(n * n!)",
      intuition:
        "Pick each element from the remaining list, append it to the current path, and recurse on a new list excluding that element.",
      code: `def permute(nums: list[int]) -> list[list[int]]:
    res = []

    def dfs(remaining: list[int], path: list[int]) -> None:
        if not remaining:
            res.append(path)
            return
        for i in range(len(remaining)):
            dfs(remaining[:i] + remaining[i + 1:], path + [remaining[i]])

    dfs(nums, [])
    return res`,
    },
    optimalSolution: {
      title: "Optimal In-Place Swapping Backtracking",
      language: "python",
      timeComplexity: "O(n * n!)",
      spaceComplexity: "O(n)",
      intuition:
        "Fix positions 0..first-1. For position first, swap each index i in [first..n-1] into slot first, recurse on first + 1, then swap back to restore the array without allocating intermediate lists.",
      code: `def permute(nums: list[int]) -> list[list[int]]:
    res = []
    n = len(nums)

    def backtrack(first: int) -> None:
        if first == n:
            res.append(nums[:])
            return
        for i in range(first, n):
            nums[first], nums[i] = nums[i], nums[first]
            backtrack(first + 1)
            nums[first], nums[i] = nums[i], nums[first]

    backtrack(0)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Fix slot 0 with 1",
        explanation:
          "At depth 0, choose 1 for position 0 (swap 0 with 0). Remaining choices for slots 1..2 are {2, 3}.",
        graph: {
          label: "Decision Tree for [1, 2, 3]",
          nodes: [
            { id: "r", label: "[]", x: 150, y: 20 },
            { id: "1", label: "[1]", x: 60, y: 80, highlight: true },
            { id: "2", label: "[2]", x: 150, y: 80 },
            { id: "3", label: "[3]", x: 240, y: 80 },
          ],
          edges: [
            { from: "r", to: "1", directed: true },
            { from: "r", to: "2", directed: true },
            { from: "r", to: "3", directed: true },
          ],
        },
        state: [
          { label: "first", value: "0" },
          { label: "nums", value: "[1, 2, 3]" },
        ],
        callout: "Each of the 3 elements gets a turn at index 0.",
      },
      {
        title: "Step 2: Branch to leaf [1, 2, 3]",
        explanation:
          "Fix 2 at slot 1 and 3 at slot 2. When first == 3, copy [1, 2, 3] into results.",
        graph: {
          label: "Subtree under [1]",
          nodes: [
            { id: "1", label: "[1]", x: 150, y: 20 },
            { id: "12", label: "[1,2]", x: 80, y: 80, highlight: true },
            { id: "13", label: "[1,3]", x: 220, y: 80 },
            { id: "123", label: "[1,2,3]", x: 80, y: 140, highlight: true },
          ],
          edges: [
            { from: "1", to: "12", directed: true },
            { from: "1", to: "13", directed: true },
            { from: "12", to: "123", directed: true },
          ],
        },
        state: [
          { label: "first", value: "3 (base case)" },
          { label: "res", value: "[[1,2,3]]" },
        ],
        callout: "Copy nums[:] at the leaf so future swaps don't mutate saved answers.",
      },
      {
        title: "Step 3: Backtrack and swap 2 with 3",
        explanation:
          "Undo the swap, return to first = 1, swap indices 1 and 2 to form [1, 3, 2], and record the second leaf.",
        graph: {
          label: "Backtrack & explore [1, 3, 2]",
          nodes: [
            { id: "1", label: "[1]", x: 150, y: 20 },
            { id: "12", label: "[1,2]", x: 80, y: 80 },
            { id: "13", label: "[1,3]", x: 220, y: 80, highlight: true },
            { id: "132", label: "[1,3,2]", x: 220, y: 140, highlight: true },
          ],
          edges: [
            { from: "1", to: "12", directed: true },
            { from: "1", to: "13", directed: true },
            { from: "13", to: "132", directed: true },
          ],
        },
        state: [
          { label: "res", value: "[[1,2,3], [1,3,2], ...]" },
          { label: "Total leaves", value: "3! = 6" },
        ],
        callout: "Swapping back restores [1, 2, 3] cleanly before trying 2 at index 0.",
      },
    ],
  },

  // #47: Permutations II
  47: {
    leetcodeId: 47,
    description:
      "Given a collection of numbers, nums, that might contain duplicates, return all possible unique permutations in any order.",
    examples: [
      {
        input: "nums = [1,1,2]",
        output: "[[1,1,2],[1,2,1],[2,1,1]]",
        explanation:
          "Because 1 appears twice, swapping the two 1s yields identical permutations, so only 3 unique orderings exist.",
      },
      {
        input: "nums = [1,2,3]",
        output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
        explanation: "All elements are distinct, so all 6 permutations are unique.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 8",
      "-10 <= nums[i] <= 10",
    ],
    analogy: {
      title: "Arranging Identical Colored Marbles in Slots",
      story:
        "If you have two identical red marbles and one blue marble, placing the first red marble in slot 1 produces the exact same visual pattern as placing the second red marble in slot 1. Instead of picking marbles by index and throwing away duplicate photos later, you simply count how many marbles of each color remain and try each distinct color once per slot.",
      mapping: [
        { concept: "Counter(nums)", realWorld: "Jar tallying how many marbles of each color are left" },
        { concept: "Loop over unique keys", realWorld: "Trying each distinct color at most once in the current slot" },
        { concept: "count[num] -= 1 / += 1", realWorld: "Placing a marble down and returning it on backtrack" },
      ],
    },
    simpleSolution: {
      title: "Simple Permutations + Set Deduplication",
      language: "python",
      timeComplexity: "O(n * n!)",
      spaceComplexity: "O(n * n!)",
      intuition:
        "Generate all n! permutations as if elements were distinct, and insert each tuple into a set to filter out duplicates at the end.",
      code: `def permuteUnique(nums: list[int]) -> list[list[int]]:
    seen = set()

    def dfs(rem: list[int], path: list[int]) -> None:
        if not rem:
            seen.add(tuple(path))
            return
        for i in range(len(rem)):
            dfs(rem[:i] + rem[i + 1:], path + [rem[i]])

    dfs(nums, [])
    return [list(p) for p in seen]`,
    },
    optimalSolution: {
      title: "Optimal Frequency-Map Backtracking",
      language: "python",
      timeComplexity: "O(n * unique_permutations)",
      spaceComplexity: "O(n)",
      intuition:
        "Count occurrences of each distinct value with Counter. At each recursion level, iterate only over unique numbers with remaining count > 0, pruning entire duplicate subtrees before they are built.",
      code: `from collections import Counter

def permuteUnique(nums: list[int]) -> list[list[int]]:
    res = []
    counts = Counter(nums)
    path = []

    def backtrack() -> None:
        if len(path) == len(nums):
            res.append(path[:])
            return
        for num in counts:
            if counts[num] > 0:
                counts[num] -= 1
                path.append(num)
                backtrack()
                path.pop()
                counts[num] += 1

    backtrack()
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Count frequencies of [1, 1, 2]",
        explanation:
          "Build counts = {1: 2, 2: 1}. At the root, only two branches exist (1 and 2), not three.",
        graph: {
          label: "Pruned Decision Tree",
          nodes: [
            { id: "r", label: "{}", x: 150, y: 20 },
            { id: "1", label: "[1]", x: 90, y: 80, highlight: true },
            { id: "2", label: "[2]", x: 210, y: 80 },
          ],
          edges: [
            { from: "r", to: "1", label: "use 1", directed: true },
            { from: "r", to: "2", label: "use 2", directed: true },
          ],
        },
        state: [
          { label: "counts", value: "{ 1: 2, 2: 1 }" },
          { label: "Branches at root", value: "2 (no duplicate 1)" },
        ],
        callout: "Iterating over unique keys automatically skips duplicate sibling branches.",
      },
      {
        title: "Step 2: Expand [1] into [1,1,2] and [1,2,1]",
        explanation:
          "With path = [1], counts = {1: 1, 2: 1}. Both 1 and 2 are available, producing leaves [1,1,2] and [1,2,1].",
        graph: {
          label: "Subtree under [1]",
          nodes: [
            { id: "1", label: "[1]", x: 150, y: 20 },
            { id: "11", label: "[1,1]", x: 80, y: 80, highlight: true },
            { id: "12", label: "[1,2]", x: 220, y: 80, highlight: true },
            { id: "112", label: "[1,1,2]", x: 80, y: 140, highlight: true },
            { id: "121", label: "[1,2,1]", x: 220, y: 140, highlight: true },
          ],
          edges: [
            { from: "1", to: "11", directed: true },
            { from: "1", to: "12", directed: true },
            { from: "11", to: "112", directed: true },
            { from: "12", to: "121", directed: true },
          ],
        },
        state: [
          { label: "res so far", value: "[[1,1,2], [1,2,1]]" },
        ],
        callout: "Every leaf reached is guaranteed to be unique.",
      },
      {
        title: "Step 3: Expand [2] into [2,1,1]",
        explanation:
          "With path = [2], counts = {1: 2, 2: 0}. Only key 1 has count > 0, forcing a single straight path to [2,1,1].",
        graph: {
          label: "Subtree under [2]",
          nodes: [
            { id: "2", label: "[2]", x: 150, y: 20 },
            { id: "21", label: "[2,1]", x: 150, y: 80, highlight: true },
            { id: "211", label: "[2,1,1]", x: 150, y: 140, highlight: true },
          ],
          edges: [
            { from: "2", to: "21", directed: true },
            { from: "21", to: "211", directed: true },
          ],
        },
        state: [
          { label: "Return", value: "[[1,1,2], [1,2,1], [2,1,1]]" },
        ],
        callout: "Zero wasted duplicate leaves generated.",
      },
    ],
  },

  // #49: Group Anagrams
  49: {
    leetcodeId: 49,
    description:
      "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
    examples: [
      {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
        explanation:
          '"eat", "tea", and "ate" all contain the exact same letters {a:1, e:1, t:1}, so they belong to one group.',
      },
      {
        input: 'strs = [""]',
        output: '[[""]]',
        explanation: "A single empty string forms one group containing itself.",
      },
    ],
    constraints: [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100",
      "strs[i] consists of lowercase English letters.",
    ],
    analogy: {
      title: "Sorting Scrabble Racks Into Matching Bins",
      story:
        "Imagine dozens of Scrabble players handing you their letter tiles. Two players hold anagrams if and only if they have the exact same tally of A's through Z's. Instead of comparing every player's rack against every other player's rack, you stamp each rack with a 26-letter inventory tag and drop it straight into the bin labeled with that tag.",
      mapping: [
        { concept: "26-element count tuple", realWorld: "Inventory stamp counting A..Z tiles on a rack" },
        { concept: "defaultdict(list)", realWorld: "Labeled storage bins, one per unique tile inventory" },
        { concept: "groups.values()", realWorld: "Collecting all racks that landed in each bin" },
      ],
    },
    simpleSolution: {
      title: "Simple Sort-Each-Word Grouping",
      language: "python",
      timeComplexity: "O(n * k log k)",
      spaceComplexity: "O(n * k)",
      intuition:
        "Sort the characters of each string to produce a canonical key (e.g. 'eat' -> 'aet') and append the original string to a dictionary keyed by that sorted string.",
      code: `from collections import defaultdict

def groupAnagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in strs:
        key = "".join(sorted(word))
        groups[key].append(word)
    return list(groups.values())`,
    },
    optimalSolution: {
      title: "Optimal 26-Letter Frequency Tuple Key",
      language: "python",
      timeComplexity: "O(n * k)",
      spaceComplexity: "O(n * k)",
      intuition:
        "Avoid the O(k log k) sort per word by counting the 26 lowercase letters into a fixed-size array and converting it to a hashable tuple key in O(k) time.",
      code: `from collections import defaultdict

def groupAnagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in strs:
        count = [0] * 26
        for ch in word:
            count[ord(ch) - ord("a")] += 1
        groups[tuple(count)].append(word)
    return list(groups.values())`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Fingerprint "eat"',
        explanation:
          'Count letters in "eat" -> key (a:1, e:1, t:1). Create a new bucket for this key.',
        array: {
          label: "strs",
          cells: ["eat", "tea", "tan", "ate", "nat", "bat"],
          highlights: [0],
          pointers: [{ index: 0, label: "curr" }],
        },
        state: [
          { label: "Key", value: "a1e1t1" },
          { label: "Buckets", value: '{ a1e1t1: ["eat"] }' },
        ],
        callout: "Building the 26-count tuple takes O(k) time with no sorting.",
      },
      {
        title: 'Step 2: Fingerprint "tea" -> hits same bucket',
        explanation:
          '"tea" produces the identical fingerprint a1e1t1, so it appends directly to the existing list.',
        array: {
          label: "strs",
          cells: ["eat", "tea", "tan", "ate", "nat", "bat"],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "curr" }],
        },
        state: [
          { label: "Key", value: "a1e1t1" },
          { label: "Buckets", value: '{ a1e1t1: ["eat", "tea"] }' },
        ],
        callout: "Anagrams always collide on the exact same tuple key.",
      },
      {
        title: "Step 3: Finish scanning all 6 words",
        explanation:
          '"tan" and "nat" share a1n1t1; "ate" joins a1e1t1; "bat" forms a1b1t1. Return all bucket values.',
        array: {
          label: "strs",
          cells: ["eat", "tea", "tan", "ate", "nat", "bat"],
          highlights: [0, 1, 2, 3, 4, 5],
        },
        state: [
          { label: "a1e1t1", value: '["eat", "tea", "ate"]' },
          { label: "a1n1t1", value: '["tan", "nat"]' },
          { label: "a1b1t1", value: '["bat"]' },
        ],
        callout: "Total time is O(n * k) where k is the max string length.",
      },
    ],
  },

  // #50: Pow(x, n)
  50: {
    leetcodeId: 50,
    description:
      "Implement pow(x, n), which calculates x raised to the power n (i.e., x^n).",
    examples: [
      {
        input: "x = 2.00000, n = 10",
        output: "1024.00000",
        explanation: "2^10 = 1024.",
      },
      {
        input: "x = 2.00000, n = -2",
        output: "0.25000",
        explanation: "2^-2 = 1 / 2^2 = 1 / 4 = 0.25.",
      },
    ],
    constraints: [
      "-100.0 < x < 100.0",
      "-2^31 <= n <= 2^31 - 1",
      "n is an integer.",
      "-10^4 <= x^n <= 10^4",
    ],
    analogy: {
      title: "Doubling a Paper Fold Instead of Counting One by One",
      story:
        "If you need 16 copies of a flyer on a photocopier, copying the original 16 times takes 16 steps. Instead, copy 1 to get 2, copy 2 together to get 4, copy 4 to get 8, and copy 8 to get 16 — just 4 steps! Binary exponentiation does the exact same thing with multiplication: squaring your base doubles the exponent at every step.",
      mapping: [
        { concept: "x = x * x", realWorld: "Doubling your stack size in a single operation" },
        { concept: "n //= 2", realWorld: "Halving the remaining exponent each round" },
        { concept: "if n % 2 == 1: res *= x", realWorld: "Setting aside one copy whenever the target count is odd" },
      ],
    },
    simpleSolution: {
      title: "Simple Linear Multiplication Loop",
      language: "python",
      timeComplexity: "O(|n|)",
      spaceComplexity: "O(1)",
      intuition:
        "Handle negative exponents by inverting x and negating n, then multiply result by x exactly n times. Too slow for n = 2^31 - 1.",
      code: `def myPow(x: float, n: int) -> float:
    if n < 0:
        x = 1 / x
        n = -n
    res = 1.0
    for _ in range(n):
        res *= x
    return res`,
    },
    optimalSolution: {
      title: "Optimal Iterative Binary Exponentiation",
      language: "python",
      timeComplexity: "O(log |n|)",
      spaceComplexity: "O(1)",
      intuition:
        "Decompose n in binary. While n > 0, if the lowest bit of n is 1, multiply res by the current base; then square the base and shift n right by 1.",
      code: `def myPow(x: float, n: int) -> float:
    if n < 0:
        x = 1 / x
        n = -n

    res = 1.0
    base = x
    while n > 0:
        if n & 1:
            res *= base
        base *= base
        n >>= 1

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start with x = 2, n = 10 (binary 1010)",
        explanation:
          "n = 10 is even (last bit 0). Do not multiply res; square base (2 -> 4) and halve n (10 -> 5).",
        array: {
          label: "Binary bits of n = 10 (LSB on right)",
          cells: [1, 0, 1, 0],
          highlights: [3],
          pointers: [{ index: 3, label: "bit=0" }],
        },
        state: [
          { label: "n", value: "10 -> 5" },
          { label: "base", value: "2 -> 4" },
          { label: "res", value: "1" },
        ],
        callout: "Even bit -> skip res update, just square base.",
      },
      {
        title: "Step 2: n = 5 (odd -> multiply res)",
        explanation:
          "Last bit is 1: res = 1 * 4 = 4. Then square base (4 -> 16) and halve n (5 -> 2).",
        array: {
          label: "Binary bits of n = 10",
          cells: [1, 0, 1, 0],
          highlights: [2],
          pointers: [{ index: 2, label: "bit=1" }],
        },
        state: [
          { label: "n", value: "5 -> 2" },
          { label: "base", value: "4 -> 16" },
          { label: "res", value: "4" },
        ],
        callout: "Captured 2^2 = 4 into res.",
      },
      {
        title: "Step 3: n = 2 (even) then n = 1 (odd)",
        explanation:
          "At n = 2 (bit 0): base becomes 256, n -> 1. At n = 1 (bit 1): res = 4 * 256 = 1024, n -> 0. Done!",
        array: {
          label: "Binary bits of n = 10",
          cells: [1, 0, 1, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "bit=1" }],
        },
        state: [
          { label: "n", value: "0 (done)" },
          { label: "res", value: "4 * 256 = 1024" },
        ],
        callout: "2^10 = 2^8 * 2^2 computed in just 4 loop iterations.",
      },
    ],
  },

  // #51: N-Queens
  51: {
    leetcodeId: 51,
    description:
      "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return all distinct solutions to the n-queens puzzle, where 'Q' and '.' indicate a queen and an empty space.",
    examples: [
      {
        input: "n = 4",
        output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]',
        explanation: "There are exactly 2 distinct valid boards for 4 queens.",
      },
      {
        input: "n = 1",
        output: '[["Q"]]',
        explanation: "A single queen on a 1x1 board has no conflicts.",
      },
    ],
    constraints: ["1 <= n <= 9"],
    analogy: {
      title: "Placing Security Spotlights With Non-Crossing Beams",
      story:
        "Imagine placing one spotlight per floor of a square atrium so no two beams intersect horizontally, vertically, or diagonally. Since every floor gets exactly one spotlight, you only need to guard vertical columns and the two diagonal directions. Placing a spotlight flips three laser-alarm switches (column, main diagonal, anti-diagonal); if a lower floor has no safe spot, you pull the spotlight back and reset its switches.",
      mapping: [
        { concept: "Row-by-row recursion", realWorld: "Placing exactly one spotlight per floor" },
        { concept: "cols, r-c, r+c sets", realWorld: "Three O(1) alarm switches for column and diagonal beams" },
        { concept: "Remove from sets on backtrack", realWorld: "Turning off the alarms when removing a spotlight" },
      ],
    },
    simpleSolution: {
      title: "Simple Backtracking With Board Scanning",
      language: "python",
      timeComplexity: "O(n! * n)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Place one queen per row. Before placing at (r, c), scan upward along the column and both upper diagonals to check if another queen already threatens that square.",
      code: `def solveNQueens(n: int) -> list[list[str]]:
    board = [["."] * n for _ in range(n)]
    res = []

    def is_safe(r: int, c: int) -> bool:
        for i in range(r):
            if board[i][c] == "Q":
                return False
            if c - (r - i) >= 0 and board[i][c - (r - i)] == "Q":
                return False
            if c + (r - i) < n and board[i][c + (r - i)] == "Q":
                return False
        return True

    def backtrack(r: int) -> None:
        if r == n:
            res.append(["".join(row) for row in board])
            return
        for c in range(n):
            if is_safe(r, c):
                board[r][c] = "Q"
                backtrack(r + 1)
                board[r][c] = "."

    backtrack(0)
    return res`,
    },
    optimalSolution: {
      title: "Optimal Backtracking With O(1) Diagonal Sets",
      language: "python",
      timeComplexity: "O(n!)",
      spaceComplexity: "O(n)",
      intuition:
        "Every cell on the same main diagonal shares (r - c), and every cell on the same anti-diagonal shares (r + c). Track occupied columns and both diagonal IDs in hash sets for O(1) conflict checks.",
      code: `def solveNQueens(n: int) -> list[list[str]]:
    res = []
    cols = set()
    diag1 = set()  # r - c
    diag2 = set()  # r + c
    board = [["."] * n for _ in range(n)]

    def backtrack(r: int) -> None:
        if r == n:
            res.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            cols.add(c)
            diag1.add(r - c)
            diag2.add(r + c)
            board[r][c] = "Q"

            backtrack(r + 1)

            board[r][c] = "."
            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)

    backtrack(0)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Place Q at (0, 1) on 4x4 board",
        explanation:
          "Trying col 0 at row 0 leads to a dead end at row 2, so backtrack to row 0 and place Q at (0, 1).",
        grid: {
          label: "4x4 Board (Row 0 placed)",
          rows: [
            [".", "Q", ".", "."],
            [".", ".", ".", "."],
            [".", ".", ".", "."],
            [".", ".", ".", "."],
          ],
          active: [0, 1],
          highlights: [[0, 1]],
        },
        state: [
          { label: "cols", value: "{1}" },
          { label: "diag1 (r-c)", value: "{-1}" },
          { label: "diag2 (r+c)", value: "{1}" },
        ],
        callout: "Row 0 is locked; recurse to row 1.",
      },
      {
        title: "Step 2: Place Q at (1, 3) and (2, 0)",
        explanation:
          "In row 1, cols 0, 1, 2 are attacked; only (1, 3) is free. In row 2, only (2, 0) is free.",
        grid: {
          label: "4x4 Board (Rows 0..2 placed)",
          rows: [
            [".", "Q", ".", "."],
            [".", ".", ".", "Q"],
            ["Q", ".", ".", "."],
            [".", ".", ".", "."],
          ],
          active: [2, 0],
          highlights: [
            [0, 1],
            [1, 3],
            [2, 0],
          ],
        },
        state: [
          { label: "cols", value: "{0, 1, 3}" },
          { label: "diag1 (r-c)", value: "{-1, -2, 2}" },
          { label: "diag2 (r+c)", value: "{1, 4, 2}" },
        ],
        callout: "O(1) set checks immediately prune 3 out of 4 columns per row.",
      },
      {
        title: "Step 3: Place final Q at (3, 2) -> Solution #1!",
        explanation:
          "In row 3, col 2 has r-c = 1 and r+c = 5 — none in the sets. Record the valid board.",
        grid: {
          label: "Valid 4-Queens Solution",
          rows: [
            [".", "Q", ".", "."],
            [".", ".", ".", "Q"],
            ["Q", ".", ".", "."],
            [".", ".", "Q", "."],
          ],
          highlights: [
            [0, 1],
            [1, 3],
            [2, 0],
            [3, 2],
          ],
        },
        state: [
          { label: "Solutions found", value: "1 (continue for mirror solution)" },
        ],
        callout: "Backtracking continues to discover the symmetric second solution.",
      },
    ],
  },

  // #52: N-Queens II
  52: {
    leetcodeId: 52,
    description:
      "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. Given an integer n, return the total number of distinct solutions to the n-queens puzzle.",
    examples: [
      {
        input: "n = 4",
        output: "2",
        explanation: "There are 2 distinct solutions to the 4-queens puzzle.",
      },
      {
        input: "n = 1",
        output: "1",
        explanation: "There is 1 valid placement on a 1x1 board.",
      },
    ],
    constraints: ["1 <= n <= 9"],
    analogy: {
      title: "Counting Safe Seating Plans With Bitwise Light Switches",
      story:
        "Since we only care about how many valid configurations exist — not drawing each chessboard — we can discard the board entirely and track blocked columns and diagonals using three integer bitmasks. Shifting the diagonal masks left and right by one bit as we step down to the next row automatically projects every queen's diagonal shadow onto the new row in a single CPU instruction.",
      mapping: [
        { concept: "cols, d1, d2 bitmasks", realWorld: "Three rows of binary switches showing attacked squares" },
        { concept: "d1 << 1 and d2 >> 1", realWorld: "Diagonal shadows shifting 1 column outward on the next row" },
        { concept: "bit = avail & -avail", realWorld: "Picking the rightmost safe square in O(1)" },
      ],
    },
    simpleSolution: {
      title: "Simple Set-Based Counting Backtracking",
      language: "python",
      timeComplexity: "O(n!)",
      spaceComplexity: "O(n)",
      intuition:
        "Same as N-Queens I, except we skip building the 2D board and simply increment a counter whenever row == n.",
      code: `def totalNQueens(n: int) -> int:
    cols, diag1, diag2 = set(), set(), set()

    def backtrack(r: int) -> int:
        if r == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            cols.add(c)
            diag1.add(r - c)
            diag2.add(r + c)
            total += backtrack(r + 1)
            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)
        return total

    return backtrack(0)`,
    },
    optimalSolution: {
      title: "Optimal Bitmask Backtracking",
      language: "python",
      timeComplexity: "O(n!)",
      spaceComplexity: "O(n)",
      intuition:
        "Represent attacked columns, left diagonals, and right diagonals as n-bit integers. Compute all safe squares for the current row with a single bitwise NOT/AND, and iterate only over set bits using x & -x.",
      code: `def totalNQueens(n: int) -> int:
    full_mask = (1 << n) - 1

    def dfs(cols: int, d1: int, d2: int) -> int:
        if cols == full_mask:
            return 1
        total = 0
        avail = full_mask & ~(cols | d1 | d2)
        while avail:
            bit = avail & -avail
            avail -= bit
            total += dfs(cols | bit, (d1 | bit) << 1, (d2 | bit) >> 1)
        return total

    return dfs(0, 0, 0)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Row 0 for n = 4 (all 4 bits open)",
        explanation:
          "cols = 0000, d1 = 0000, d2 = 0000. avail = 1111. Try placing a queen at bit 0100 (column 1).",
        array: {
          label: "Row 0 avail mask (n = 4)",
          cells: ["1", "1 (Q)", "1", "1"],
          highlights: [1],
          pointers: [{ index: 1, label: "bit=0100" }],
        },
        state: [
          { label: "cols | bit", value: "0100" },
          { label: "next d1 (<< 1)", value: "1000" },
          { label: "next d2 (>> 1)", value: "0010" },
        ],
        callout: "Shifting d1 left and d2 right projects diagonal attacks to Row 1.",
      },
      {
        title: "Step 2: Row 1 safe squares via single bitwise op",
        explanation:
          "Blocked = cols | d1 | d2 = 0100 | 1000 | 0010 = 1110. avail = 1111 & ~1110 = 0001 (only col 3 is open!).",
        array: {
          label: "Row 1 avail mask",
          cells: ["X", "X", "X", "1 (Q)"],
          highlights: [3],
          pointers: [{ index: 3, label: "bit=0001" }],
        },
        state: [
          { label: "blocked", value: "1110" },
          { label: "avail", value: "0001" },
        ],
        callout: "Zero loops over blocked columns — while avail jumps straight to col 3.",
      },
      {
        title: "Step 3: Complete branch & sum counts",
        explanation:
          "Row 2 picks bit 1000, Row 3 picks bit 0010 -> cols == 1111 (full_mask) -> return 1. Repeating for all row-0 bits yields total = 2.",
        array: {
          label: "Final cols mask",
          cells: ["1", "1", "1", "1"],
          highlights: [0, 1, 2, 3],
        },
        state: [
          { label: "cols == full_mask", value: "1111 == 1111" },
          { label: "Total Solutions", value: "2" },
        ],
        callout: "Bitmask pruning makes N-Queens II dramatically faster in constant factors.",
      },
    ],
  },

  // #53: Maximum Subarray
  53: {
    leetcodeId: 53,
    description:
      "Given an integer array nums, find the contiguous subarray with the largest sum, and return its sum.",
    examples: [
      {
        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: "The subarray [4,-1,2,1] has the largest sum 6.",
      },
      {
        input: "nums = [5,4,-1,7,8]",
        output: "23",
        explanation: "The entire array [5,4,-1,7,8] yields the maximum sum 23.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
    ],
    analogy: {
      title: "Hiker Carrying a Running Score — Drop Negative Baggage",
      story:
        "Imagine walking down a trail collecting coins (positive) and paying tolls (negative). At each checkpoint, you ask one simple question: is the net balance I'm carrying from earlier helping me, or is it negative debt dragging me down? If your past streak is negative, you drop it completely and start a fresh streak at the current checkpoint, while always remembering your highest peak balance.",
      mapping: [
        { concept: "curr_sum", realWorld: "Net balance of your current uninterrupted streak" },
        { concept: "max(num, curr_sum + num)", realWorld: "Dropping negative debt vs. extending a profitable streak" },
        { concept: "best_sum", realWorld: "Highest peak balance achieved anywhere on the trail" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (All Subarrays)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Try every starting index i and accumulate the running sum for every ending index j >= i, tracking the maximum sum seen.",
      code: `def maxSubArray(nums: list[int]) -> int:
    best = nums[0]
    n = len(nums)
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += nums[j]
            best = max(best, total)
    return best`,
    },
    optimalSolution: {
      title: "Optimal Kadane's Algorithm (O(1) Space DP)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Let curr_sum be the best subarray sum ending at the current element. Either extend the previous subarray (curr_sum + x) or start fresh at x. Track the global maximum.",
      code: `def maxSubArray(nums: list[int]) -> int:
    curr_sum = best_sum = nums[0]
    for x in nums[1:]:
        curr_sum = max(x, curr_sum + x)
        best_sum = max(best_sum, curr_sum)
    return best_sum`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at index 0 (-2), then reset at 1",
        explanation:
          "curr_sum starts at -2. At index 1 (value 1), -2 + 1 = -1 < 1, so drop the negative prefix and start fresh at 1.",
        array: {
          label: "nums = [-2, 1, -3, 4, -1, 2, 1]",
          cells: [-2, 1, -3, 4, -1, 2, 1],
          window: [1, 1],
          highlights: [1],
          pointers: [{ index: 1, label: "reset" }],
        },
        state: [
          { label: "curr_sum", value: "1" },
          { label: "best_sum", value: "1" },
        ],
        callout: "Whenever curr_sum < 0, starting fresh beats extending.",
      },
      {
        title: "Step 2: Dip to -2 at index 2, then reset at 4",
        explanation:
          "At index 2 (-3), curr_sum = -2. At index 3 (4), max(4, -2 + 4) = 4. New best_sum = 4.",
        array: {
          label: "nums = [-2, 1, -3, 4, -1, 2, 1]",
          cells: [-2, 1, -3, 4, -1, 2, 1],
          window: [3, 3],
          highlights: [3],
          pointers: [{ index: 3, label: "new best" }],
        },
        state: [
          { label: "curr_sum", value: "4" },
          { label: "best_sum", value: "4" },
        ],
        callout: "Positive prefix begins at index 3.",
      },
      {
        title: "Step 3: Extend [4, -1, 2, 1] to sum 6",
        explanation:
          "4 -> 3 (keep, still positive!) -> 5 -> 6. Keeping the -1 pays off because +2 and +1 follow.",
        array: {
          label: "nums = [-2, 1, -3, 4, -1, 2, 1]",
          cells: [-2, 1, -3, 4, -1, 2, 1],
          window: [3, 6],
          highlights: [3, 4, 5, 6],
          pointers: [{ index: 6, label: "peak=6" }],
        },
        state: [
          { label: "curr_sum", value: "6" },
          { label: "best_sum", value: "6" },
        ],
        callout: "Single pass O(n) time, O(1) space.",
      },
    ],
  },

  // #55: Jump Game
  55: {
    leetcodeId: 55,
    description:
      "You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.",
    examples: [
      {
        input: "nums = [2,3,1,1,4]",
        output: "true",
        explanation:
          "Jump 1 step from index 0 to 1, then 3 steps to the last index.",
      },
      {
        input: "nums = [3,2,1,0,4]",
        output: "false",
        explanation:
          "Every path gets stuck at index 3 whose jump length is 0, making index 4 unreachable.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "0 <= nums[i] <= 10^5",
    ],
    analogy: {
      title: "Tracking Your Farthest Reachable Horizon on Stepping Stones",
      story:
        "Picture hopping across stepping stones in a river where each stone tells you how far forward you can leap. As you walk stone by stone, you only need to track the farthest stone you've ever been able to reach so far. If you ever step up to a stone beyond your farthest reach, you've hit an impassable gap; if your horizon reaches or passes the final bank, you've made it.",
      mapping: [
        { concept: "farthest", realWorld: "Farthest stepping stone reachable from any stone visited so far" },
        { concept: "if i > farthest: return False", realWorld: "Encountering a gap too wide to cross" },
        { concept: "farthest = max(farthest, i + nums[i])", realWorld: "Extending your horizon from the current stone" },
      ],
    },
    simpleSolution: {
      title: "Simple Dynamic Programming (Reachability Table)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain a boolean array can_reach where can_reach[0] = True. For each reachable index i, mark all indices up to i + nums[i] as reachable.",
      code: `def canJump(nums: list[int]) -> bool:
    n = len(nums)
    can_reach = [False] * n
    can_reach[0] = True
    for i in range(n):
        if not can_reach[i]:
            continue
        for j in range(i + 1, min(n, i + nums[i] + 1)):
            can_reach[j] = True
    return can_reach[-1]`,
    },
    optimalSolution: {
      title: "Optimal Greedy Farthest-Reach Sweep",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Maintain a single integer farthest. Scan left to right: if i exceeds farthest, index i is unreachable so return False. Otherwise update farthest = max(farthest, i + nums[i]).",
      code: `def canJump(nums: list[int]) -> bool:
    farthest = 0
    for i, step in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + step)
    return True`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start on failing example [3, 2, 1, 0, 4]",
        explanation:
          "At i = 0, nums[0] = 3 -> farthest = max(0, 0 + 3) = 3.",
        array: {
          label: "nums = [3, 2, 1, 0, 4]",
          cells: [3, 2, 1, 0, 4],
          window: [0, 3],
          highlights: [0],
          pointers: [
            { index: 0, label: "i" },
            { index: 3, label: "farthest" },
          ],
        },
        state: [
          { label: "i", value: "0" },
          { label: "farthest", value: "3" },
        ],
        callout: "From index 0 we can reach up to index 3.",
      },
      {
        title: "Step 2: Scan indices 1, 2, 3 — horizon never grows",
        explanation:
          "i=1: 1+2=3; i=2: 2+1=3; i=3: 3+0=3. Every reachable stone still stops at index 3.",
        array: {
          label: "nums = [3, 2, 1, 0, 4]",
          cells: [3, 2, 1, 0, 4],
          window: [0, 3],
          highlights: [3],
          pointers: [{ index: 3, label: "i, farthest" }],
        },
        state: [
          { label: "i", value: "3" },
          { label: "farthest", value: "3" },
        ],
        callout: "Index 3 has jump 0, failing to push farthest past 3.",
      },
      {
        title: "Step 3: i = 4 exceeds farthest (3) -> False",
        explanation:
          "At i = 4, i > farthest (4 > 3), proving index 4 is unreachable. Return False immediately.",
        array: {
          label: "nums = [3, 2, 1, 0, 4]",
          cells: [3, 2, 1, 0, 4],
          highlights: [4],
          pointers: [
            { index: 3, label: "farthest" },
            { index: 4, label: "i (blocked)" },
          ],
        },
        state: [
          { label: "Check", value: "4 > 3 (unreachable)" },
          { label: "Return", value: "False" },
        ],
        callout: "Tracking one max-reach integer avoids all backtracking or DP tables.",
      },
    ],
  },

  // #56: Merge Intervals
  56: {
    leetcodeId: 56,
    description:
      "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
    examples: [
      {
        input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        output: "[[1,6],[8,10],[15,18]]",
        explanation:
          "Since [1,3] and [2,6] overlap, they merge into [1,6].",
      },
      {
        input: "intervals = [[1,4],[4,5]]",
        output: "[[1,5]]",
        explanation:
          "Intervals touching at endpoint 4 are considered overlapping and merge into [1,5].",
      },
    ],
    constraints: [
      "1 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= start_i <= end_i <= 10^4",
    ],
    analogy: {
      title: "Consolidating Overlapping Calendar Blocks",
      story:
        "Imagine sorting all your day's meetings by start time on a whiteboard. Walk down the schedule one meeting at a time: if the next meeting starts before (or right when) your current busy block ends, simply stretch the end of your current block to cover whichever finishes later. If it starts after a gap, close the current block and open a new one.",
      mapping: [
        { concept: "intervals.sort(key=start)", realWorld: "Ordering meetings chronologically by start time" },
        { concept: "start <= merged[-1][1]", realWorld: "Next meeting overlaps the current busy block" },
        { concept: "merged[-1][1] = max(..., end)", realWorld: "Stretching the busy block to the later end time" },
      ],
    },
    simpleSolution: {
      title: "Simple Repeated Pairwise Merging",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Without sorting, repeatedly scan pairs of intervals and merge any two that overlap until a full pass finds no more merges.",
      code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    res = [iv[:] for iv in intervals]
    changed = True
    while changed:
        changed = False
        out = []
        used = [False] * len(res)
        for i in range(len(res)):
            if used[i]:
                continue
            s, e = res[i]
            for j in range(i + 1, len(res)):
                if not used[j] and not (res[j][1] < s or res[j][0] > e):
                    s = min(s, res[j][0])
                    e = max(e, res[j][1])
                    used[j] = True
                    changed = True
            out.append([s, e])
        res = out
    return res`,
    },
    optimalSolution: {
      title: "Optimal Sort by Start + Single Linear Sweep",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort intervals by start time. Maintain a result list merged; for each interval [s, e], if merged is empty or merged[-1][1] < s, append it, else extend merged[-1][1] = max(merged[-1][1], e).",
      code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda iv: iv[0])
    merged = []

    for start, end in intervals:
        if not merged or merged[-1][1] < start:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)

    return merged`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort intervals and seed merged",
        explanation:
          "Sorted input: [1,3], [2,6], [8,10], [15,18]. Add the first interval [1,3] to merged.",
        array: {
          label: "Sorted intervals",
          cells: ["[1,3]", "[2,6]", "[8,10]", "[15,18]"],
          highlights: [0],
          pointers: [{ index: 0, label: "curr" }],
        },
        state: [
          { label: "merged", value: "[[1,3]]" },
        ],
        callout: "Sorting guarantees any overlapping interval appears immediately next.",
      },
      {
        title: "Step 2: Overlap with [2,6] -> merge into [1,6]",
        explanation:
          "Start 2 <= last end 3 -> overlap! Extend last end to max(3, 6) = 6.",
        array: {
          label: "Sorted intervals",
          cells: ["[1,3]", "[2,6]", "[8,10]", "[15,18]"],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "merge" }],
        },
        state: [
          { label: "Check", value: "2 <= 3 (overlap)" },
          { label: "merged", value: "[[1,6]]" },
        ],
        callout: "Always take max(last_end, end) in case one interval is nested inside another.",
      },
      {
        title: "Step 3: Disjoint [8,10] and [15,18] -> append",
        explanation:
          "8 > 6 so append [8,10]; 15 > 10 so append [15,18]. Done!",
        array: {
          label: "Final merged output",
          cells: ["[1,6]", "[8,10]", "[15,18]"],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "Return", value: "[[1,6], [8,10], [15,18]]" },
        ],
        callout: "After O(n log n) sort, merging takes a single O(n) pass.",
      },
    ],
  },

  // #57: Insert Interval
  57: {
    leetcodeId: 57,
    description:
      "You are given an array of non-overlapping intervals sorted in ascending order by start_i, and a newInterval = [start, end]. Insert newInterval into intervals such that intervals is still sorted and non-overlapping (merge overlapping intervals if necessary). Return the resulting intervals.",
    examples: [
      {
        input: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
        output: "[[1,5],[6,9]]",
        explanation: "[2,5] overlaps with [1,3] and merges into [1,5].",
      },
      {
        input: "intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]",
        output: "[[1,2],[3,10],[12,16]]",
        explanation:
          "[4,8] overlaps with [3,5], [6,7], and [8,10], merging all three into [3,10].",
      },
    ],
    constraints: [
      "0 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= start_i <= end_i <= 10^5",
      "intervals is sorted by start_i in ascending order.",
    ],
    analogy: {
      title: "Splicing a New Meeting Into an Already-Sorted Calendar",
      story:
        "Because your calendar is already tidy and sorted, inserting a new meeting splits the day into three clean zones: meetings that finish completely before the new one starts (copy untouched), meetings that collide with the new one (absorb them by stretching the new meeting's start and end), and meetings that start completely after the merged block ends (copy untouched).",
      mapping: [
        { concept: "iv[1] < newStart", realWorld: "Meetings strictly before the new block" },
        { concept: "iv[0] <= newEnd", realWorld: "Colliding meetings absorbed into the growing block" },
        { concept: "Remaining intervals", realWorld: "Meetings strictly after the merged block" },
      ],
    },
    simpleSolution: {
      title: "Simple Append + Sort + Merge Intervals",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Append newInterval to intervals, sort by start time, and reuse the standard Merge Intervals algorithm.",
      code: `def insert(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
    intervals.append(newInterval)
    intervals.sort(key=lambda iv: iv[0])
    merged = []
    for s, e in intervals:
        if not merged or merged[-1][1] < s:
            merged.append([s, e])
        else:
            merged[-1][1] = max(merged[-1][1], e)
    return merged`,
    },
    optimalSolution: {
      title: "Optimal Three-Phase Linear Scan",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Exploit the fact that intervals is already sorted. Phase 1: copy all intervals ending before newInterval starts. Phase 2: merge all overlapping intervals into newInterval. Phase 3: append newInterval and all remaining intervals.",
      code: `def insert(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
    res = []
    i, n = 0, len(intervals)
    ns, ne = newInterval

    # Phase 1: strictly before newInterval
    while i < n and intervals[i][1] < ns:
        res.append(intervals[i])
        i += 1

    # Phase 2: overlapping with newInterval
    while i < n and intervals[i][0] <= ne:
        ns = min(ns, intervals[i][0])
        ne = max(ne, intervals[i][1])
        i += 1
    res.append([ns, ne])

    # Phase 3: strictly after newInterval
    while i < n:
        res.append(intervals[i])
        i += 1

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Phase 1 — Copy intervals before [4,8]",
        explanation:
          "[1,2] ends at 2 < 4, so copy [1,2] directly to res. Next is [3,5] which overlaps.",
        array: {
          label: "intervals (new = [4,8])",
          cells: ["[1,2]", "[3,5]", "[6,7]", "[8,10]", "[12,16]"],
          highlights: [0],
          pointers: [{ index: 0, label: "before" }],
        },
        state: [
          { label: "res", value: "[[1,2]]" },
          { label: "new", value: "[4,8]" },
        ],
        callout: "No sorting needed because input is already sorted.",
      },
      {
        title: "Step 2: Phase 2 — Absorb overlapping [3,5], [6,7], [8,10]",
        explanation:
          "Each has start <= current ne. new expands: [4,8] -> [3,8] -> [3,8] -> [3,10]. Append [3,10] to res.",
        array: {
          label: "intervals (merging window)",
          cells: ["[1,2]", "[3,5]", "[6,7]", "[8,10]", "[12,16]"],
          window: [1, 3],
          highlights: [1, 2, 3],
          pointers: [
            { index: 1, label: "start" },
            { index: 3, label: "end" },
          ],
        },
        state: [
          { label: "Merged new", value: "[3,10]" },
          { label: "res", value: "[[1,2], [3,10]]" },
        ],
        callout: "All colliding blocks collapse into a single interval [3,10].",
      },
      {
        title: "Step 3: Phase 3 — Copy remaining [12,16]",
        explanation:
          "12 > 10, so copy [12,16] untouched. Return [[1,2], [3,10], [12,16]].",
        array: {
          label: "Final result",
          cells: ["[1,2]", "[3,10]", "[12,16]"],
          highlights: [2],
        },
        state: [
          { label: "Return", value: "[[1,2], [3,10], [12,16]]" },
        ],
        callout: "Pure O(n) single pass.",
      },
    ],
  },

  // #62: Unique Paths
  62: {
    leetcodeId: 62,
    description:
      "There is a robot on an m x n grid initially located at the top-left corner (0, 0). The robot tries to move to the bottom-right corner (m - 1, n - 1) and can only move either down or right at any point in time. Return the number of possible unique paths.",
    examples: [
      {
        input: "m = 3, n = 7",
        output: "28",
        explanation: "There are 28 distinct down/right paths from (0,0) to (2,6).",
      },
      {
        input: "m = 3, n = 2",
        output: "3",
        explanation: "The 3 paths are: Right-Down-Down, Down-Down-Right, and Down-Right-Down.",
      },
    ],
    constraints: ["1 <= m, n <= 100"],
    analogy: {
      title: "Counting Street Routes on a One-Way City Grid",
      story:
        "Picture a city grid where every street is one-way East (right) or South (down). To arrive at any intersection, you could only have come from the block directly above or the block directly to the left. So the number of routes to an intersection is simply the sum of routes to its north and west neighbors.",
      mapping: [
        { concept: "dp[r][c] = dp[r-1][c] + dp[r][c-1]", realWorld: "Routes from North + routes from West" },
        { concept: "Top row & left col = 1", realWorld: "Only 1 straight-line route along the outer borders" },
        { concept: "1D rolling row dp[c] += dp[c-1]", realWorld: "Updating one avenue at a time using the previous row's counts" },
      ],
    },
    simpleSolution: {
      title: "Simple 2D Grid DP",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Allocate an m x n table initialized to 1s. Fill row by row using dp[r][c] = dp[r - 1][c] + dp[r][c - 1].",
      code: `def uniquePaths(m: int, n: int) -> int:
    dp = [[1] * n for _ in range(m)]
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
    return dp[-1][-1]`,
    },
    optimalSolution: {
      title: "Optimal 1D Rolling-Row DP",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(n)",
      intuition:
        "Each cell only depends on the cell above it (current dp[c]) and the cell to its left (updated dp[c - 1]). Reuse a single row of length n in place.",
      code: `def uniquePaths(m: int, n: int) -> int:
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[-1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize Row 0 to all 1s (m = 3, n = 3)",
        explanation:
          "There is only 1 way to reach every cell in the top row (keep moving right).",
        grid: {
          label: "DP Grid (3x3)",
          rows: [
            [1, 1, 1],
            [1, ".", "."],
            [1, ".", "."],
          ],
          highlights: [
            [0, 0],
            [0, 1],
            [0, 2],
          ],
        },
        state: [
          { label: "1D dp row", value: "[1, 1, 1]" },
        ],
        callout: "Border cells always have exactly 1 path.",
      },
      {
        title: "Step 2: Compute Row 1",
        explanation:
          "dp[1][1] = 1 + 1 = 2; dp[1][2] = 1 + 2 = 3.",
        grid: {
          label: "DP Grid after Row 1",
          rows: [
            [1, 1, 1],
            [1, 2, 3],
            [1, ".", "."],
          ],
          active: [1, 2],
          highlights: [
            [1, 1],
            [1, 2],
          ],
        },
        state: [
          { label: "1D dp row", value: "[1, 2, 3]" },
        ],
        callout: "In 1D DP, dp[c] already holds the value from directly above.",
      },
      {
        title: "Step 3: Compute Row 2 -> Answer 6",
        explanation:
          "dp[2][1] = 2 + 1 = 3; dp[2][2] = 3 + 3 = 6. Return dp[-1] = 6.",
        grid: {
          label: "Completed 3x3 DP Grid",
          rows: [
            [1, 1, 1],
            [1, 2, 3],
            [1, 3, 6],
          ],
          active: [2, 2],
          highlights: [[2, 2]],
        },
        state: [
          { label: "1D dp row", value: "[1, 3, 6]" },
          { label: "Return", value: "6" },
        ],
        callout: "Uses only O(n) space instead of O(m * n).",
      },
    ],
  },

  // #63: Unique Paths II
  63: {
    leetcodeId: 63,
    description:
      "You are given an m x n integer array obstacleGrid where 1 marks an obstacle and 0 marks an open space. A robot starts at the top-left corner and can only move down or right. Return the number of unique paths to the bottom-right corner without stepping on any obstacle.",
    examples: [
      {
        input: "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]",
        output: "2",
        explanation:
          "With an obstacle in the center, the robot must go either Right-Right-Down-Down or Down-Down-Right-Right.",
      },
      {
        input: "obstacleGrid = [[0,1],[0,0]]",
        output: "1",
        explanation: "Only Down-Right avoids the obstacle at (0,1).",
      },
    ],
    constraints: [
      "m == obstacleGrid.length, n == obstacleGrid[i].length",
      "1 <= m, n <= 100",
      "obstacleGrid[i][j] is 0 or 1.",
    ],
    analogy: {
      title: "City Grid With Road Closures",
      story:
        "It's the same one-way city grid as Unique Paths, except certain intersections are blocked by construction cones. Any closed intersection contributes zero routes to its eastern and southern neighbors. Even on the top or left border, a single roadblock cuts off every intersection downstream along that border.",
      mapping: [
        { concept: "obstacleGrid[r][c] == 1 -> dp[c] = 0", realWorld: "Road closure blocks all traffic through that intersection" },
        { concept: "dp[c] += dp[c-1]", realWorld: "Open intersection sums surviving routes from North and West" },
        { concept: "dp[0] = 0 if blocked", realWorld: "A roadblock on the left border stops further straight-down routes" },
      ],
    },
    simpleSolution: {
      title: "Simple 2D Grid DP With Obstacles",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Build an m x n DP table initialized to 0. Set dp[0][0] = 1 if unobstructed, then fill each open cell as the sum of its top and left neighbors.",
      code: `def uniquePathsWithObstacles(obstacleGrid: list[list[int]]) -> int:
    m, n = len(obstacleGrid), len(obstacleGrid[0])
    dp = [[0] * n for _ in range(m)]
    if obstacleGrid[0][0] == 1:
        return 0
    dp[0][0] = 1

    for r in range(m):
        for c in range(n):
            if obstacleGrid[r][c] == 1:
                dp[r][c] = 0
                continue
            if r > 0:
                dp[r][c] += dp[r - 1][c]
            if c > 0:
                dp[r][c] += dp[r][c - 1]
    return dp[-1][-1]`,
    },
    optimalSolution: {
      title: "Optimal 1D Rolling-Row DP",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(n)",
      intuition:
        "Use a single array dp of size n with dp[0] = 1. For each cell (r, c), if it is an obstacle set dp[c] = 0; otherwise if c > 0 add dp[c - 1].",
      code: `def uniquePathsWithObstacles(obstacleGrid: list[list[int]]) -> int:
    n = len(obstacleGrid[0])
    dp = [0] * n
    dp[0] = 1

    for row in obstacleGrid:
        for c in range(n):
            if row[c] == 1:
                dp[c] = 0
            elif c > 0:
                dp[c] += dp[c - 1]

    return dp[-1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Process Row 0 (no obstacles)",
        explanation:
          "Start dp = [1, 0, 0]. Across Row 0 [0, 0, 0], dp propagates to [1, 1, 1].",
        grid: {
          label: "DP after Row 0 (X = obstacle)",
          rows: [
            [1, 1, 1],
            [".", "X", "."],
            [".", ".", "."],
          ],
          highlights: [
            [0, 0],
            [0, 1],
            [0, 2],
          ],
        },
        state: [
          { label: "1D dp", value: "[1, 1, 1]" },
        ],
        callout: "Top row has 1 path to every open cell before any obstacle.",
      },
      {
        title: "Step 2: Process Row 1 with obstacle at (1,1)",
        explanation:
          "c=0: stays 1. c=1: obstacle -> dp[1] = 0! c=2: dp[2] += dp[1] -> 1 + 0 = 1.",
        grid: {
          label: "DP after Row 1",
          rows: [
            [1, 1, 1],
            [1, "X(0)", 1],
            [".", ".", "."],
          ],
          active: [1, 1],
          highlights: [[1, 1]],
        },
        state: [
          { label: "1D dp", value: "[1, 0, 1]" },
        ],
        callout: "Zeroing dp[1] blocks traffic both right and down from (1,1).",
      },
      {
        title: "Step 3: Process Row 2 -> Answer 2",
        explanation:
          "c=0: 1; c=1: 0 + 1 = 1; c=2: 1 + 1 = 2. Return dp[-1] = 2.",
        grid: {
          label: "Final DP Grid",
          rows: [
            [1, 1, 1],
            [1, "X(0)", 1],
            [1, 1, 2],
          ],
          active: [2, 2],
          highlights: [[2, 2]],
        },
        state: [
          { label: "1D dp", value: "[1, 1, 2]" },
          { label: "Return", value: "2" },
        ],
        callout: "Clean O(m * n) time and O(n) space.",
      },
    ],
  },

  // #64: Minimum Path Sum
  64: {
    leetcodeId: 64,
    description:
      "Given an m x n grid filled with non-negative numbers, find a path from top left to bottom right which minimizes the sum of all numbers along its path. You can only move either down or right at any point in time.",
    examples: [
      {
        input: "grid = [[1,3,1],[1,5,1],[4,2,1]]",
        output: "7",
        explanation: "The path 1 -> 3 -> 1 -> 1 -> 1 minimizes the sum to 7.",
      },
      {
        input: "grid = [[1,2,3],[4,5,6]]",
        output: "12",
        explanation: "The path 1 -> 2 -> 3 -> 6 gives the minimum sum 12.",
      },
    ],
    constraints: [
      "m == grid.length, n == grid[i].length",
      "1 <= m, n <= 200",
      "0 <= grid[i][j] <= 200",
    ],
    analogy: {
      title: "Cheapest Toll Road Across a One-Way Grid",
      story:
        "Every square on a map charges a toll to enter, and you can only drive East or South. To find the cheapest total fare to any intersection, simply take the cheaper of the total fare from the square above or the square to the left, and add the current square's toll.",
      mapping: [
        { concept: "grid[r][c]", realWorld: "Toll fee charged upon entering intersection (r, c)" },
        { concept: "min(dp[c], dp[c-1])", realWorld: "Choosing the cheaper approach: from North or from West" },
        { concept: "dp[-1]", realWorld: "Minimum total toll to reach the bottom-right exit" },
      ],
    },
    simpleSolution: {
      title: "Simple 2D Grid DP",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Create an m x n DP table where dp[r][c] is the minimum sum to reach (r, c). Fill the top row and left column cumulatively, then take grid[r][c] + min(top, left).",
      code: `def minPathSum(grid: list[list[int]]) -> int:
    m, n = len(grid), len(grid[0])
    dp = [[0] * n for _ in range(m)]
    dp[0][0] = grid[0][0]

    for c in range(1, n):
        dp[0][c] = dp[0][c - 1] + grid[0][c]
    for r in range(1, m):
        dp[r][0] = dp[r - 1][0] + grid[r][0]

    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])

    return dp[-1][-1]`,
    },
    optimalSolution: {
      title: "Optimal 1D Rolling-Row DP",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(n)",
      intuition:
        "Keep a 1D array dp of size n initialized to infinity except dp[0] = 0. Row by row, update dp[0] += row[0], and for c >= 1 set dp[c] = row[c] + min(dp[c], dp[c - 1]).",
      code: `def minPathSum(grid: list[list[int]]) -> int:
    n = len(grid[0])
    dp = [float("inf")] * n
    dp[0] = 0

    for row in grid:
        dp[0] += row[0]
        for c in range(1, n):
            dp[c] = row[c] + min(dp[c], dp[c - 1])

    return dp[-1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Row 0 cumulative sums",
        explanation:
          "Input row 0 = [1, 3, 1]. Moving right yields dp = [1, 4, 5].",
        grid: {
          label: "Min Cost Grid (Row 0)",
          rows: [
            [1, 4, 5],
            [".", ".", "."],
            [".", ".", "."],
          ],
          highlights: [
            [0, 0],
            [0, 1],
            [0, 2],
          ],
        },
        state: [
          { label: "1D dp", value: "[1, 4, 5]" },
        ],
        callout: "Top row can only be reached by moving right.",
      },
      {
        title: "Step 2: Row 1 = [1, 5, 1]",
        explanation:
          "c=0: 1+1=2; c=1: 5+min(4,2)=7; c=2: 1+min(5,7)=6.",
        grid: {
          label: "Min Cost Grid (Row 1)",
          rows: [
            [1, 4, 5],
            [2, 7, 6],
            [".", ".", "."],
          ],
          active: [1, 2],
          highlights: [
            [1, 0],
            [1, 1],
            [1, 2],
          ],
        },
        state: [
          { label: "1D dp", value: "[2, 7, 6]" },
        ],
        callout: "At (1,2), coming from above (5) beats coming from left (7).",
      },
      {
        title: "Step 3: Row 2 = [4, 2, 1] -> Answer 7",
        explanation:
          "c=0: 2+4=6; c=1: 2+min(7,6)=8; c=2: 1+min(6,8)=7. Return 7.",
        grid: {
          label: "Completed Min Cost Grid",
          rows: [
            [1, 4, 5],
            [2, 7, 6],
            [6, 8, 7],
          ],
          active: [2, 2],
          highlights: [
            [0, 0],
            [0, 1],
            [0, 2],
            [1, 2],
            [2, 2],
          ],
        },
        state: [
          { label: "1D dp", value: "[6, 8, 7]" },
          { label: "Return", value: "7" },
        ],
        callout: "Highlighted path 1->3->1->1->1 achieves minimum sum 7.",
      },
    ],
  },

  // #70: Climbing Stairs
  70: {
    leetcodeId: 70,
    description:
      "You are climbing a staircase that takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    examples: [
      {
        input: "n = 2",
        output: "2",
        explanation: "Two ways: (1 + 1) or (2).",
      },
      {
        input: "n = 3",
        output: "3",
        explanation: "Three ways: (1 + 1 + 1), (1 + 2), or (2 + 1).",
      },
    ],
    constraints: ["1 <= n <= 45"],
    analogy: {
      title: "Arriving at Any Stair From Only the Two Steps Below",
      story:
        "Standing on step k, look backward at how you could have just arrived: either you took a 1-step hop from step k-1, or a 2-step leap from step k-2. Those two groups never overlap, so the total ways to reach step k is simply the sum of the ways to reach the two steps directly beneath you — the classic Fibonacci pattern.",
      mapping: [
        { concept: "prev1 (ways[k-1])", realWorld: "Ways to reach the step 1 below you" },
        { concept: "prev2 (ways[k-2])", realWorld: "Ways to reach the step 2 below you" },
        { concept: "curr = prev1 + prev2", realWorld: "Total distinct paths landing on step k" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive Memoization (Top-Down)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Recursively compute ways(n) = ways(n - 1) + ways(n - 2) with base cases ways(1) = 1 and ways(2) = 2, caching results to avoid O(2^n) recomputation.",
      code: `from functools import lru_cache

def climbStairs(n: int) -> int:
    @lru_cache(maxsize=None)
    def dfs(step: int) -> int:
        if step <= 2:
            return step
        return dfs(step - 1) + dfs(step - 2)

    return dfs(n)`,
    },
    optimalSolution: {
      title: "Optimal Bottom-Up DP (Two Variables)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Since each step only needs the previous two values, roll two variables prev2 and prev1 forward from step 3 to n in O(1) space.",
      code: `def climbStairs(n: int) -> int:
    if n <= 2:
        return n
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev2 + prev1
    return prev1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Base cases for n = 5",
        explanation:
          "Step 1 has 1 way; step 2 has 2 ways. Initialize prev2 = 1, prev1 = 2.",
        array: {
          label: "Ways to reach step 1..5",
          cells: [1, 2, "?", "?", "?"],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "prev2" },
            { index: 1, label: "prev1" },
          ],
        },
        state: [
          { label: "prev2 / prev1", value: "1 / 2" },
        ],
        callout: "Only the last two numbers are needed at any time.",
      },
      {
        title: "Step 2: Compute step 3 and step 4",
        explanation:
          "Step 3 = 1 + 2 = 3. Shift window right. Step 4 = 2 + 3 = 5.",
        array: {
          label: "Ways to reach step 1..5",
          cells: [1, 2, 3, 5, "?"],
          highlights: [2, 3],
          pointers: [
            { index: 2, label: "prev2" },
            { index: 3, label: "prev1" },
          ],
        },
        state: [
          { label: "step 3", value: "3" },
          { label: "step 4", value: "5" },
        ],
        callout: "Each iteration shifts the two-variable window forward by 1.",
      },
      {
        title: "Step 3: Compute step 5 -> Answer 8",
        explanation:
          "Step 5 = prev2 (3) + prev1 (5) = 8. Loop ends and returns 8.",
        array: {
          label: "Ways to reach step 1..5",
          cells: [1, 2, 3, 5, 8],
          highlights: [4],
          pointers: [{ index: 4, label: "ans=8" }],
        },
        state: [
          { label: "Return", value: "8" },
        ],
        callout: "O(n) time and O(1) space — no recursion stack or array.",
      },
    ],
  },

  // #72: Edit Distance
  72: {
    leetcodeId: 72,
    description:
      "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You have three operations permitted on a word: insert a character, delete a character, or replace a character.",
    examples: [
      {
        input: 'word1 = "horse", word2 = "ros"',
        output: "3",
        explanation:
          "horse -> rorse (replace h with r) -> rose (delete r) -> ros (delete e).",
      },
      {
        input: 'word1 = "intention", word2 = "execution"',
        output: "5",
        explanation:
          "5 edits (deletions, replacements, and one insertion) convert intention into execution.",
      },
    ],
    constraints: [
      "0 <= word1.length, word2.length <= 500",
      "word1 and word2 consist of lowercase English letters.",
    ],
    analogy: {
      title: "Proofreading Two Drafts With a Cost Ledger",
      story:
        "Imagine aligning two typos-ridden words prefix by prefix in a ledger. If the last letters of the two prefixes already match, copy the diagonal cost for free. If they differ, you have three cheap fixes: delete the last letter of word1 (look up), insert the needed letter (look left), or replace the letter (look diagonally) — and pay 1 plus the cheapest of those three.",
      mapping: [
        { concept: "dp[i-1][j-1] (match / replace)", realWorld: "Characters match for free, or 1 edit to swap them" },
        { concept: "dp[i-1][j] + 1 (delete)", realWorld: "Deleting word1[i-1] to align with word2[:j]" },
        { concept: "dp[i][j-1] + 1 (insert)", realWorld: "Inserting word2[j-1] into word1[:i]" },
      ],
    },
    simpleSolution: {
      title: "Simple Top-Down Memoized Recursion",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Compare suffixes word1[i:] and word2[j:]. If characters match, advance both; otherwise take 1 + min(insert, delete, replace) and memoize on (i, j).",
      code: `from functools import lru_cache

def minDistance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)

    @lru_cache(maxsize=None)
    def dfs(i: int, j: int) -> int:
        if i == m:
            return n - j
        if j == n:
            return m - i
        if word1[i] == word2[j]:
            return dfs(i + 1, j + 1)
        return 1 + min(
            dfs(i, j + 1),      # insert
            dfs(i + 1, j),      # delete
            dfs(i + 1, j + 1),  # replace
        )

    return dfs(0, 0)`,
    },
    optimalSolution: {
      title: "Optimal Bottom-Up 1D Rolling-Row DP",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(min(m, n))",
      intuition:
        "Each cell dp[i][j] only reads from the current row and the previous row. Store one row of length n + 1 and keep a scalar prev_diag for dp[i-1][j-1].",
      code: `def minDistance(word1: str, word2: str) -> int:
    if len(word1) < len(word2):
        word1, word2 = word2, word1
    n = len(word2)
    dp = list(range(n + 1))

    for i, c1 in enumerate(word1, 1):
        prev_diag = dp[0]
        dp[0] = i
        for j, c2 in enumerate(word2, 1):
            temp = dp[j]
            if c1 == c2:
                dp[j] = prev_diag
            else:
                dp[j] = 1 + min(dp[j], dp[j - 1], prev_diag)
            prev_diag = temp

    return dp[n]`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Base borders for "cat" -> "cut"',
        explanation:
          'Row 0 = [0,1,2,3] (inserts from ""); Col 0 = [0,1,2,3] (deletes to "").',
        grid: {
          label: 'DP Table: "cat" (rows) vs "cut" (cols)',
          rows: [
            ["", '""', "c", "u", "t"],
            ['""', 0, 1, 2, 3],
            ["c", 1, ".", ".", "."],
            ["a", 2, ".", ".", "."],
            ["t", 3, ".", ".", "."],
          ],
          highlights: [
            [1, 1],
            [1, 2],
            [1, 3],
            [1, 4],
          ],
        },
        state: [
          { label: "Base cost", value: "Transforming empty string takes length edits" },
        ],
        callout: "Borders represent pure insertions (top) and pure deletions (left).",
      },
      {
        title: 'Step 2: Fill "c" (match) and "a" vs "u" (replace)',
        explanation:
          'c == c copies diagonal 0. At ("a","u"), mismatch -> 1 + min(top=1, left=1, diag=0) = 1 (replace a->u).',
        grid: {
          label: "DP Table after rows c and a",
          rows: [
            ["", '""', "c", "u", "t"],
            ['""', 0, 1, 2, 3],
            ["c", 1, 0, 1, 2],
            ["a", 2, 1, 1, 2],
            ["t", 3, ".", ".", "."],
          ],
          active: [3, 3],
          highlights: [
            [2, 2],
            [3, 3],
          ],
        },
        state: [
          { label: 'dp["c"]["c"]', value: "0 (free match)" },
          { label: 'dp["ca"]["cu"]', value: "1 (replace a->u)" },
        ],
        callout: "Free diagonal copy when characters match.",
      },
      {
        title: 'Step 3: Final row "t" -> Answer 1',
        explanation:
          'At ("t","t"), t == t copies diagonal dp["ca"]["cu"] = 1. Minimum edit distance = 1.',
        grid: {
          label: "Completed DP Table",
          rows: [
            ["", '""', "c", "u", "t"],
            ['""', 0, 1, 2, 3],
            ["c", 1, 0, 1, 2],
            ["a", 2, 1, 1, 2],
            ["t", 3, 2, 2, 1],
          ],
          active: [4, 4],
          highlights: [[4, 4]],
        },
        state: [
          { label: "Return", value: "1" },
        ],
        callout: "Rolling 1D row reduces space from O(m * n) to O(min(m, n)).",
      },
    ],
  },

  // #76: Minimum Window Substring
  76: {
    leetcodeId: 76,
    description:
      "Given two strings s and t of lengths m and n, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string \"\".",
    examples: [
      {
        input: 's = "ADOBECODEBANC", t = "ABC"',
        output: '"BANC"',
        explanation:
          'The minimum window substring "BANC" includes A, B, and C from string t.',
      },
      {
        input: 's = "a", t = "aa"',
        output: '""',
        explanation:
          "Both 'a's from t must be included, which is impossible in a string of length 1.",
      },
    ],
    constraints: [
      "m == s.length, n == t.length",
      "1 <= m, n <= 10^5",
      "s and t consist of uppercase and lowercase English letters.",
    ],
    analogy: {
      title: "Tightening a Grocery Basket Around a Shopping List",
      story:
        "Walk down a supermarket aisle pushing a stretchy shopping cart (sliding window) with a checklist of required items (t). First expand the front of the cart until every item on your checklist is satisfied. The moment the checklist is complete, shrink the back of the cart as far as possible to drop unnecessary extras while staying valid, recording the shortest cart span you ever achieve.",
      mapping: [
        { concept: "need Counter", realWorld: "Checklist of required items and quantities" },
        { concept: "formed == required", realWorld: "Every item on the checklist is now in the cart" },
        { concept: "Shrink left pointer", realWorld: "Dropping extra items from the back to tighten the span" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (Check All Substrings)",
      language: "python",
      timeComplexity: "O(m^2 * alphabet)",
      spaceComplexity: "O(alphabet)",
      intuition:
        "For every starting index i, expand j right while counting characters until the window covers all counts in t, tracking the shortest valid substring.",
      code: `from collections import Counter

def minWindow(s: str, t: str) -> str:
    need = Counter(t)
    best = ""
    for i in range(len(s)):
        have = Counter()
        for j in range(i, len(s)):
            have[s[j]] += 1
            if all(have[c] >= need[c] for c in need):
                if not best or j - i + 1 < len(best):
                    best = s[i:j + 1]
                break
    return best`,
    },
    optimalSolution: {
      title: "Optimal Sliding Window With Formed-Count Tracker",
      language: "python",
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(alphabet)",
      intuition:
        "Track how many distinct required characters have met their target frequency (formed == required). Expand right to reach validity, then shrink left as much as possible while updating the shortest window.",
      code: `from collections import Counter

def minWindow(s: str, t: str) -> str:
    if not s or not t:
        return ""
    need = Counter(t)
    required = len(need)
    window = {}
    formed = 0
    left = 0
    best = (float("inf"), 0, 0)

    for right, ch in enumerate(s):
        window[ch] = window.get(ch, 0) + 1
        if ch in need and window[ch] == need[ch]:
            formed += 1

        while formed == required:
            if right - left + 1 < best[0]:
                best = (right - left + 1, left, right)
            out = s[left]
            window[out] -= 1
            if out in need and window[out] < need[out]:
                formed -= 1
            left += 1

    return "" if best[0] == float("inf") else s[best[1]:best[2] + 1]`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Expand R until first valid window ("ADOBEC")',
        explanation:
          't = "ABC" (required = 3). Expanding R to index 5 collects A, B, and C -> formed = 3. Best = "ADOBEC" (len 6).',
        array: {
          label: 's = "ADOBECODEBANC"',
          cells: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
          window: [0, 5],
          highlights: [0, 3, 5],
          pointers: [
            { index: 0, label: "L" },
            { index: 5, label: "R" },
          ],
        },
        state: [
          { label: "formed / req", value: "3 / 3" },
          { label: "best", value: '"ADOBEC" (6)' },
        ],
        callout: "Window is valid -> immediately try shrinking L.",
      },
      {
        title: 'Step 2: Shrink L past "A" -> window invalid, resume R',
        explanation:
          'Removing s[0] ("A") drops formed to 2. Now expand R until another "A" enters at index 10.',
        array: {
          label: 's = "ADOBECODEBANC"',
          cells: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
          window: [1, 10],
          highlights: [10],
          pointers: [
            { index: 1, label: "L" },
            { index: 10, label: "R" },
          ],
        },
        state: [
          { label: "formed / req", value: "3 / 3" },
          { label: "Next action", value: "Shrink L tightly" },
        ],
        callout: "Shrinking L will trim unneeded prefix characters until C at index 5.",
      },
      {
        title: 'Step 3: Final shrink yields "BANC" (len 4)',
        explanation:
          'When R reaches the final "C" (index 12), L shrinks all the way to index 9 ("B"), producing "BANC" (len 4).',
        array: {
          label: 's = "ADOBECODEBANC"',
          cells: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
          window: [9, 12],
          highlights: [9, 10, 12],
          pointers: [
            { index: 9, label: "L" },
            { index: 12, label: "R" },
          ],
        },
        state: [
          { label: "best", value: '"BANC" (len 4)' },
          { label: "Return", value: '"BANC"' },
        ],
        callout: "Both L and R only move forward -> O(m + n) total time.",
      },
    ],
  },

  // #77: Combinations
  77: {
    leetcodeId: 77,
    description:
      "Given two integers n and k, return all possible combinations of k numbers chosen from the range [1, n]. You may return the answer in any order.",
    examples: [
      {
        input: "n = 4, k = 2",
        output: "[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]",
        explanation: "There are C(4, 2) = 6 unique pairs chosen from {1, 2, 3, 4}.",
      },
      {
        input: "n = 1, k = 1",
        output: "[[1]]",
        explanation: "Only one combination of size 1 exists.",
      },
    ],
    constraints: [
      "1 <= n <= 20",
      "1 <= k <= n",
    ],
    analogy: {
      title: "Picking a Committee in Ascending Jersey-Number Order",
      story:
        "To form every unique k-person committee from players numbered 1 to n without ever listing the same team twice in a different order, enforce one rule: always pick the next player with a strictly higher jersey number than the last. And stop early whenever there aren't enough players left down the line to fill the remaining seats.",
      mapping: [
        { concept: "start parameter", realWorld: "Lowest jersey number allowed for the next seat" },
        { concept: "len(path) == k", realWorld: "Committee is full — record the roster" },
        { concept: "upper = n - need + 1", realWorld: "Stopping early when too few players remain to finish" },
      ],
    },
    simpleSolution: {
      title: "Simple Backtracking Without Pruning",
      language: "python",
      timeComplexity: "O(k * C(n, k))",
      spaceComplexity: "O(k)",
      intuition:
        "At each step, loop num from start to n, append num to path, recurse with num + 1, and pop on return.",
      code: `def combine(n: int, k: int) -> list[list[int]]:
    res = []
    path = []

    def backtrack(start: int) -> None:
        if len(path) == k:
            res.append(path[:])
            return
        for num in range(start, n + 1):
            path.append(num)
            backtrack(num + 1)
            path.pop()

    backtrack(1)
    return res`,
    },
    optimalSolution: {
      title: "Optimal Backtracking With Remaining-Count Pruning",
      language: "python",
      timeComplexity: "O(k * C(n, k))",
      spaceComplexity: "O(k)",
      intuition:
        "If we still need (k - len(path)) numbers, the largest valid choice at this level is n - (k - len(path)) + 1. Pruning hopeless branches cuts off dead subtrees immediately.",
      code: `def combine(n: int, k: int) -> list[list[int]]:
    res = []
    path = []

    def backtrack(start: int) -> None:
        if len(path) == k:
            res.append(path[:])
            return
        need = k - len(path)
        for num in range(start, n - need + 2):
            path.append(num)
            backtrack(num + 1)
            path.pop()

    backtrack(1)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Root choices for n = 4, k = 2",
        explanation:
          "need = 2, so upper bound = 4 - 2 + 1 = 3. We never even start a branch at 4 because no 2nd number follows 4!",
        graph: {
          label: "Pruned Root Branches (n=4, k=2)",
          nodes: [
            { id: "r", label: "[]", x: 150, y: 20 },
            { id: "1", label: "[1]", x: 60, y: 80, highlight: true },
            { id: "2", label: "[2]", x: 150, y: 80 },
            { id: "3", label: "[3]", x: 240, y: 80 },
          ],
          edges: [
            { from: "r", to: "1", directed: true },
            { from: "r", to: "2", directed: true },
            { from: "r", to: "3", directed: true },
          ],
        },
        state: [
          { label: "need", value: "2" },
          { label: "Pruned", value: "4 (cannot form pair)" },
        ],
        callout: "Pruning stops impossible branches before recursing.",
      },
      {
        title: "Step 2: Expand [1] into [1,2], [1,3], [1,4]",
        explanation:
          "With start = 2 and need = 1, upper bound = 4. All three leaves reach length k = 2 and are saved.",
        graph: {
          label: "Subtree under [1]",
          nodes: [
            { id: "1", label: "[1]", x: 150, y: 20 },
            { id: "12", label: "[1,2]", x: 60, y: 90, highlight: true },
            { id: "13", label: "[1,3]", x: 150, y: 90, highlight: true },
            { id: "14", label: "[1,4]", x: 240, y: 90, highlight: true },
          ],
          edges: [
            { from: "1", to: "12", directed: true },
            { from: "1", to: "13", directed: true },
            { from: "1", to: "14", directed: true },
          ],
        },
        state: [
          { label: "res so far", value: "[[1,2], [1,3], [1,4]]" },
        ],
        callout: "Ascending start ensures [2,1] is never generated.",
      },
      {
        title: "Step 3: Finish branches [2] and [3]",
        explanation:
          "[2] yields [2,3] and [2,4]; [3] yields [3,4]. Total = 6 combinations.",
        graph: {
          label: "Remaining Leaves",
          nodes: [
            { id: "2", label: "[2]", x: 90, y: 20 },
            { id: "3", label: "[3]", x: 220, y: 20 },
            { id: "23", label: "[2,3]", x: 50, y: 90, highlight: true },
            { id: "24", label: "[2,4]", x: 130, y: 90, highlight: true },
            { id: "34", label: "[3,4]", x: 220, y: 90, highlight: true },
          ],
          edges: [
            { from: "2", to: "23", directed: true },
            { from: "2", to: "24", directed: true },
            { from: "3", to: "34", directed: true },
          ],
        },
        state: [
          { label: "Total", value: "6 combinations" },
        ],
        callout: "Every recursive call leads to at least one valid leaf.",
      },
    ],
  },

  // #78: Subsets
  78: {
    leetcodeId: 78,
    description:
      "Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets, and you may return the solution in any order.",
    examples: [
      {
        input: "nums = [1,2,3]",
        output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
        explanation: "There are 2^3 = 8 subsets in the power set of [1,2,3].",
      },
      {
        input: "nums = [0]",
        output: "[[],[0]]",
        explanation: "A single-element set has 2 subsets: empty and [0].",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10",
      "-10 <= nums[i] <= 10",
      "All the numbers of nums are unique.",
    ],
    analogy: {
      title: "Building Every Possible Pizza Topping Order",
      story:
        "Standing in front of n toppings, every pizza order is just a series of yes/no choices: include pepperoni or skip it? Include mushrooms or skip them? Alternatively, start with a plain cheese pizza [] and for each new topping, clone every pizza you've made so far and sprinkle that new topping on the clones — doubling your menu with every topping.",
      mapping: [
        { concept: "path (current subset)", realWorld: "Toppings currently chosen on your pizza" },
        { concept: "Include vs. Skip branch", realWorld: "Binary yes/no decision for each topping" },
        { concept: "2^n total subsets", realWorld: "Menu doubles in size for each available topping" },
      ],
    },
    simpleSolution: {
      title: "Simple Iterative Cascading (Double Each Step)",
      language: "python",
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n * 2^n)",
      intuition:
        "Start with res = [[]]. For each num in nums, create a copy of every existing subset with num appended and add them all to res.",
      code: `def subsets(nums: list[int]) -> list[list[int]]:
    res = [[]]
    for num in nums:
        res += [curr + [num] for curr in res]
    return res`,
    },
    optimalSolution: {
      title: "Optimal Backtracking DFS (O(n) Auxiliary Stack)",
      language: "python",
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n)",
      intuition:
        "Record path[:] at every node of the backtracking tree (not just leaves). Loop i from start to n - 1, push nums[i], recurse on i + 1, and pop to backtrack.",
      code: `def subsets(nums: list[int]) -> list[list[int]]:
    res = []
    path = []

    def backtrack(start: int) -> None:
        res.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Record empty subset [] at root",
        explanation:
          "For nums = [1, 2, 3], every node in the tree is a valid subset. Start by recording [].",
        graph: {
          label: "Subsets Tree Root",
          nodes: [
            { id: "r", label: "[]", x: 150, y: 20, highlight: true },
            { id: "1", label: "[1]", x: 60, y: 80 },
            { id: "2", label: "[2]", x: 150, y: 80 },
            { id: "3", label: "[3]", x: 240, y: 80 },
          ],
          edges: [
            { from: "r", to: "1", directed: true },
            { from: "r", to: "2", directed: true },
            { from: "r", to: "3", directed: true },
          ],
        },
        state: [
          { label: "res", value: "[[]]" },
        ],
        callout: "Recording on entry captures all sizes from 0 to n automatically.",
      },
      {
        title: "Step 2: Explore full subtree under [1]",
        explanation:
          "Visit [1], then [1,2], then [1,2,3]; backtrack and visit [1,3].",
        graph: {
          label: "Subtree under [1]",
          nodes: [
            { id: "1", label: "[1]", x: 150, y: 20, highlight: true },
            { id: "12", label: "[1,2]", x: 80, y: 80, highlight: true },
            { id: "13", label: "[1,3]", x: 220, y: 80, highlight: true },
            { id: "123", label: "[1,2,3]", x: 80, y: 140, highlight: true },
          ],
          edges: [
            { from: "1", to: "12", directed: true },
            { from: "1", to: "13", directed: true },
            { from: "12", to: "123", directed: true },
          ],
        },
        state: [
          { label: "res count", value: "5 ([], [1], [1,2], [1,2,3], [1,3])" },
        ],
        callout: "Every subset containing 1 has now been generated.",
      },
      {
        title: "Step 3: Explore [2] and [3] -> all 8 subsets complete",
        explanation:
          "Visit [2], [2,3], and finally [3]. Total = 2^3 = 8 subsets.",
        graph: {
          label: "Remaining Subtrees",
          nodes: [
            { id: "2", label: "[2]", x: 90, y: 20, highlight: true },
            { id: "3", label: "[3]", x: 210, y: 20, highlight: true },
            { id: "23", label: "[2,3]", x: 90, y: 90, highlight: true },
          ],
          edges: [{ from: "2", to: "23", directed: true }],
        },
        state: [
          { label: "Total subsets", value: "8 (2^3)" },
        ],
        callout: "O(n) stack space aside from the required output list.",
      },
    ],
  },
};
