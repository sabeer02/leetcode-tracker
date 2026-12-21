import type { ProblemGuide } from "./types";

export const BATCH_07_GUIDES: Record<number, ProblemGuide> = {
  // 1. Counting Bits (#338)
  338: {
    leetcodeId: 338,
    description:
      "Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1's in the binary representation of i.",
    examples: [
      {
        input: "n = 2",
        output: "[0, 1, 1]",
        explanation: "0 -> 0 (0 ones), 1 -> 1 (1 one), 2 -> 10 (1 one).",
      },
      {
        input: "n = 5",
        output: "[0, 1, 1, 2, 1, 2]",
        explanation: "Binary counts for 0..5 are: 0, 1, 10, 11, 100, 101.",
      },
    ],
    constraints: [
      "0 <= n <= 10^5",
      "Follow-up: Can you solve it in O(n) time in a single pass without built-in popcount?",
    ],
    analogy: {
      title: "Counting Light Switches by Peeking at Half-Size Rooms",
      story:
        "Imagine numbering hallways in binary where each bit is a light switch. Removing the last switch of hallway i leaves you with hallway i // 2, whose lit switches you already counted earlier. You only need to check whether the last switch is ON (i is odd) or OFF (i is even) and add that to the previous tally.",
      mapping: [
        { concept: "i >> 1", realWorld: "Dropping the last switch to reuse hallway i // 2's tally" },
        { concept: "i & 1", realWorld: "Checking if the rightmost switch is ON (1) or OFF (0)" },
        { concept: "dp[i] = dp[i >> 1] + (i & 1)", realWorld: "Instant count built from one already-solved room" },
      ],
    },
    simpleSolution: {
      title: "Count Bits Individually (Brian Kernighan Loop)",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(1) extra",
      intuition:
        "For each number x from 0 to n, repeatedly clear its lowest set bit using x &= x - 1 and count how many times that takes.",
      code: `def countBits(n: int) -> list[int]:
    ans = []
    for i in range(n + 1):
        x, cnt = i, 0
        while x:
            x &= x - 1
            cnt += 1
        ans.append(cnt)
    return ans`,
    },
    optimalSolution: {
      title: "Optimal Bit-Shift Dynamic Programming",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1) extra",
      intuition:
        "Right-shifting i by 1 drops the least significant bit, giving a smaller number i >> 1 whose bit count is already stored in dp. Add (i & 1) for the dropped bit.",
      code: `def countBits(n: int) -> list[int]:
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i >> 1] + (i & 1)
    return dp`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize base case dp[0] = 0",
        explanation: "For n = 5, allocate dp of length 6 filled with 0. Zero has 0 set bits.",
        array: {
          label: "dp[0..5]",
          cells: [0, 0, 0, 0, 0, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "i=0" }],
        },
        state: [
          { label: "i", value: "0 (0b0)" },
          { label: "dp[0]", value: "0" },
        ],
        callout: "Every larger index will reference an already-computed half-index.",
      },
      {
        title: "Step 2: Fill i = 1, 2, 3 using dp[i >> 1] + (i & 1)",
        explanation: "dp[1] = dp[0]+1 = 1, dp[2] = dp[1]+0 = 1, dp[3] = dp[1]+1 = 2.",
        array: {
          label: "dp[0..5]",
          cells: [0, 1, 1, 2, 0, 0],
          highlights: [1, 3],
          pointers: [
            { index: 1, label: "i>>1" },
            { index: 3, label: "i=3" },
          ],
        },
        state: [
          { label: "i", value: "3 (0b11)" },
          { label: "i >> 1", value: "1 (dp[1] = 1)" },
          { label: "i & 1", value: "1 -> dp[3] = 2" },
        ],
        callout: "3 (11) is just 1 (1) with a trailing 1 bit appended.",
      },
      {
        title: "Step 3: Fill i = 4 and i = 5",
        explanation: "dp[4] = dp[2]+0 = 1 (0b100). dp[5] = dp[2]+1 = 2 (0b101). Done!",
        array: {
          label: "dp[0..5] (Final)",
          cells: [0, 1, 1, 2, 1, 2],
          highlights: [2, 5],
          pointers: [
            { index: 2, label: "i>>1" },
            { index: 5, label: "i=5" },
          ],
        },
        state: [
          { label: "i", value: "5 (0b101)" },
          { label: "dp[5]", value: "dp[2] + 1 = 2" },
          { label: "Return", value: "[0, 1, 1, 2, 1, 2]" },
        ],
        callout: "Single O(n) pass with O(1) bit operations per index.",
      },
    ],
  },

  // 2. Reverse String (#344)
  344: {
    leetcodeId: 344,
    description:
      "Write a function that reverses a string given as an array of characters s. You must modify the input array in-place with O(1) extra memory.",
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]',
        explanation: "Characters are mirrored from outer ends toward the center.",
      },
      {
        input: 's = ["H","a","n","n","a","h"]',
        output: '["h","a","n","n","a","H"]',
        explanation: "Case is preserved; swapping ends reverses the array in-place.",
      },
    ],
    constraints: [
      "1 <= s.length <= 10^5",
      "s[i] is a printable ASCII character.",
    ],
    analogy: {
      title: "Two Friends Flipping a Row of Letter Tiles",
      story:
        "Stand one friend at the left end of a row of Scrabble tiles and another at the right end. They swap the tiles in front of them, then each takes one step toward the middle. Once they meet or cross in the center, the entire word is reversed without ever needing a second table.",
      mapping: [
        { concept: "left & right pointers", realWorld: "Two friends starting at opposite ends of the row" },
        { concept: "s[left], s[right] = s[right], s[left]", realWorld: "Exchanging the two outer tiles in-place" },
        { concept: "while left < right", realWorld: "Stopping as soon as the friends meet in the middle" },
      ],
    },
    simpleSolution: {
      title: "Recursive Mirror Swapping",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Swap s[left] and s[right], then recursively reverse the inner subarray [left + 1 .. right - 1]. Clean conceptually, but uses O(n) call stack space.",
      code: `def reverseString(s: list[str]) -> None:
    def helper(left: int, right: int) -> None:
        if left >= right:
            return
        s[left], s[right] = s[right], s[left]
        helper(left + 1, right - 1)

    helper(0, len(s) - 1)`,
    },
    optimalSolution: {
      title: "Optimal Iterative Two-Pointer Swap",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Replace recursion with a while loop moving left inward and right inward until they meet, achieving strict O(1) extra space.",
      code: `def reverseString(s: list[str]) -> None:
    left, right = 0, len(s) - 1
    while left < right:
        s[left], s[right] = s[right], s[left]
        left += 1
        right -= 1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Place pointers at both ends",
        explanation: 'Start with left = 0 ("h") and right = 4 ("o"). Swap them.',
        array: {
          label: "s (before swap 1)",
          cells: ["h", "e", "l", "l", "o"],
          highlights: [0, 4],
          pointers: [
            { index: 0, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "left / right", value: "0 / 4" },
          { label: "Swap", value: '"h" <-> "o"' },
        ],
        callout: "Outer pair locked into its final reversed position.",
      },
      {
        title: "Step 2: Advance inward and swap inner pair",
        explanation: 'Move L -> 1 ("e") and R -> 3 ("l"). Swap s[1] and s[3].',
        array: {
          label: "s (after swap 2)",
          cells: ["o", "l", "l", "e", "h"],
          highlights: [1, 3],
          pointers: [
            { index: 1, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "left / right", value: "1 / 3" },
          { label: "Swap", value: '"e" <-> "l"' },
        ],
        callout: "Only the middle element remains untouched.",
      },
      {
        title: "Step 3: Pointers meet at index 2 — done",
        explanation: "L = 2, R = 2. Condition left < right is now False; array is reversed in-place.",
        array: {
          label: "s (Final)",
          cells: ["o", "l", "l", "e", "h"],
          highlights: [2],
          pointers: [{ index: 2, label: "L,R" }],
        },
        state: [
          { label: "left / right", value: "2 / 2" },
          { label: "Extra Space", value: "O(1)" },
        ],
        callout: "Exactly floor(n / 2) swaps with zero auxiliary arrays.",
      },
    ],
  },

  // 3. Top K Frequent Elements (#347)
  347: {
    leetcodeId: 347,
    description:
      "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.",
    examples: [
      {
        input: "nums = [1,1,1,2,2,3], k = 2",
        output: "[1, 2]",
        explanation: "1 appears 3 times and 2 appears 2 times; both are the top 2.",
      },
      {
        input: "nums = [1], k = 1",
        output: "[1]",
        explanation: "Only one unique element exists, so it is the top 1.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
      "k is in the range [1, number of unique elements]; the answer is guaranteed unique.",
    ],
    analogy: {
      title: "Sorting Vote Tally Sheets into Score Bins",
      story:
        "Suppose 100 people vote for their favorite snack. No snack can receive more than 100 votes. Instead of sorting all snacks alphabetically or by score, place numbered bins 1 through 100 on a table and drop each snack into the bin matching its vote count. Then walk backward from bin 100 and grab the first k snacks you see.",
      mapping: [
        { concept: "Counter(nums)", realWorld: "Tallying total votes per snack" },
        { concept: "buckets[freq].append(num)", realWorld: "Dropping each snack into its exact vote-count bin" },
        { concept: "Reverse scan from n down to 1", realWorld: "Collecting the highest-voted snacks first without sorting" },
      ],
    },
    simpleSolution: {
      title: "Count Frequencies + Min-Heap of Size k",
      language: "python",
      timeComplexity: "O(n log k)",
      spaceComplexity: "O(n)",
      intuition:
        "Count occurrences in a hash map, then maintain a min-heap of size k keyed by frequency so the lowest-frequency items are evicted first.",
      code: `from collections import Counter
import heapq

def topKFrequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    heap = []
    for num, freq in counts.items():
        heapq.heappush(heap, (freq, num))
        if len(heap) > k:
            heapq.heappop(heap)
    return [num for _, num in heap]`,
    },
    optimalSolution: {
      title: "Optimal Bucket Sort by Frequency",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Frequencies lie in [1..n]. Group numbers into an array of n + 1 buckets indexed by frequency, then iterate buckets from highest frequency downward until k items are collected.",
      code: `from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for num, freq in counts.items():
        buckets[freq].append(num)

    res = []
    for freq in range(len(buckets) - 1, 0, -1):
        for num in buckets[freq]:
            res.append(num)
            if len(res) == k:
                return res
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Count element frequencies",
        explanation: "Scan nums = [1,1,1,2,2,3] once to build counts = {1: 3, 2: 2, 3: 1}.",
        array: {
          label: "nums (k = 2)",
          cells: [1, 1, 1, 2, 2, 3],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "counts", value: "{ 1: 3, 2: 2, 3: 1 }" },
          { label: "k", value: "2" },
        ],
        callout: "Max possible frequency is len(nums) = 6.",
      },
      {
        title: "Step 2: Place each number into its frequency bucket",
        explanation: "buckets[1] = [3], buckets[2] = [2], buckets[3] = [1]. Higher indices are empty.",
        array: {
          label: "buckets[0..6] by frequency",
          cells: ["[]", "[3]", "[2]", "[1]", "[]", "[]", "[]"],
          highlights: [1, 2, 3],
          pointers: [{ index: 3, label: "freq=3" }],
        },
        state: [
          { label: "buckets[3]", value: "[1]" },
          { label: "buckets[2]", value: "[2]" },
          { label: "buckets[1]", value: "[3]" },
        ],
        callout: "Indexing by frequency gives sorted order in O(n) time.",
      },
      {
        title: "Step 3: Walk buckets right-to-left until len(res) == k",
        explanation: "Skip empty buckets 6..4. Take 1 from bucket 3, then 2 from bucket 2. Stop at k = 2!",
        array: {
          label: "buckets[0..6] reverse scan",
          cells: ["[]", "[3]", "[2]", "[1]", "[]", "[]", "[]"],
          window: [2, 3],
          highlights: [2, 3],
          pointers: [{ index: 2, label: "stop" }],
        },
        state: [
          { label: "res", value: "[1, 2]" },
          { label: "Return", value: "[1, 2]" },
        ],
        callout: "Beats O(n log n) sorting and O(n log k) heap in linear O(n) time.",
      },
    ],
  },

  // 4. Range Addition (#370)
  370: {
    leetcodeId: 370,
    description:
      "You are given an integer length and an array updates where updates[i] = [startIdx, endIdx, inc]. Starting from an array of length zeros, add inc to every element in [startIdx..endIdx] inclusive for each update, and return the resulting array.",
    examples: [
      {
        input: "length = 5, updates = [[1,3,2],[2,4,3],[0,2,-2]]",
        output: "[-2, 0, 3, 5, 3]",
        explanation: "After applying all three range updates, the array becomes [-2, 0, 3, 5, 3].",
      },
      {
        input: "length = 3, updates = [[0,2,5]]",
        output: "[5, 5, 5]",
        explanation: "Adding 5 to indices 0..2 sets every element to 5.",
      },
    ],
    constraints: [
      "1 <= length <= 10^5",
      "0 <= updates.length <= 10^4",
      "0 <= startIdx <= endIdx < length, -1000 <= inc <= 1000",
    ],
    analogy: {
      title: "Bus Passengers Boarding and Exiting at Stops",
      story:
        "Instead of counting every passenger sitting on the bus at every single mile marker, just jot down +inc at the stop where a group boards (startIdx) and -inc at the stop right after they get off (endIdx + 1). At the end of the day, a single running total from stop 0 to the last stop tells you exactly how many people were on board at every stop.",
      mapping: [
        { concept: "diff[start] += inc", realWorld: "Recording a group boarding at startIdx" },
        { concept: "diff[end + 1] -= inc", realWorld: "Recording the same group exiting after endIdx" },
        { concept: "Prefix sum of diff", realWorld: "Running headcount on the bus at each stop" },
      ],
    },
    simpleSolution: {
      title: "Direct Element-by-Element Range Update",
      language: "python",
      timeComplexity: "O(k * n)",
      spaceComplexity: "O(1) extra",
      intuition:
        "For each [start, end, inc], loop through every index from start to end and add inc directly. Slow when many wide ranges are given.",
      code: `def getModifiedArray(length: int, updates: list[list[int]]) -> list[int]:
    res = [0] * length
    for start, end, inc in updates:
        for i in range(start, end + 1):
            res[i] += inc
    return res`,
    },
    optimalSolution: {
      title: "Optimal Difference Array + Prefix Sum",
      language: "python",
      timeComplexity: "O(n + k)",
      spaceComplexity: "O(1) extra",
      intuition:
        "Mark only the two endpoints of each update in O(1): +inc at start and -inc at end + 1 (if in bounds). Then take one prefix sum pass to materialize all final values.",
      code: `def getModifiedArray(length: int, updates: list[list[int]]) -> list[int]:
    res = [0] * length
    for start, end, inc in updates:
        res[start] += inc
        if end + 1 < length:
            res[end + 1] -= inc

    for i in range(1, length):
        res[i] += res[i - 1]
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Apply first update [1, 3, +2]",
        explanation: "Add +2 at index 1 and -2 at index 3 + 1 = 4.",
        array: {
          label: "diff[0..4]",
          cells: [0, 2, 0, 0, -2],
          highlights: [1, 4],
          pointers: [
            { index: 1, label: "+2" },
            { index: 4, label: "-2" },
          ],
        },
        state: [
          { label: "Update", value: "[1, 3, +2]" },
          { label: "Cost", value: "O(1)" },
        ],
        callout: "Only two cells are touched regardless of range width.",
      },
      {
        title: "Step 2: Apply [2, 4, +3] and [0, 2, -2]",
        explanation: "[2,4,+3] adds +3 at index 2 (end+1=5 out of bounds). [0,2,-2] adds -2 at 0 and +2 at 3.",
        array: {
          label: "diff[0..4] (all updates recorded)",
          cells: [-2, 2, 3, 2, -2],
          highlights: [0, 2, 3],
        },
        state: [
          { label: "diff", value: "[-2, 2, 3, 2, -2]" },
          { label: "Next", value: "Prefix sum pass" },
        ],
        callout: "All k updates are compressed into a single difference array.",
      },
      {
        title: "Step 3: Compute running prefix sum",
        explanation: "Accumulate left-to-right: -2, 0, 3, 5, 3.",
        array: {
          label: "res[0..4] (Final)",
          cells: [-2, 0, 3, 5, 3],
          highlights: [0, 1, 2, 3, 4],
        },
        state: [
          { label: "Running sum", value: "-2 -> 0 -> 3 -> 5 -> 3" },
          { label: "Return", value: "[-2, 0, 3, 5, 3]" },
        ],
        callout: "Total time O(n + k) instead of O(n * k).",
      },
    ],
  },

  // 5. Combination Sum IV (#377)
  377: {
    leetcodeId: 377,
    description:
      "Given an array of distinct positive integers nums and a target integer target, return the number of possible combinations (ordered sequences) that add up to target.",
    examples: [
      {
        input: "nums = [1, 2, 3], target = 4",
        output: "7",
        explanation:
          "Ordered sequences: (1,1,1,1), (1,1,2), (1,2,1), (1,3), (2,1,1), (2,2), (3,1).",
      },
      {
        input: "nums = [9], target = 3",
        output: "0",
        explanation: "No positive combination of 9s can sum to 3.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 200",
      "1 <= nums[i] <= 1000, all elements of nums are unique",
      "1 <= target <= 1000; answer fits in a 32-bit integer.",
    ],
    analogy: {
      title: "Counting Ways to Climb a Staircase with Custom Step Sizes",
      story:
        "Think of target as the top step of a staircase and nums as the allowed jump sizes (e.g., 1, 2, or 3 stairs). Because jumping 1-then-2 is a different path than jumping 2-then-1, the number of ways to land on stair t is simply the sum of ways to reach stair t - step for every allowed jump size.",
      mapping: [
        { concept: "dp[t]", realWorld: "Total distinct jump sequences landing on stair t" },
        { concept: "dp[0] = 1", realWorld: "One way to stand at the bottom before jumping" },
        { concept: "Outer loop on t, inner on nums", realWorld: "Counting ordered permutations (1+2 != 2+1)" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Recursion with Memoization",
      language: "python",
      timeComplexity: "O(target * n)",
      spaceComplexity: "O(target)",
      intuition:
        "Define ways(rem) as the number of ordered sequences summing to rem. Try every num <= rem and memoize results to avoid exponential recomputation.",
      code: `from functools import lru_cache

def combinationSum4(nums: list[int], target: int) -> int:
    @lru_cache(None)
    def ways(rem: int) -> int:
        if rem == 0:
            return 1
        total = 0
        for num in nums:
            if num <= rem:
                total += ways(rem - num)
        return total

    return ways(target)`,
    },
    optimalSolution: {
      title: "Optimal Bottom-Up 1D DP (Target Outer Loop)",
      language: "python",
      timeComplexity: "O(target * n)",
      spaceComplexity: "O(target)",
      intuition:
        "Build dp[0..target] iteratively with dp[0] = 1. Putting target in the outer loop and nums in the inner loop counts ordered sequences (permutations) rather than unordered combinations.",
      code: `def combinationSum4(nums: list[int], target: int) -> int:
    dp = [0] * (target + 1)
    dp[0] = 1

    for t in range(1, target + 1):
        for num in nums:
            if t >= num:
                dp[t] += dp[t - num]

    return dp[target]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Base case dp[0] = 1",
        explanation: "nums = [1, 2, 3], target = 4. There is 1 empty sequence summing to 0.",
        array: {
          label: "dp[0..4]",
          cells: [1, 0, 0, 0, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "base" }],
        },
        state: [
          { label: "nums", value: "[1, 2, 3]" },
          { label: "dp[0]", value: "1" },
        ],
        callout: "Outer loop over t ensures every ordering is counted.",
      },
      {
        title: "Step 2: Compute dp[1] and dp[2]",
        explanation: "dp[1] = dp[0] = 1. dp[2] = dp[1] + dp[0] = 2 -> (1,1) and (2).",
        array: {
          label: "dp[0..4]",
          cells: [1, 1, 2, 0, 0],
          highlights: [1, 2],
          pointers: [{ index: 2, label: "t=2" }],
        },
        state: [
          { label: "dp[1]", value: "1" },
          { label: "dp[2]", value: "dp[1] + dp[0] = 2" },
        ],
        callout: "Each valid coin num looks back at dp[t - num].",
      },
      {
        title: "Step 3: Compute dp[3] and dp[4]",
        explanation: "dp[3] = dp[2]+dp[1]+dp[0] = 4. dp[4] = dp[3]+dp[2]+dp[1] = 4 + 2 + 1 = 7.",
        array: {
          label: "dp[0..4] (Final)",
          cells: [1, 1, 2, 4, 7],
          highlights: [1, 2, 3, 4],
          pointers: [{ index: 4, label: "ans=7" }],
        },
        state: [
          { label: "dp[3]", value: "4" },
          { label: "dp[4]", value: "4 + 2 + 1 = 7" },
          { label: "Return", value: "7" },
        ],
        callout: "Compare with Coin Change II: swapping loop order switches permutations <-> combinations.",
      },
    ],
  },

  // 6. Queue Reconstruction by Height (#406)
  406: {
    leetcodeId: 406,
    description:
      "You are given an array of people where people[i] = [h_i, k_i] represents a person of height h_i with exactly k_i people in front of them who have height >= h_i. Reconstruct and return the queue.",
    examples: [
      {
        input: "people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]",
        output: "[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
        explanation: "Every person has exactly k_i taller-or-equal people standing ahead of them.",
      },
      {
        input: "people = [[6,0],[5,0],[4,0],[3,2],[2,2],[1,4]]",
        output: "[[4,0],[5,0],[2,2],[3,2],[1,4],[6,0]]",
        explanation: "Sorting tallest-first and inserting at index k_i satisfies all constraints.",
      },
    ],
    constraints: [
      "1 <= people.length <= 2000",
      "0 <= h_i <= 10^6, 0 <= k_i < people.length",
      "It is guaranteed that the queue can be reconstructed.",
    ],
    analogy: {
      title: "Lining Up a Class Photo Starting With the Tallest Students",
      story:
        "Tall students cannot even see shorter students standing in front of them—short students are invisible to tall ones. So line up the tallest students first (ordered by their k count). Then invite shorter students one by one to step directly into position k: since everyone already in line is at least as tall as them, position k guarantees exactly k taller-or-equal people ahead, and never breaks any taller student's count.",
      mapping: [
        { concept: "Sort by (-h, k)", realWorld: "Calling tallest students first, breaking ties by smaller k" },
        { concept: "queue.insert(k, person)", realWorld: "Shorter student steps into slot k among taller peers" },
        { concept: "Invisibility invariant", realWorld: "Inserting a shorter student never changes any taller student's k" },
      ],
    },
    simpleSolution: {
      title: "Shortest-First Slot Placement",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort shortest-first (tie-break larger k first). For each person, scan empty slots from left to right and place them in the (k + 1)-th empty slot because all remaining people will be taller.",
      code: `def reconstructQueue(people: list[list[int]]) -> list[list[int]]:
    people.sort(key=lambda p: (p[0], -p[1]))
    res = [None] * len(people)
    for h, k in people:
        empty = 0
        for i in range(len(res)):
            if res[i] is None:
                if empty == k:
                    res[i] = [h, k]
                    break
                empty += 1
    return res`,
    },
    optimalSolution: {
      title: "Optimal Greedy Tallest-First Insertion",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort descending by height h and ascending by k. Insert each person directly at index k in the result list—everyone already placed has height >= h, so index k is exact.",
      code: `def reconstructQueue(people: list[list[int]]) -> list[list[int]]:
    people.sort(key=lambda p: (-p[0], p[1]))
    queue = []
    for person in people:
        queue.insert(person[1], person)
    return queue`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort by (-height, k)",
        explanation: "Order becomes [7,0], [7,1], [6,1], [5,0], [5,2], [4,4]. Place tallest first.",
        array: {
          label: "queue after height 7",
          cells: ["[7,0]", "[7,1]"],
          highlights: [0, 1],
        },
        state: [
          { label: "Sorted", value: "[7,0], [7,1], [6,1], [5,0], [5,2], [4,4]" },
          { label: "Placed", value: "[7,0] at 0, [7,1] at 1" },
        ],
        callout: "Tallest group establishes the backbone.",
      },
      {
        title: "Step 2: Insert [6,1] at index 1",
        explanation: "Both existing people have height 7 >= 6. Inserting [6,1] at index 1 puts 1 taller person ([7,0]) before it.",
        array: {
          label: "queue after [6,1]",
          cells: ["[7,0]", "[6,1]", "[7,1]"],
          highlights: [1],
          pointers: [{ index: 1, label: "k=1" }],
        },
        state: [
          { label: "Inserted", value: "[6,1] at index 1" },
          { label: "[7,1] valid?", value: "Yes — [6,1] is shorter, so ignored" },
        ],
        callout: "Shorter insertions never invalidate taller people's k counts.",
      },
      {
        title: "Step 3: Insert [5,0], [5,2], and [4,4]",
        explanation: "[5,0] -> idx 0; [5,2] -> idx 2; [4,4] -> idx 4. Final queue is valid for every person!",
        array: {
          label: "Final Queue",
          cells: ["[5,0]", "[7,0]", "[5,2]", "[6,1]", "[4,4]", "[7,1]"],
          highlights: [0, 2, 4],
          pointers: [{ index: 4, label: "[4,4]" }],
        },
        state: [
          { label: "Checks", value: "All 6 (h, k) constraints satisfied" },
          { label: "Time", value: "O(n^2) due to list.insert" },
        ],
        callout: "Greedy tallest-first turns a tricky constraint puzzle into 5 lines of code.",
      },
    ],
  },

  // 7. Split Array Largest Sum (#410)
  410: {
    leetcodeId: 410,
    description:
      "Given an integer array nums and an integer k, split nums into k non-empty contiguous subarrays such that the largest sum among these k subarrays is minimized. Return that minimized largest sum.",
    examples: [
      {
        input: "nums = [7, 2, 5, 10, 8], k = 2",
        output: "18",
        explanation: "Best split is [7, 2, 5] (sum 14) and [10, 8] (sum 18). Largest sum is 18.",
      },
      {
        input: "nums = [1, 2, 3, 4, 5], k = 2",
        output: "9",
        explanation: "Best split is [1, 2, 3] (sum 6) and [4, 5] (sum 9).",
      },
    ],
    constraints: [
      "1 <= nums.length <= 1000",
      "0 <= nums[i] <= 10^6",
      "1 <= k <= min(50, nums.length)",
    ],
    analogy: {
      title: "Packing Conveyor Belt Boxes Into k Trucks",
      story:
        "Boxes arrive in fixed order on a conveyor belt and must be loaded into at most k trucks without reordering. Instead of testing every possible cut point, guess a truck weight limit C and greedily pack boxes until the next box would exceed C, then start a new truck. If k trucks suffice, try a smaller limit C; otherwise raise C. Binary search zooms in on the smallest feasible truck capacity.",
      mapping: [
        { concept: "Search range [max(nums), sum(nums)]", realWorld: "Minimum and maximum possible truck weight limits" },
        { concept: "can_split(limit)", realWorld: "Greedily packing trucks to see if <= k trucks suffice" },
        { concept: "Binary search shrinking hi = mid", realWorld: "Finding the tightest weight limit that still fits in k trucks" },
      ],
    },
    simpleSolution: {
      title: "2D Dynamic Programming (Prefix + Partitions)",
      language: "python",
      timeComplexity: "O(n^2 * k)",
      spaceComplexity: "O(n * k)",
      intuition:
        "Let dp[i][j] be the minimum largest sum when splitting the first i elements into j subarrays. Try every last cut position m < i.",
      code: `def splitArray(nums: list[int], k: int) -> int:
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x

    INF = float("inf")
    dp = [[INF] * (k + 1) for _ in range(n + 1)]
    dp[0][0] = 0

    for i in range(1, n + 1):
        for j in range(1, min(i, k) + 1):
            for m in range(j - 1, i):
                dp[i][j] = min(dp[i][j], max(dp[m][j - 1], prefix[i] - prefix[m]))
    return dp[n][k]`,
    },
    optimalSolution: {
      title: "Optimal Binary Search on Answer + Greedy Feasibility",
      language: "python",
      timeComplexity: "O(n log(sum(nums)))",
      spaceComplexity: "O(1)",
      intuition:
        "Feasibility is monotonic: if we can split nums into <= k subarrays each with sum <= C, any larger limit also works. Binary search C in [max(nums), sum(nums)].",
      code: `def splitArray(nums: list[int], k: int) -> int:
    def can_split(limit: int) -> bool:
        parts, curr = 1, 0
        for x in nums:
            if curr + x > limit:
                parts += 1
                curr = x
            else:
                curr += x
        return parts <= k

    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_split(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
    diagramSteps: [
      {
        title: "Step 1: Set binary search bounds [10, 32]",
        explanation: "For nums = [7,2,5,10,8], k = 2: lo = max = 10, hi = sum = 32. First mid = 21.",
        array: {
          label: "nums (try limit = 21)",
          cells: [7, 2, 5, 10, 8],
          window: [0, 2],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "[lo, hi]", value: "[10, 32], mid = 21" },
          { label: "Groups", value: "[7,2,5]=14, [10,8]=18 (2 <= 2)" },
          { label: "Feasible?", value: "Yes -> hi = 21" },
        ],
        callout: "Limit 21 works, so the optimal answer is <= 21.",
      },
      {
        title: "Step 2: Test smaller limit mid = 15",
        explanation: "With lo = 10, hi = 21, mid = 15. Greedy packing needs 3 parts: [7,2,5]=14, [10]=10, [8]=8.",
        array: {
          label: "nums (try limit = 15)",
          cells: [7, 2, 5, 10, 8],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "cut" },
            { index: 4, label: "cut" },
          ],
        },
        state: [
          { label: "[lo, hi]", value: "[10, 21], mid = 15" },
          { label: "Parts needed", value: "3 > k (2)" },
          { label: "Feasible?", value: "No -> lo = 16" },
        ],
        callout: "15 is too tight; raise lo to 16.",
      },
      {
        title: "Step 3: Converge to lo = hi = 18",
        explanation: "18 fits in 2 parts ([7,2,5]=14, [10,8]=18), while 17 requires 3 parts. Return 18.",
        array: {
          label: "Optimal Split (limit = 18)",
          cells: [7, 2, 5, 10, 8],
          window: [3, 4],
          highlights: [3, 4],
        },
        state: [
          { label: "Part 1 / Part 2", value: "[7,2,5]=14 / [10,8]=18" },
          { label: "Return", value: "18" },
        ],
        callout: "Binary search on answer drops O(n^2 k) DP down to O(n log S).",
      },
    ],
  },

  // 8. Partition Equal Subset Sum (#416)
  416: {
    leetcodeId: 416,
    description:
      "Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal, or false otherwise.",
    examples: [
      {
        input: "nums = [1, 5, 11, 5]",
        output: "true",
        explanation: "The array can be partitioned into [1, 5, 5] and [11], both summing to 11.",
      },
      {
        input: "nums = [1, 2, 3, 5]",
        output: "false",
        explanation: "Total sum is 11 (odd), so it cannot be split into two equal integer sums.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 200",
      "1 <= nums[i] <= 100",
    ],
    analogy: {
      title: "Balancing a Two-Pan Scale to Half the Total Weight",
      story:
        "If a pile of gold coins weighs 22 grams in total, splitting them into two equal piles is identical to picking some coins that weigh exactly 11 grams—the leftover coins automatically weigh 11 grams too. As you inspect each coin, update your checklist of achievable weights by adding the new coin to every weight you could already make (scanning backward so you never reuse the same coin twice).",
      mapping: [
        { concept: "target = sum(nums) // 2", realWorld: "Half the total weight needed on one pan" },
        { concept: "dp[s] = True", realWorld: "Weight s is achievable using coins seen so far" },
        { concept: "Reverse loop target..num", realWorld: "Ensuring each coin is used at most once (0/1 knapsack)" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Memoized 0/1 Subset Sum",
      language: "python",
      timeComplexity: "O(n * target)",
      spaceComplexity: "O(n * target)",
      intuition:
        "For each index i and remaining sum rem, either include nums[i] or skip it. Memoize (i, rem) states.",
      code: `from functools import lru_cache

def canPartition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2

    @lru_cache(None)
    def dfs(i: int, rem: int) -> bool:
        if rem == 0:
            return True
        if i == len(nums) or rem < 0:
            return False
        return dfs(i + 1, rem - nums[i]) or dfs(i + 1, rem)

    return dfs(0, target)`,
    },
    optimalSolution: {
      title: "Optimal 1D Boolean 0/1 Knapsack DP",
      language: "python",
      timeComplexity: "O(n * target)",
      spaceComplexity: "O(target)",
      intuition:
        "Maintain a boolean array dp[0..target] where dp[s] indicates if subset sum s is reachable. For each num, iterate s from target down to num so each element is used at most once.",
      code: `def canPartition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2

    dp = [False] * (target + 1)
    dp[0] = True

    for num in nums:
        for s in range(target, num - 1, -1):
            if dp[s - num]:
                dp[s] = True
        if dp[target]:
            return True
    return dp[target]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Check parity and initialize dp[0] = T",
        explanation: "nums = [1, 5, 11, 5], sum = 22 (even) -> target = 11. Only sum 0 is reachable initially.",
        array: {
          label: "dp[0..11] (T=True, .=False)",
          cells: ["T", ".", ".", ".", ".", ".", ".", ".", ".", ".", ".", "."],
          highlights: [0],
        },
        state: [
          { label: "target", value: "22 // 2 = 11" },
          { label: "Reachable", value: "{0}" },
        ],
        callout: "Odd total sum can immediately return False in O(1).",
      },
      {
        title: "Step 2: Process num = 1, then num = 5",
        explanation: "After 1: {0, 1}. After 5 (scanning right-to-left): {0, 1, 5, 6}.",
        array: {
          label: "dp[0..11] after [1, 5]",
          cells: ["T", "T", ".", ".", ".", "T", "T", ".", ".", ".", ".", "."],
          highlights: [5, 6],
          pointers: [{ index: 6, label: "1+5" }],
        },
        state: [
          { label: "num", value: "5" },
          { label: "Reachable", value: "{0, 1, 5, 6}" },
        ],
        callout: "Right-to-left loop prevents 5 from being added to itself (sum 10).",
      },
      {
        title: "Step 3: Process num = 11 -> hit target!",
        explanation: "s = 11 checks dp[11 - 11] = dp[0] = True -> dp[11] becomes True. Return True early!",
        array: {
          label: "dp[0..11] (Target Hit)",
          cells: ["T", "T", ".", ".", ".", "T", "T", ".", ".", ".", ".", "T"],
          highlights: [0, 11],
          pointers: [{ index: 11, label: "target" }],
        },
        state: [
          { label: "num", value: "11" },
          { label: "dp[11]", value: "True -> Return True" },
        ],
        callout: "Early exit as soon as dp[target] flips to True.",
      },
    ],
  },

  // 9. Pacific Atlantic Water Flow (#417)
  417: {
    leetcodeId: 417,
    description:
      "Given an m x n matrix heights where heights[r][c] is the elevation above sea level, water can flow to adjacent cells with height <= current height. The Pacific touches the top and left edges; the Atlantic touches the bottom and right edges. Return all coordinates [r, c] from which water can flow to BOTH oceans.",
    examples: [
      {
        input: "heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]",
        output: "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
        explanation: "Water from these ridge cells can flow downhill to both Pacific and Atlantic borders.",
      },
      {
        input: "heights = [[1]]",
        output: "[[0,0]]",
        explanation: "The single cell borders both oceans directly.",
      },
    ],
    constraints: [
      "m == heights.length, n == heights[r].length",
      "1 <= m, n <= 200",
      "0 <= heights[r][c] <= 10^5",
    ],
    analogy: {
      title: "Pumping Water Uphill From Both Coastlines",
      story:
        "Testing every mountain peak to see if rainwater reaches both coasts repeats huge amounts of work. Flip the direction! Start at the Pacific shoreline and climb uphill (neighbor >= current) to mark every cell the Pacific can reach. Do the same from the Atlantic shoreline. Any cell marked by both climbs is a watershed peak that drains to both oceans.",
      mapping: [
        { concept: "Pacific border cells", realWorld: "Top row and left column starting coastline" },
        { concept: "heights[nr][nc] >= heights[r][c]", realWorld: "Climbing uphill in reverse of gravity" },
        { concept: "pacific & atlantic", realWorld: "Intersection of cells reachable from both coasts" },
      ],
    },
    simpleSolution: {
      title: "DFS Downhill From Every Cell",
      language: "python",
      timeComplexity: "O((m * n)^2)",
      spaceComplexity: "O(m * n)",
      intuition:
        "For each cell (r, c), run a DFS flowing downhill (<=) to check whether it can reach the top/left border AND the bottom/right border.",
      code: `def pacificAtlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])

    def can_reach(r: int, c: int) -> bool:
        stack = [(r, c)]
        seen = {(r, c)}
        pac = atl = False
        while stack:
            cr, cc = stack.pop()
            if cr == 0 or cc == 0:
                pac = True
            if cr == rows - 1 or cc == cols - 1:
                atl = True
            if pac and atl:
                return True
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = cr + dr, cc + dc
                if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen:
                    if heights[nr][nc] <= heights[cr][cc]:
                        seen.add((nr, nc))
                        stack.append((nr, nc))
        return False

    return [[r, c] for r in range(rows) for c in range(cols) if can_reach(r, c)]`,
    },
    optimalSolution: {
      title: "Optimal Reverse Multi-Source DFS From Both Oceans",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Run two uphill DFS traversals: one seeded with all Pacific border cells, one seeded with all Atlantic border cells. Return the intersection of both visited sets.",
      code: `def pacificAtlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])
    pac, atl = set(), set()

    def dfs(r: int, c: int, visited: set) -> None:
        visited.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if (
                0 <= nr < rows
                and 0 <= nc < cols
                and (nr, nc) not in visited
                and heights[nr][nc] >= heights[r][c]
            ):
                dfs(nr, nc, visited)

    for c in range(cols):
        dfs(0, c, pac)
        dfs(rows - 1, c, atl)
    for r in range(rows):
        dfs(r, 0, pac)
        dfs(r, cols - 1, atl)

    return [[r, c] for r, c in pac & atl]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Climb uphill from Pacific (top & left)",
        explanation: "On a 3x3 island, start from row 0 and col 0. Climb to neighbors with height >= current.",
        grid: {
          label: "Pacific Reachable (P)",
          rows: [
            ["1:P", "2:P", "3:P"],
            ["3:P", "4:P", "2:."],
            ["2:P", "1:.", "1:."],
          ],
          highlights: [
            [0, 0],
            [0, 1],
            [0, 2],
            [1, 0],
            [1, 1],
            [2, 0],
          ],
          legend: [
            { symbol: "P", meaning: "Reaches Pacific" },
            { symbol: ".", meaning: "Unreached" },
          ],
        },
        state: [
          { label: "Pacific set", value: "6 cells" },
          { label: "Rule", value: "neighbor >= current" },
        ],
        callout: "(1,1) height 4 is reached uphill from (0,1)=2 and (1,0)=3.",
      },
      {
        title: "Step 2: Climb uphill from Atlantic (bottom & right)",
        explanation: "Start from row 2 and col 2, climbing uphill (>=) into the interior.",
        grid: {
          label: "Atlantic Reachable (A)",
          rows: [
            ["1:.", "2:.", "3:A"],
            ["3:.", "4:A", "2:A"],
            ["2:A", "1:A", "1:A"],
          ],
          highlights: [
            [0, 2],
            [1, 1],
            [1, 2],
            [2, 0],
            [2, 1],
            [2, 2],
          ],
        },
        state: [
          { label: "Atlantic set", value: "6 cells" },
          { label: "Peak", value: "(1,1) reached from (1,2)=2" },
        ],
        callout: "Each cell is visited at most once per ocean.",
      },
      {
        title: "Step 3: Intersect Pacific and Atlantic sets",
        explanation: "Cells marked by BOTH climbs are (0,2), (1,1), and (2,0).",
        grid: {
          label: "Both Oceans (B)",
          rows: [
            ["1", "2", "3:B"],
            ["3", "4:B", "2"],
            ["2:B", "1", "1"],
          ],
          highlights: [
            [0, 2],
            [1, 1],
            [2, 0],
          ],
        },
        state: [
          { label: "pac & atl", value: "[(0,2), (1,1), (2,0)]" },
          { label: "Time", value: "O(m * n)" },
        ],
        callout: "Reversing flow direction turns an O((mn)^2) search into linear O(mn).",
      },
    ],
  },

  // 10. Maximum XOR of Two Numbers in an Array (#421)
  421: {
    leetcodeId: 421,
    description:
      "Given an integer array nums, return the maximum result of nums[i] XOR nums[j], where 0 <= i <= j < n.",
    examples: [
      {
        input: "nums = [3, 10, 5, 25, 2, 8]",
        output: "28",
        explanation: "The maximum XOR is 5 XOR 25 = 28 (00101 ^ 11001 = 11100).",
      },
      {
        input: "nums = [14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70]",
        output: "127",
        explanation: "Two numbers in the array produce 127 (0b1111111).",
      },
    ],
    constraints: [
      "1 <= nums.length <= 2 * 10^5",
      "0 <= nums[i] <= 2^31 - 1",
    ],
    analogy: {
      title: "Choosing Opposite Forks in a Binary Maze From Most Significant Bit Down",
      story:
        "Because a 1 in a higher bit position outweighs all lower bits combined, you want every bit of the XOR result to be 1 starting from the leftmost bit. Store all numbers as 31-step binary paths in a Trie. For any number, walk from root to leaf and greedily take the opposite bit branch (0 -> 1 or 1 -> 0) whenever it exists.",
      mapping: [
        { concept: "Binary Trie (0/1 edges)", realWorld: "Decision tree storing every number's 31-bit path" },
        { concept: "toggled = bit ^ 1", realWorld: "Greedily preferring the opposite branch to score a 1 bit" },
        { concept: "MSB to LSB traversal", realWorld: "Prioritizing the highest-value bits first" },
      ],
    },
    simpleSolution: {
      title: "Brute Force All Pairs",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Evaluate nums[i] ^ nums[j] for every pair (i, j) and keep the maximum. Too slow for n up to 200,000.",
      code: `def findMaximumXOR(nums: list[int]) -> int:
    best = 0
    n = len(nums)
    for i in range(n):
        for j in range(i, n):
            best = max(best, nums[i] ^ nums[j])
    return best`,
    },
    optimalSolution: {
      title: "Optimal Bitwise Trie (Greedy MSB Matching)",
      language: "python",
      timeComplexity: "O(n * 31)",
      spaceComplexity: "O(n * 31)",
      intuition:
        "Insert all numbers into a binary Trie from bit 30 down to 0. For each number, traverse the Trie preferring the opposite bit at each level to maximize the resulting XOR.",
      code: `def findMaximumXOR(nums: list[int]) -> int:
    L = max(nums).bit_length()
    root = {}

    for num in nums:
        node = root
        for b in range(L - 1, -1, -1):
            bit = (num >> b) & 1
            if bit not in node:
                node[bit] = {}
            node = node[bit]

    best = 0
    for num in nums:
        node = root
        curr = 0
        for b in range(L - 1, -1, -1):
            bit = (num >> b) & 1
            want = bit ^ 1
            if want in node:
                curr |= (1 << b)
                node = node[want]
            else:
                node = node[bit]
        best = max(best, curr)
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Insert 5-bit numbers into Binary Trie",
        explanation: "Using 3-bit example [3 (011), 5 (101), 6 (110)]: root branches on MSB (bit 2).",
        graph: {
          label: "Binary Trie for {3, 5, 6}",
          nodes: [
            { id: "r", label: "root", x: 150, y: 20 },
            { id: "0", label: "0", x: 80, y: 70 },
            { id: "1", label: "1", x: 220, y: 70 },
            { id: "01", label: "3 (011)", x: 80, y: 130 },
            { id: "10", label: "5 (101)", x: 180, y: 130 },
            { id: "11", label: "6 (110)", x: 260, y: 130 },
          ],
          edges: [
            { from: "r", to: "0", label: "0", directed: true },
            { from: "r", to: "1", label: "1", directed: true },
            { from: "0", to: "01", label: "11", directed: true },
            { from: "1", to: "10", label: "01", directed: true },
            { from: "1", to: "11", label: "10", directed: true },
          ],
        },
        state: [
          { label: "Numbers", value: "3=011, 5=101, 6=110" },
          { label: "Depth", value: "L = 3 bits" },
        ],
        callout: "Every root-to-leaf path encodes one number in binary.",
      },
      {
        title: "Step 2: Query num = 3 (011) — greedily pick opposite bits",
        explanation: "Bit 2 is 0 -> take '1' branch! Bit 1 is 1 -> take '0' branch (toward 5=101).",
        graph: {
          label: "Query 3 (011) -> wants 100",
          nodes: [
            { id: "r", label: "root", x: 150, y: 20, highlight: true },
            { id: "0", label: "0", x: 80, y: 70 },
            { id: "1", label: "1", x: 220, y: 70, highlight: true },
            { id: "01", label: "3 (011)", x: 80, y: 130 },
            { id: "10", label: "5 (101)", x: 180, y: 130, highlight: true },
            { id: "11", label: "6 (110)", x: 260, y: 130 },
          ],
          edges: [
            { from: "r", to: "0", label: "0", directed: true },
            { from: "r", to: "1", label: "1*", directed: true },
            { from: "0", to: "01", label: "11", directed: true },
            { from: "1", to: "10", label: "0*1", directed: true },
            { from: "1", to: "11", label: "10", directed: true },
          ],
        },
        state: [
          { label: "Query", value: "3 (011)" },
          { label: "Matched", value: "5 (101)" },
          { label: "XOR", value: "011 ^ 101 = 110 (6)" },
        ],
        callout: "Opposite bits at positions 2 and 1 yield 6 immediately.",
      },
      {
        title: "Step 3: Query num = 5 (101) vs 6 (110) and track max",
        explanation: "3 ^ 5 = 6, 3 ^ 6 = 5, 5 ^ 6 = 3. Overall maximum XOR is 6.",
        array: {
          label: "Best XOR per query",
          cells: ["3^5=6", "5^3=6", "6^3=5"],
          highlights: [0, 1],
        },
        state: [
          { label: "best", value: "6" },
          { label: "Complexity", value: "O(31 * n) = O(n)" },
        ],
        callout: "Fixed 31-bit depth makes Trie lookup O(1) per number.",
      },
    ],
  },

  // 11. Longest Repeating Character Replacement (#424)
  424: {
    leetcodeId: 424,
    description:
      "You are given an uppercase English string s and an integer k. You can replace any character in s with any other uppercase English letter at most k times. Return the length of the longest substring containing all the same letter after performing at most k replacements.",
    examples: [
      {
        input: 's = "ABAB", k = 2',
        output: "4",
        explanation: 'Replace both "A"s with "B"s (or vice versa) to get length 4.',
      },
      {
        input: 's = "AABABBA", k = 1',
        output: "4",
        explanation: 'Replace the middle "A" in "AABA" -> "AAAA", or "B" in "ABBA" -> length 4.',
      },
    ],
    constraints: [
      "1 <= s.length <= 10^5",
      "s consists of only uppercase English letters.",
      "0 <= k <= s.length",
    ],
    analogy: {
      title: "Repainting a Fence With At Most k Spare Cans of Paint",
      story:
        "Walk along a painted fence stretching a sliding window [L..R]. Inside your window, keep whichever color already appears most often (max_freq) and repaint all the minority boards to match it. The number of paint cans needed is window_size - max_freq. As long as that fits within k cans, keep expanding; if it exceeds k, slide the left end forward by 1.",
      mapping: [
        { concept: "window_len - max_freq", realWorld: "Number of minority fence boards that need repainting" },
        { concept: "window_len - max_freq <= k", realWorld: "Whether k spare paint cans are enough for this stretch" },
        { concept: "Slide left += 1 (never shrink below best)", realWorld: "Keeping the window at least as wide as the best streak found" },
      ],
    },
    simpleSolution: {
      title: "Check Every Substring With Frequency Map",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(26)",
      intuition:
        "For each starting index i, expand j while tracking character counts and the highest frequency in s[i..j]. Stop when needed replacements exceed k.",
      code: `def characterReplacement(s: str, k: int) -> int:
    best = 0
    n = len(s)
    for i in range(n):
        counts = {}
        max_freq = 0
        for j in range(i, n):
            counts[s[j]] = counts.get(s[j], 0) + 1
            max_freq = max(max_freq, counts[s[j]])
            if (j - i + 1) - max_freq <= k:
                best = max(best, j - i + 1)
            else:
                break
    return best`,
    },
    optimalSolution: {
      title: "Optimal Sliding Window With Historical max_freq",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(26)",
      intuition:
        "Expand right one step at a time and track the highest single-character count seen in any window (max_freq). If window length - max_freq > k, shift left by 1. We never need to recompute max_freq downward because a smaller max_freq cannot beat our best window size.",
      code: `def characterReplacement(s: str, k: int) -> int:
    counts = {}
    left = 0
    max_freq = 0
    best = 0

    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        max_freq = max(max_freq, counts[ch])

        if (right - left + 1) - max_freq > k:
            counts[s[left]] -= 1
            left += 1

        best = max(best, right - left + 1)
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Expand window [0..3] on s = 'AABABBA', k = 1",
        explanation: 'Window "AABA" has length 4, max_freq = 3 ("A"). Needed replacements = 4 - 3 = 1 <= k.',
        array: {
          label: 's = "AABABBA" (k = 1)',
          cells: ["A", "A", "B", "A", "B", "B", "A"],
          window: [0, 3],
          highlights: [0, 1, 3],
          pointers: [
            { index: 0, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "counts", value: "{ A: 3, B: 1 }" },
          { label: "replacements", value: "4 - 3 = 1 <= 1" },
          { label: "best", value: "4" },
        ],
        callout: "Valid window of length 4 found!",
      },
      {
        title: "Step 2: Expand R = 4 ('B') -> invalid, slide L forward",
        explanation: 'Window "AABAB" has length 5, max_freq = 3. 5 - 3 = 2 > k (1), so decrement s[0] and move L -> 1.',
        array: {
          label: 's = "AABABBA"',
          cells: ["A", "A", "B", "A", "B", "B", "A"],
          window: [1, 4],
          highlights: [4],
          pointers: [
            { index: 1, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Window", value: '"ABAB" (len 4)' },
          { label: "counts", value: "{ A: 2, B: 2 }" },
          { label: "max_freq", value: "3 (historical)" },
        ],
        callout: "Window size stays at 4; only a window with max_freq >= 4 could beat best = 4.",
      },
      {
        title: "Step 3: Finish scan at R = 6 -> return best = 4",
        explanation: 'R = 5 gives "BABB" (3 Bs, 1 A -> valid, len 4). R = 6 shifts L -> 3 ("ABBA", len 4). Return 4.',
        array: {
          label: 's = "AABABBA" (Final)',
          cells: ["A", "A", "B", "A", "B", "B", "A"],
          window: [3, 6],
          highlights: [4, 5],
          pointers: [
            { index: 3, label: "L" },
            { index: 6, label: "R" },
          ],
        },
        state: [
          { label: "Window", value: '"ABBA" (len 4)' },
          { label: "Return", value: "4" },
        ],
        callout: "O(n) time and O(1) space (at most 26 uppercase letters).",
      },
    ],
  },

  // 12. Non-overlapping Intervals (#435)
  435: {
    leetcodeId: 435,
    description:
      "Given an array of intervals where intervals[i] = [start_i, end_i], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping. Touching endpoints like [1,2] and [2,3] do NOT overlap.",
    examples: [
      {
        input: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
        output: "1",
        explanation: "Removing [1,3] leaves [[1,2],[2,3],[3,4]], which do not overlap.",
      },
      {
        input: "intervals = [[1,2],[1,2],[1,2]]",
        output: "2",
        explanation: "You must remove two of the three identical intervals.",
      },
    ],
    constraints: [
      "1 <= intervals.length <= 10^5",
      "intervals[i].length == 2",
      "-5 * 10^4 <= start_i < end_i <= 5 * 10^4",
    ],
    analogy: {
      title: "Booking the Most Meetings in One Conference Room",
      story:
        "Minimizing canceled meetings is identical to maximizing the number of non-overlapping meetings you keep. Always pick the meeting that finishes earliest! Finishing sooner leaves the maximum remaining time on the calendar for later meetings.",
      mapping: [
        { concept: "Sort by end time", realWorld: "Prioritizing meetings that free up the room earliest" },
        { concept: "start < prev_end", realWorld: "Conflict with the currently booked meeting -> cancel it" },
        { concept: "prev_end = end", realWorld: "Locking in the next non-conflicting meeting's finish time" },
      ],
    },
    simpleSolution: {
      title: "Sort by Start Time + Dynamic Programming (LIS Style)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort by start time and compute dp[i] = max non-overlapping intervals ending at i. Subtract max(dp) from n. Too slow for 10^5 intervals.",
      code: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    intervals.sort()
    n = len(intervals)
    dp = [1] * n
    for i in range(n):
        for j in range(i):
            if intervals[j][1] <= intervals[i][0]:
                dp[i] = max(dp[i], dp[j] + 1)
    return n - max(dp)`,
    },
    optimalSolution: {
      title: "Optimal Greedy Earliest-Finish-Time Selection",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(1) extra",
      intuition:
        "Sort intervals by end time ascending. Track prev_end of the last kept interval; if the next interval starts before prev_end, remove it (increment removed), otherwise keep it and update prev_end.",
      code: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda x: x[1])
    removed = 0
    prev_end = float("-inf")

    for start, end in intervals:
        if start < prev_end:
            removed += 1
        else:
            prev_end = end

    return removed`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort intervals by end time",
        explanation: "[[1,2],[2,3],[3,4],[1,3]] sorted by end becomes [[1,2],[2,3],[1,3],[3,4]]. Keep [1,2].",
        array: {
          label: "Sorted by end time",
          cells: ["[1,2]", "[2,3]", "[1,3]", "[3,4]"],
          highlights: [0],
          pointers: [{ index: 0, label: "keep" }],
        },
        state: [
          { label: "prev_end", value: "2" },
          { label: "removed", value: "0" },
        ],
        callout: "Earliest finish time maximizes room for future intervals.",
      },
      {
        title: "Step 2: Keep [2,3], then remove overlapping [1,3]",
        explanation: "[2,3] starts at 2 >= prev_end (2) -> keep (prev_end = 3). Next [1,3] starts at 1 < 3 -> remove!",
        array: {
          label: "Sorted by end time",
          cells: ["[1,2]", "[2,3]", "[1,3]", "[3,4]"],
          highlights: [2],
          pointers: [
            { index: 1, label: "kept" },
            { index: 2, label: "drop" },
          ],
        },
        state: [
          { label: "prev_end", value: "3" },
          { label: "removed", value: "1" },
        ],
        callout: "Touching endpoints (2 == 2) are valid; strict start < prev_end is a conflict.",
      },
      {
        title: "Step 3: Keep [3,4] and return removed = 1",
        explanation: "[3,4] starts at 3 >= prev_end (3) -> keep. All intervals processed -> return 1.",
        array: {
          label: "Kept: [1,2], [2,3], [3,4]",
          cells: ["[1,2]", "[2,3]", "X", "[3,4]"],
          highlights: [0, 1, 3],
          pointers: [{ index: 3, label: "keep" }],
        },
        state: [
          { label: "prev_end", value: "4" },
          { label: "Return", value: "1" },
        ],
        callout: "Classic interval scheduling greedy: O(n log n) sort + O(n) pass.",
      },
    ],
  },

  // 13. Path Sum III (#437)
  437: {
    leetcodeId: 437,
    description:
      "Given the root of a binary tree and an integer targetSum, return the number of downward paths where the sum of the node values along the path equals targetSum. A path does not need to start at the root or end at a leaf, but must go strictly downward (parent to child).",
    examples: [
      {
        input: "root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8",
        output: "3",
        explanation: "Three downward paths sum to 8: 5->3, 5->2->1, and -3->11.",
      },
      {
        input: "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
        output: "3",
        explanation: "Three downward paths sum to 22.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 1000].",
      "-10^9 <= Node.val <= 10^9",
      "-1000 <= targetSum <= 1000",
    ],
    analogy: {
      title: "Checking Altitude Milestones Along Every Mountain Trail",
      story:
        "As you hike down a branching mountain trail from the summit, you record your cumulative elevation change at every marker in a notebook. At any spot with total sum curr, any earlier marker on your current trail with elevation curr - targetSum means the segment between that marker and here climbed exactly targetSum! When you backtrack up a branch to try another fork, erase the current marker from your notebook so sibling branches don't see it.",
      mapping: [
        { concept: "prefix_counts[curr - targetSum]", realWorld: "Earlier markers on the current trail forming a valid segment" },
        { concept: "prefix_counts[0] = 1", realWorld: "Starting baseline at the summit (paths starting from root)" },
        { concept: "prefix_counts[curr] -= 1 on backtrack", realWorld: "Erasing a marker before switching to a sibling branch" },
      ],
    },
    simpleSolution: {
      title: "Double DFS (Start a Fresh Sum From Every Node)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(h)",
      intuition:
        "For every node in the tree, run a helper DFS downward to count all paths starting at that node that equal targetSum.",
      code: `def pathSum(root, targetSum: int) -> int:
    def count_from(node, rem: int) -> int:
        if not node:
            return 0
        hit = 1 if node.val == rem else 0
        return hit + count_from(node.left, rem - node.val) + count_from(node.right, rem - node.val)

    if not root:
        return 0
    return count_from(root, targetSum) + pathSum(root.left, targetSum) + pathSum(root.right, targetSum)`,
    },
    optimalSolution: {
      title: "Optimal Prefix Sum HashMap + Backtracking DFS",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Just like Subarray Sum Equals K, maintain a frequency map of root-to-current prefix sums along the active DFS path. At each node, add prefix[curr - targetSum] to the answer, recurse into children, and decrement prefix[curr] upon backtracking.",
      code: `from collections import defaultdict

def pathSum(root, targetSum: int) -> int:
    prefix = defaultdict(int)
    prefix[0] = 1

    def dfs(node, curr: int) -> int:
        if not node:
            return 0
        curr += node.val
        count = prefix[curr - targetSum]
        prefix[curr] += 1
        count += dfs(node.left, curr) + dfs(node.right, curr)
        prefix[curr] -= 1
        return count

    return dfs(root, 0)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start DFS at root (10), target = 8",
        explanation: "prefix = {0: 1}. Visit 10: curr = 10, look up 10 - 8 = 2 (0 hits). Record prefix[10] = 1.",
        graph: {
          label: "Tree (targetSum = 8)",
          nodes: [
            { id: "10", label: "10", x: 150, y: 20, highlight: true },
            { id: "5", label: "5", x: 90, y: 75 },
            { id: "-3", label: "-3", x: 210, y: 75 },
            { id: "3", label: "3", x: 55, y: 130 },
            { id: "2", label: "2", x: 125, y: 130 },
            { id: "11", label: "11", x: 245, y: 130 },
          ],
          edges: [
            { from: "10", to: "5", directed: true },
            { from: "10", to: "-3", directed: true },
            { from: "5", to: "3", directed: true },
            { from: "5", to: "2", directed: true },
            { from: "-3", to: "11", directed: true },
          ],
        },
        state: [
          { label: "curr", value: "10" },
          { label: "prefix", value: "{ 0:1, 10:1 }" },
          { label: "count", value: "0" },
        ],
        callout: "Seed prefix[0] = 1 so root-starting paths are counted.",
      },
      {
        title: "Step 2: Descend 10 -> 5 -> 3 (Hit!)",
        explanation: "At 5: curr = 15. At 3: curr = 18. Look up 18 - 8 = 10 -> prefix[10] = 1! Found path 5->3.",
        graph: {
          label: "Path 10 -> 5 -> 3 (prefix 18 - 10 = 8)",
          nodes: [
            { id: "10", label: "10", x: 150, y: 20, highlight: true },
            { id: "5", label: "5", x: 90, y: 75, highlight: true },
            { id: "-3", label: "-3", x: 210, y: 75 },
            { id: "3", label: "3", x: 55, y: 130, highlight: true },
            { id: "2", label: "2", x: 125, y: 130 },
            { id: "11", label: "11", x: 245, y: 130 },
          ],
          edges: [
            { from: "10", to: "5", directed: true },
            { from: "10", to: "-3", directed: true },
            { from: "5", to: "3", directed: true },
            { from: "5", to: "2", directed: true },
            { from: "-3", to: "11", directed: true },
          ],
        },
        state: [
          { label: "curr", value: "18" },
          { label: "curr - 8", value: "10 (in prefix!)" },
          { label: "count", value: "1" },
        ],
        callout: "Subpath sum = curr - earlier_prefix = 18 - 10 = 8.",
      },
      {
        title: "Step 3: Backtrack & explore right subtree (-3 -> 11)",
        explanation: "Backtracking removes 3, 2, 5 from prefix. Visiting -3 (curr=7) -> 11 (curr=18): 18 - 8 = 10 hits again!",
        graph: {
          label: "Right branch: 10 -> -3 -> 11",
          nodes: [
            { id: "10", label: "10", x: 150, y: 20, highlight: true },
            { id: "5", label: "5", x: 90, y: 75 },
            { id: "-3", label: "-3", x: 210, y: 75, highlight: true },
            { id: "3", label: "3", x: 55, y: 130 },
            { id: "2", label: "2", x: 125, y: 130 },
            { id: "11", label: "11", x: 245, y: 130, highlight: true },
          ],
          edges: [
            { from: "10", to: "5", directed: true },
            { from: "10", to: "-3", directed: true },
            { from: "5", to: "3", directed: true },
            { from: "5", to: "2", directed: true },
            { from: "-3", to: "11", directed: true },
          ],
        },
        state: [
          { label: "prefix", value: "{ 0:1, 10:1, 7:1 }" },
          { label: "Hit", value: "-3 -> 11 sums to 8" },
          { label: "Time", value: "O(n) single traversal" },
        ],
        callout: "Always decrement prefix[curr] on exit to keep sibling branches isolated.",
      },
    ],
  },

  // 14. Delete Node in a BST (#450)
  450: {
    leetcodeId: 450,
    description:
      "Given a root node reference of a Binary Search Tree and a key, delete the node with the given key in the BST and return the (possibly updated) root node reference.",
    examples: [
      {
        input: "root = [5,3,6,2,4,null,7], key = 3",
        output: "[5,4,6,2,null,null,7]",
        explanation: "Node 3 has two children (2 and 4); replacing 3 with its inorder successor 4 preserves BST order.",
      },
      {
        input: "root = [5,3,6,2,4,null,7], key = 0",
        output: "[5,3,6,2,4,null,7]",
        explanation: "Key 0 is not present, so the tree is unchanged.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 10^4].",
      "-10^5 <= Node.val <= 10^5, all values are unique.",
      "-10^5 <= key <= 10^5",
    ],
    analogy: {
      title: "Replacing a Manager in a Sorted Org Chart",
      story:
        "If an employee with no reports leaves, just vacate the seat. If they have one direct report, promote that report straight up. If they manage both a left (lower-ranked) and right (higher-ranked) team, promote the lowest-ranked person from their right team (the inorder successor)—they are guaranteed to outrank everyone on the left and rank below everyone remaining on the right.",
      mapping: [
        { concept: "0 or 1 child", realWorld: "Return None or promote the single remaining child directly" },
        { concept: "Inorder successor (leftmost in right subtree)", realWorld: "Smallest value strictly larger than the deleted node" },
        { concept: "Copy successor.val, then delete successor", realWorld: "Swapping the manager's badge and vacating the successor's old leaf slot" },
      ],
    },
    simpleSolution: {
      title: "Inorder Flatten + Rebuild Balanced BST",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Collect all node values via inorder traversal, remove key from the sorted list, and rebuild a BST from the remaining sorted values. Works, but wastes O(n) time instead of O(h).",
      code: `def deleteNode(root, key: int):
    vals = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        if node.val != key:
            vals.append(node.val)
        inorder(node.right)

    def build(lo: int, hi: int):
        if lo > hi:
            return None
        mid = (lo + hi) // 2
        node = TreeNode(vals[mid])
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node

    inorder(root)
    return build(0, len(vals) - 1)`,
    },
    optimalSolution: {
      title: "Optimal Recursive BST Deletion (3 Cases)",
      language: "python",
      timeComplexity: "O(h)",
      spaceComplexity: "O(h)",
      intuition:
        "Search down the BST in O(h). When key == root.val: if one child is missing, return the other child; if both exist, find the minimum node in root.right, copy its value into root, and recursively delete that successor from root.right.",
      code: `def deleteNode(root, key: int):
    if not root:
        return None
    if key < root.val:
        root.left = deleteNode(root.left, key)
    elif key > root.val:
        root.right = deleteNode(root.right, key)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left
        succ = root.right
        while succ.left:
            succ = succ.left
        root.val = succ.val
        root.right = deleteNode(root.right, succ.val)
    return root`,
    },
    diagramSteps: [
      {
        title: "Step 1: Search BST for key = 3",
        explanation: "Start at 5: 3 < 5 -> go left. Found target node 3, which has TWO children (2 and 4).",
        graph: {
          label: "BST before deleting 3",
          nodes: [
            { id: "5", label: "5", x: 150, y: 20 },
            { id: "3", label: "3 (del)", x: 90, y: 75, highlight: true },
            { id: "6", label: "6", x: 210, y: 75 },
            { id: "2", label: "2", x: 55, y: 130 },
            { id: "4", label: "4", x: 125, y: 130 },
            { id: "7", label: "7", x: 245, y: 130 },
          ],
          edges: [
            { from: "5", to: "3", directed: true },
            { from: "5", to: "6", directed: true },
            { from: "3", to: "2", directed: true },
            { from: "3", to: "4", directed: true },
            { from: "6", to: "7", directed: true },
          ],
        },
        state: [
          { label: "Target", value: "3 (has left=2, right=4)" },
          { label: "Action", value: "Find inorder successor in right subtree" },
        ],
        callout: "Two-child deletion uses the leftmost node in the right subtree.",
      },
      {
        title: "Step 2: Copy inorder successor (4) into node 3",
        explanation: "Smallest node in 3.right is 4. Overwrite node 3's value with 4, then delete duplicate 4 from right subtree.",
        graph: {
          label: "Copy successor 4 -> delete old 4",
          nodes: [
            { id: "5", label: "5", x: 150, y: 20 },
            { id: "3", label: "4*", x: 90, y: 75, highlight: true },
            { id: "6", label: "6", x: 210, y: 75 },
            { id: "2", label: "2", x: 55, y: 130 },
            { id: "4", label: "4 (rm)", x: 125, y: 130, highlight: true },
            { id: "7", label: "7", x: 245, y: 130 },
          ],
          edges: [
            { from: "5", to: "3", directed: true },
            { from: "5", to: "6", directed: true },
            { from: "3", to: "2", directed: true },
            { from: "3", to: "4", directed: true },
            { from: "6", to: "7", directed: true },
          ],
        },
        state: [
          { label: "Successor", value: "4" },
          { label: "Delete old 4", value: "Leaf -> returns None" },
        ],
        callout: "The successor has no left child, so deleting it is always Case 1 or 2.",
      },
      {
        title: "Step 3: Valid BST restored in O(h)",
        explanation: "Inorder traversal is now [2, 4, 5, 6, 7] — strictly sorted!",
        graph: {
          label: "Final BST",
          nodes: [
            { id: "5", label: "5", x: 150, y: 20 },
            { id: "4", label: "4", x: 90, y: 75, highlight: true },
            { id: "6", label: "6", x: 210, y: 75 },
            { id: "2", label: "2", x: 55, y: 130 },
            { id: "7", label: "7", x: 245, y: 130 },
          ],
          edges: [
            { from: "5", to: "4", directed: true },
            { from: "5", to: "6", directed: true },
            { from: "4", to: "2", directed: true },
            { from: "6", to: "7", directed: true },
          ],
        },
        state: [
          { label: "Inorder", value: "[2, 4, 5, 6, 7]" },
          { label: "Time", value: "O(h) (O(log n) balanced)" },
        ],
        callout: "Only one root-to-leaf path is ever traversed.",
      },
    ],
  },

  // 15. Minimum Number of Arrows to Burst Balloons (#452)
  452: {
    leetcodeId: 452,
    description:
      "Balloons are taped on a flat wall represented as horizontal intervals points[i] = [x_start, x_end]. An arrow shot vertically at x bursts every balloon with x_start <= x <= x_end. Return the minimum number of arrows needed to burst all balloons.",
    examples: [
      {
        input: "points = [[10,16],[2,8],[1,6],[7,12]]",
        output: "2",
        explanation: "Shoot at x = 6 (bursts [2,8] and [1,6]) and x = 11 (bursts [10,16] and [7,12]).",
      },
      {
        input: "points = [[1,2],[3,4],[5,6],[7,8]]",
        output: "4",
        explanation: "No balloons overlap, so each requires its own arrow.",
      },
    ],
    constraints: [
      "1 <= points.length <= 10^5",
      "points[i].length == 2",
      "-2^31 <= x_start < x_end <= 2^31 - 1",
    ],
    analogy: {
      title: "Pinning Overlapping Sticky Notes at the Rightmost Edge of the First Note",
      story:
        "You want to pin all sticky notes on a bulletin board using as few thumbtacks as possible. Look at the note whose right edge ends earliest—you MUST put a tack somewhere on it, and placing the tack right at its rightmost edge maximizes your chance of piercing other notes that start nearby. Every note pierced by that tack is done; repeat for the next unpierced note.",
      mapping: [
        { concept: "Sort by x_end ascending", realWorld: "Finding the balloon that ends earliest" },
        { concept: "arrow_x = first x_end", realWorld: "Shooting at the rightmost valid edge of the earliest-ending balloon" },
        { concept: "start > arrow_x", realWorld: "Balloon missed by current arrow -> fire a new arrow at its end" },
      ],
    },
    simpleSolution: {
      title: "Sort by Start Time + Track Shrinking Overlap Window",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(1) extra",
      intuition:
        "Sort by start position and maintain the active intersection [cur_start, cur_end]. If the next balloon overlaps, shrink cur_end = min(cur_end, end); otherwise fire a new arrow.",
      code: `def findMinArrowShots(points: list[list[int]]) -> int:
    points.sort()
    arrows = 1
    cur_end = points[0][1]
    for start, end in points[1:]:
        if start <= cur_end:
            cur_end = min(cur_end, end)
        else:
            arrows += 1
            cur_end = end
    return arrows`,
    },
    optimalSolution: {
      title: "Optimal Greedy Earliest-End Arrow Placement",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(1) extra",
      intuition:
        "Sort balloons by x_end ascending. Shoot the first arrow at points[0][1]. Any subsequent balloon with start <= arrow_x is already burst; whenever start > arrow_x, increment arrows and set arrow_x = end.",
      code: `def findMinArrowShots(points: list[list[int]]) -> int:
    points.sort(key=lambda p: p[1])
    arrows = 1
    arrow_x = points[0][1]

    for start, end in points[1:]:
        if start > arrow_x:
            arrows += 1
            arrow_x = end

    return arrows`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort balloons by end coordinate",
        explanation: "Sorted order: [1,6], [2,8], [7,12], [10,16]. Fire Arrow #1 at x = 6.",
        array: {
          label: "Sorted by x_end",
          cells: ["[1,6]", "[2,8]", "[7,12]", "[10,16]"],
          highlights: [0],
          pointers: [{ index: 0, label: "x=6" }],
        },
        state: [
          { label: "arrows", value: "1" },
          { label: "arrow_x", value: "6" },
        ],
        callout: "Shooting at x = 6 bursts [1,6] at its rightmost possible point.",
      },
      {
        title: "Step 2: Check [2,8] -> burst by x = 6!",
        explanation: "start = 2 <= arrow_x (6), so Arrow #1 bursts [2,8] for free. No new arrow needed.",
        array: {
          label: "Arrow #1 at x = 6",
          cells: ["[1,6]", "[2,8]", "[7,12]", "[10,16]"],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "burst" }],
        },
        state: [
          { label: "check", value: "2 <= 6 (hit!)" },
          { label: "arrows", value: "1" },
        ],
        callout: "Both [1,6] and [2,8] share coordinate x = 6.",
      },
      {
        title: "Step 3: [7,12] misses x = 6 -> fire Arrow #2 at x = 12",
        explanation: "7 > 6, so fire Arrow #2 at x = 12. Next [10,16] has 10 <= 12 -> burst too! Return 2.",
        array: {
          label: "Arrow #2 at x = 12",
          cells: ["[1,6]", "[2,8]", "[7,12]", "[10,16]"],
          window: [2, 3],
          highlights: [2, 3],
          pointers: [{ index: 2, label: "x=12" }],
        },
        state: [
          { label: "arrows", value: "2" },
          { label: "Return", value: "2" },
        ],
        callout: "Note: unlike #435, touching endpoints (start == arrow_x) DO overlap here.",
      },
    ],
  },

  // 16. Island Perimeter (#463)
  463: {
    leetcodeId: 463,
    description:
      "You are given a row x col grid where grid[i][j] = 1 represents land and 0 represents water. There is exactly one island (connected 4-directionally) with no lakes inside. Return the perimeter of the island.",
    examples: [
      {
        input: "grid = [[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]",
        output: "16",
        explanation: "The 7 land cells have 16 exposed edges touching water or the grid boundary.",
      },
      {
        input: "grid = [[1]]",
        output: "4",
        explanation: "A single land square has 4 exposed sides.",
      },
    ],
    constraints: [
      "row == grid.length, col == grid[i].length",
      "1 <= row, col <= 100",
      "grid[i][j] is 0 or 1; there is exactly one island.",
    ],
    analogy: {
      title: "Counting Fence Panels Around Adjacent Garden Plots",
      story:
        "Every square garden plot starts with 4 fence panels around it. Whenever two plots sit side-by-side, the wall between them is shared and disappears from both plots—removing 2 fence panels from the total! Scan row by row: add 4 for each plot, and subtract 2 whenever there is a plot directly above it or directly to its left.",
      mapping: [
        { concept: "perimeter += 4", realWorld: "Every land square starts with 4 outer sides" },
        { concept: "if r > 0 and grid[r-1][c] == 1: -= 2", realWorld: "Removing both touching edges with the plot above" },
        { concept: "if c > 0 and grid[r][c-1] == 1: -= 2", realWorld: "Removing both touching edges with the plot to the left" },
      ],
    },
    simpleSolution: {
      title: "DFS From First Land Cell Counting Water Boundaries",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Find any land cell and run DFS. Every step that goes out of bounds or hits water (0) contributes +1 to the perimeter.",
      code: `def islandPerimeter(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    visited = set()

    def dfs(r: int, c: int) -> int:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == 0:
            return 1
        if (r, c) in visited:
            return 0
        visited.add((r, c))
        return dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                return dfs(r, c)
    return 0`,
    },
    optimalSolution: {
      title: "Optimal O(1)-Space Single-Pass Edge Subtraction",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(1)",
      intuition:
        "Iterate over the grid once. Each land cell adds 4 edges; subtract 2 for each shared edge with an already-visited UP or LEFT land neighbor so no visited set or recursion stack is needed.",
      code: `def islandPerimeter(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    perim = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                perim += 4
                if r > 0 and grid[r - 1][c] == 1:
                    perim -= 2
                if c > 0 and grid[r][c - 1] == 1:
                    perim -= 2
    return perim`,
    },
    diagramSteps: [
      {
        title: "Step 1: Row 0 — first land cell at (0,1)",
        explanation: "On a 2x3 grid [[0,1,0],[1,1,1]]: (0,1) has no UP or LEFT land neighbor -> perim = +4.",
        grid: {
          label: "Row 0 scan",
          rows: [
            [".", "1", "."],
            ["1", "1", "1"],
          ],
          active: [0, 1],
          highlights: [[0, 1]],
          legend: [
            { symbol: "1", meaning: "Land" },
            { symbol: ".", meaning: "Water" },
          ],
        },
        state: [
          { label: "Cell", value: "(0, 1)" },
          { label: "Delta", value: "+4 (0 shared)" },
          { label: "perim", value: "4" },
        ],
        callout: "Every land cell begins by contributing 4 sides.",
      },
      {
        title: "Step 2: Row 1 — (1,0) and (1,1)",
        explanation: "(1,0) adds +4 (perim=8). (1,1) adds +4, shares UP (0,1) (-2) and LEFT (1,0) (-2) -> net 0 (perim=8).",
        grid: {
          label: "Shared UP & LEFT edges at (1,1)",
          rows: [
            [".", "1", "."],
            ["1", "1*", "1"],
          ],
          active: [1, 1],
          highlights: [
            [0, 1],
            [1, 0],
            [1, 1],
          ],
        },
        state: [
          { label: "Cell (1,1)", value: "+4 - 2(up) - 2(left) = +0" },
          { label: "perim", value: "8" },
        ],
        callout: "Only checking UP and LEFT ensures every shared wall is subtracted exactly once.",
      },
      {
        title: "Step 3: Last land cell (1,2) -> total perimeter = 10",
        explanation: "(1,2) adds +4 and shares LEFT (1,1) (-2) -> +2. Final perimeter = 8 + 2 = 10.",
        grid: {
          label: "Complete Scan",
          rows: [
            [".", "1", "."],
            ["1", "1", "1*"],
          ],
          highlights: [[1, 2]],
        },
        state: [
          { label: "Cell (1,2)", value: "+4 - 2(left) = +2" },
          { label: "Return", value: "10" },
        ],
        callout: "O(m * n) time with O(1) extra memory—no DFS stack or visited set.",
      },
    ],
  },

  // 17. Target Sum (#494)
  494: {
    leetcodeId: 494,
    description:
      "You are given an integer array nums and an integer target. Build an expression by placing either '+' or '-' before each integer in nums and concatenating them. Return the number of different expressions that evaluate to target.",
    examples: [
      {
        input: "nums = [1, 1, 1, 1, 1], target = 3",
        output: "5",
        explanation: "There are 5 ways to assign four '+' and one '-' to sum to 3.",
      },
      {
        input: "nums = [1], target = 1",
        output: "1",
        explanation: "Only '+1' evaluates to 1.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 20",
      "0 <= nums[i] <= 1000",
      "0 <= sum(nums) <= 1000, -1000 <= target <= 1000",
    ],
    analogy: {
      title: "Splitting Coins Into a Plus Bucket and a Minus Bucket",
      story:
        "Assigning '+' or '-' to every number splits the array into two subsets: P (pluses) and N (minuses). Since P - N = target and P + N = total, adding those two equations gives 2*P = total + target, so P = (total + target) / 2! The problem instantly transforms into counting subsets that sum to P—classic 0/1 Knapsack.",
      mapping: [
        { concept: "P = (total + target) // 2", realWorld: "Exact sum required in the '+' bucket" },
        { concept: "(total + target) % 2 != 0 -> 0", realWorld: "Impossible parity means zero valid sign assignments" },
        { concept: "dp[s] += dp[s - num] (reverse loop)", realWorld: "Counting 0/1 subsets forming sum P" },
      ],
    },
    simpleSolution: {
      title: "Top-Down DFS With Memoization",
      language: "python",
      timeComplexity: "O(n * total)",
      spaceComplexity: "O(n * total)",
      intuition:
        "At each index i, branch on adding +nums[i] or -nums[i] and memoize (i, curr_sum).",
      code: `from functools import lru_cache

def findTargetSumWays(nums: list[int], target: int) -> int:
    @lru_cache(None)
    def dfs(i: int, curr: int) -> int:
        if i == len(nums):
            return 1 if curr == target else 0
        return dfs(i + 1, curr + nums[i]) + dfs(i + 1, curr - nums[i])

    return dfs(0, 0)`,
    },
    optimalSolution: {
      title: "Optimal 1D Subset-Sum 0/1 Knapsack DP",
      language: "python",
      timeComplexity: "O(n * P)",
      spaceComplexity: "O(P)",
      intuition:
        "Convert to counting subsets summing to P = (sum(nums) + target) // 2. If total < abs(target) or (total + target) is odd, return 0. Otherwise run 1D 0/1 knapsack counting DP.",
      code: `def findTargetSumWays(nums: list[int], target: int) -> int:
    total = sum(nums)
    if abs(target) > total or (total + target) % 2 != 0:
        return 0

    P = (total + target) // 2
    dp = [0] * (P + 1)
    dp[0] = 1

    for num in nums:
        for s in range(P, num - 1, -1):
            dp[s] += dp[s - num]

    return dp[P]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Reduce to Subset Sum P = 4",
        explanation: "For nums = [1, 1, 1, 1, 1], target = 3: total = 5 -> P = (5 + 3) // 2 = 4. Init dp[0] = 1.",
        array: {
          label: "dp[0..4] (initial)",
          cells: [1, 0, 0, 0, 0],
          highlights: [0],
        },
        state: [
          { label: "P", value: "(5 + 3) // 2 = 4" },
          { label: "dp", value: "[1, 0, 0, 0, 0]" },
        ],
        callout: "Every subset summing to 4 uniquely defines a valid +/- assignment.",
      },
      {
        title: "Step 2: After processing three 1s",
        explanation: "Each num = 1 updates dp[s] += dp[s-1] right-to-left (Pascal's triangle rows!).",
        array: {
          label: "dp[0..4] after [1, 1, 1]",
          cells: [1, 3, 3, 1, 0],
          highlights: [1, 2, 3],
        },
        state: [
          { label: "Items seen", value: "3 ones" },
          { label: "dp", value: "[1, 3, 3, 1, 0]" },
        ],
        callout: "Notice dp[s] counts ways to pick s ones out of 3.",
      },
      {
        title: "Step 3: After all five 1s -> dp[4] = 5",
        explanation: "4th one gives [1, 4, 6, 4, 1]; 5th one gives [1, 5, 10, 10, 5]. Return dp[4] = 5!",
        array: {
          label: "dp[0..4] (Final)",
          cells: [1, 5, 10, 10, 5],
          highlights: [4],
          pointers: [{ index: 4, label: "ans=5" }],
        },
        state: [
          { label: "dp[4]", value: "5" },
          { label: "Return", value: "5" },
        ],
        callout: "Zeros in nums are handled naturally because range(P, -1, -1) doubles dp[s].",
      },
    ],
  },

  // 18. Next Greater Element I (#496)
  496: {
    leetcodeId: 496,
    description:
      "You are given two distinct-element arrays nums1 and nums2 where nums1 is a subset of nums2. For each element in nums1, find its position in nums2 and return the first strictly greater element to its right in nums2, or -1 if none exists.",
    examples: [
      {
        input: "nums1 = [4, 1, 2], nums2 = [1, 3, 4, 2]",
        output: "[-1, 3, -1]",
        explanation: "In nums2: 4 has no greater element right (-1), 1 -> 3, 2 -> -1.",
      },
      {
        input: "nums1 = [2, 4], nums2 = [1, 2, 3, 4]",
        output: "[3, -1]",
        explanation: "In nums2: 2's next greater is 3, and 4 has none (-1).",
      },
    ],
    constraints: [
      "1 <= nums1.length <= nums2.length <= 1000",
      "0 <= nums1[i], nums2[i] <= 10^4",
      "All integers in nums1 and nums2 are unique.",
    ],
    analogy: {
      title: "People Waiting in Line for the First Taller Person to Walk By",
      story:
        "People stand in a waiting room (a monotonic decreasing stack) waiting to meet someone taller than themselves. Each time a new person arrives from nums2, anyone in the waiting room who is shorter than the newcomer immediately gets matched to them and leaves! Anyone left in the room at the end never saw someone taller, so their answer is -1.",
      mapping: [
        { concept: "Monotonic decreasing stack", realWorld: "Waiting room of elements still looking for a taller newcomer" },
        { concept: "while stack and stack[-1] < x", realWorld: "Matching all shorter waiting elements to newcomer x" },
        { concept: "next_greater[val] = x", realWorld: "O(1) lookup table for answering nums1 queries" },
      ],
    },
    simpleSolution: {
      title: "Scan Right in nums2 for Each Query",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(1) extra",
      intuition:
        "For each x in nums1, locate x in nums2 and scan right until a value > x is found (or append -1).",
      code: `def nextGreaterElement(nums1: list[int], nums2: list[int]) -> list[int]:
    res = []
    for x in nums1:
        idx = nums2.index(x)
        found = -1
        for j in range(idx + 1, len(nums2)):
            if nums2[j] > x:
                found = nums2[j]
                break
        res.append(found)
    return res`,
    },
    optimalSolution: {
      title: "Optimal Monotonic Decreasing Stack + HashMap",
      language: "python",
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(n)",
      intuition:
        "Process nums2 once with a decreasing stack. Whenever num > stack[-1], pop and record next_greater[popped] = num. Finally map each x in nums1 via next_greater.get(x, -1).",
      code: `def nextGreaterElement(nums1: list[int], nums2: list[int]) -> list[int]:
    next_greater = {}
    stack = []

    for num in nums2:
        while stack and stack[-1] < num:
            next_greater[stack.pop()] = num
        stack.append(num)

    return [next_greater.get(x, -1) for x in nums1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Push 1, then 3 pops 1",
        explanation: "nums2 = [1, 3, 4, 2]. Push 1. At 3: 3 > 1, so pop 1 and record 1 -> 3. Push 3.",
        array: {
          label: "nums2",
          cells: [1, 3, 4, 2],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "num=3" }],
        },
        state: [
          { label: "stack", value: "[3]" },
          { label: "next_greater", value: "{ 1: 3 }" },
        ],
        callout: "Every element is pushed once and popped at most once -> O(n).",
      },
      {
        title: "Step 2: 4 pops 3, then 2 is pushed",
        explanation: "At 4: 4 > 3 -> pop 3, record 3 -> 4, push 4. At 2: 2 < 4 -> push 2 without popping.",
        array: {
          label: "nums2",
          cells: [1, 3, 4, 2],
          highlights: [2, 3],
          pointers: [{ index: 3, label: "num=2" }],
        },
        state: [
          { label: "stack", value: "[4, 2]" },
          { label: "next_greater", value: "{ 1: 3, 3: 4 }" },
        ],
        callout: "Stack stays strictly decreasing: [4, 2].",
      },
      {
        title: "Step 3: Answer nums1 = [4, 1, 2] in O(1) each",
        explanation: "4 -> -1 (still in stack), 1 -> 3, 2 -> -1. Return [-1, 3, -1].",
        array: {
          label: "Result for nums1 = [4, 1, 2]",
          cells: [-1, 3, -1],
          highlights: [1],
        },
        state: [
          { label: "Unmatched", value: "4, 2 default to -1" },
          { label: "Return", value: "[-1, 3, -1]" },
        ],
        callout: "Linear O(m + n) time overall.",
      },
    ],
  },

  // 19. Next Greater Element II (#503)
  503: {
    leetcodeId: 503,
    description:
      "Given a circular integer array nums (the next element of nums[n - 1] is nums[0]), return the next strictly greater number for every element in nums, or -1 if it does not exist.",
    examples: [
      {
        input: "nums = [1, 2, 1]",
        output: "[2, -1, 2]",
        explanation: "First 1 -> 2; 2 has no greater element -> -1; last 1 wraps around to 2.",
      },
      {
        input: "nums = [1, 2, 3, 4, 3]",
        output: "[2, 3, 4, -1, 4]",
        explanation: "Last element 3 wraps around and finds 4 as its next greater element.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
    ],
    analogy: {
      title: "Running Two Laps Around a Circular Track",
      story:
        "If runners stand in a circle looking clockwise for the first taller runner, the person at the end of the line needs to look past the finish line back to the start. Instead of copying the array, simply walk around the track twice using index i % n! On lap 1 you add runners to the waiting stack; on lap 2 you only let newcomers resolve whoever is still waiting.",
      mapping: [
        { concept: "for i in range(2 * n)", realWorld: "Simulating a circular array via two virtual laps without copying" },
        { concept: "idx = i % n", realWorld: "Wrapping back to the beginning on lap 2" },
        { concept: "Store indices on stack", realWorld: "Handling duplicate values cleanly by index" },
      ],
    },
    simpleSolution: {
      title: "Circular Scan From Every Index",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1) extra",
      intuition:
        "For each index i, check (i + 1) % n, (i + 2) % n, ... up to n - 1 steps until a larger element is found.",
      code: `def nextGreaterElements(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [-1] * n
    for i in range(n):
        for step in range(1, n):
            cand = nums[(i + step) % n]
            if cand > nums[i]:
                res[i] = cand
                break
    return res`,
    },
    optimalSolution: {
      title: "Optimal Two-Pass Circular Monotonic Stack",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Loop i from 0 to 2*n - 1 using idx = i % n. Pop waiting indices whose value < nums[idx] and record res[popped] = nums[idx]. Only push idx onto the stack during the first pass (i < n).",
      code: `def nextGreaterElements(nums: list[int]) -> list[int]:
    n = len(nums)
    res = [-1] * n
    stack = []

    for i in range(2 * n):
        curr = nums[i % n]
        while stack and nums[stack[-1]] < curr:
            res[stack.pop()] = curr
        if i < n:
            stack.append(i)

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Lap 1 (i = 0, 1) on nums = [1, 2, 1]",
        explanation: "i=0: push idx 0 (val 1). i=1 (val 2): 2 > nums[0] -> res[0] = 2, pop 0, push idx 1.",
        array: {
          label: "nums (Lap 1)",
          cells: [1, 2, 1],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "i=1" }],
        },
        state: [
          { label: "stack (indices)", value: "[1]" },
          { label: "res", value: "[2, -1, -1]" },
        ],
        callout: "Store indices (not values) because nums can have duplicates.",
      },
      {
        title: "Step 2: End of Lap 1 (i = 2, val = 1)",
        explanation: "1 < nums[1] (2), so push idx 2 onto stack. Lap 1 finishes with stack = [1, 2].",
        array: {
          label: "nums (End of Lap 1)",
          cells: [1, 2, 1],
          highlights: [2],
          pointers: [{ index: 2, label: "i=2" }],
        },
        state: [
          { label: "stack (indices)", value: "[1, 2]" },
          { label: "res", value: "[2, -1, -1]" },
        ],
        callout: "Idx 2 (val 1) now needs wrap-around from Lap 2.",
      },
      {
        title: "Step 3: Lap 2 (i = 3..5) resolves idx 2 -> return [2, -1, 2]",
        explanation: "i=3 (val 1): nothing popped. i=4 (idx 1, val 2): 2 > nums[2] (1) -> res[2] = 2! Idx 1 remains -1.",
        array: {
          label: "res (Final)",
          cells: [2, -1, 2],
          highlights: [0, 2],
        },
        state: [
          { label: "stack (indices)", value: "[1] (global max)" },
          { label: "Return", value: "[2, -1, 2]" },
        ],
        callout: "Only pushing when i < n prevents duplicate work on the second pass.",
      },
    ],
  },

  // 20. Fibonacci Number (#509)
  509: {
    leetcodeId: 509,
    description:
      "The Fibonacci numbers form a sequence such that F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n > 1. Given n, calculate F(n).",
    examples: [
      {
        input: "n = 2",
        output: "1",
        explanation: "F(2) = F(1) + F(0) = 1 + 0 = 1.",
      },
      {
        input: "n = 4",
        output: "3",
        explanation: "F(4) = F(3) + F(2) = 2 + 1 = 3.",
      },
    ],
    constraints: [
      "0 <= n <= 30",
    ],
    analogy: {
      title: "Sliding a Two-Number Notepad Forward One Step at a Time",
      story:
        "To compute the next Fibonacci number, you never need the entire history—only the last two numbers! Instead of re-calculating the same earlier numbers thousands of times in a branching tree, keep two sticky notes (prev2 and prev1), add them to get the next value, and slide the notes forward.",
      mapping: [
        { concept: "a, b = 0, 1", realWorld: "Two sticky notes holding F(i-2) and F(i-1)" },
        { concept: "a, b = b, a + b", realWorld: "Advancing both sticky notes one step forward" },
        { concept: "O(1) space", realWorld: "Discarding older values once they are no longer needed" },
      ],
    },
    simpleSolution: {
      title: "Naive Recursive Definition",
      language: "python",
      timeComplexity: "O(2^n)",
      spaceComplexity: "O(n)",
      intuition:
        "Directly translate F(n) = F(n - 1) + F(n - 2) into recursion. Clean, but recomputes overlapping subproblems exponentially many times.",
      code: `def fib(n: int) -> int:
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)`,
    },
    optimalSolution: {
      title: "Optimal Bottom-Up Iterative DP (O(1) Space)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Maintain only the two most recent Fibonacci values (a, b) and advance them n - 1 times in a single loop.",
      code: `def fib(n: int) -> int:
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize F(0) = 0 and F(1) = 1",
        explanation: "For n = 5, start our two-variable window at a = F(0) = 0, b = F(1) = 1.",
        array: {
          label: "F(0..5)",
          cells: [0, 1, "?", "?", "?", "?"],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "a" },
            { index: 1, label: "b" },
          ],
        },
        state: [
          { label: "a, b", value: "0, 1" },
          { label: "i", value: "1" },
        ],
        callout: "Only the two previous values are ever needed.",
      },
      {
        title: "Step 2: Advance through i = 2, 3, 4",
        explanation: "F(2) = 0+1 = 1; F(3) = 1+1 = 2; F(4) = 1+2 = 3. Window slides to (a=2, b=3).",
        array: {
          label: "F(0..5)",
          cells: [0, 1, 1, 2, 3, "?"],
          window: [3, 4],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "a" },
            { index: 4, label: "b" },
          ],
        },
        state: [
          { label: "a, b", value: "2, 3" },
          { label: "Next", value: "a + b = 5" },
        ],
        callout: "No redundant subproblem calls — each Fibonacci number is computed once.",
      },
      {
        title: "Step 3: Compute F(5) = 2 + 3 = 5",
        explanation: "Update a, b = 3, 5. Loop ends -> return b = 5.",
        array: {
          label: "F(0..5) (Final)",
          cells: [0, 1, 1, 2, 3, 5],
          window: [4, 5],
          highlights: [5],
          pointers: [{ index: 5, label: "b=5" }],
        },
        state: [
          { label: "Return", value: "5" },
          { label: "Complexity", value: "O(n) time, O(1) space" },
        ],
        callout: "Exponential O(2^n) recursion reduced to linear O(n) time and O(1) memory.",
      },
    ],
  },
};
