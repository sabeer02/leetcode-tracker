import type { ProblemGuide } from "./types";

export const BATCH_05_GUIDES: Record<number, ProblemGuide> = {
  // 167: Two Sum II - Input Array Is Sorted
  167: {
    leetcodeId: 167,
    description:
      "Given a 1-indexed array of integers numbers sorted in non-decreasing order, find two numbers such that they add up to a specific target number. Return the indices of the two numbers, added by one, as an integer array [index1, index2]. You may not use the same element twice, and your solution must use only constant extra space.",
    examples: [
      {
        input: "numbers = [2, 7, 11, 15], target = 9",
        output: "[1, 2]",
        explanation: "The sum of 2 and 7 is 9, so their 1-indexed positions are 1 and 2.",
      },
      {
        input: "numbers = [2, 3, 4], target = 6",
        output: "[1, 3]",
        explanation: "The sum of 2 and 4 is 6, so their 1-indexed positions are 1 and 3.",
      },
    ],
    constraints: [
      "2 <= numbers.length <= 3 * 10^4",
      "-1000 <= numbers[i] <= 1000",
      "numbers is sorted in non-decreasing order.",
      "Exactly one valid solution exists.",
    ],
    analogy: {
      title: "Balancing Weights on a Sorted Shelf",
      story:
        "Imagine picking two dumbbells from a rack arranged lightest-to-heaviest so they total an exact target weight. Put your left hand on the lightest weight and your right hand on the heaviest. If the pair is too heavy, moving the left hand right only makes it heavier, so you must step the right hand left; if the pair is too light, step the left hand right until the balance hits the target.",
      mapping: [
        { concept: "Sorted array", realWorld: "Dumbbell rack ordered from lightest to heaviest" },
        { concept: "Left & Right pointers", realWorld: "Your two hands starting at opposite ends of the rack" },
        { concept: "sum > target -> right -= 1", realWorld: "Too heavy, so swap the heavy dumbbell for a slightly lighter one" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (Check Every Pair)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Test every pair (i, j) with i < j and return [i + 1, j + 1] as soon as numbers[i] + numbers[j] equals target.",
      code: `def twoSum(numbers: list[int], target: int) -> list[int]:
    n = len(numbers)
    for i in range(n):
        for j in range(i + 1, n):
            if numbers[i] + numbers[j] == target:
                return [i + 1, j + 1]
    return []`,
    },
    optimalSolution: {
      title: "Optimal Opposite-Ends Two Pointers",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Start left at 0 and right at n - 1. Because the array is sorted, if the current sum is too large, decrement right; if too small, increment left. Each step eliminates one impossible index in O(1).",
      code: `def twoSum(numbers: list[int], target: int) -> list[int]:
    left, right = 0, len(numbers) - 1
    while left < right:
        curr = numbers[left] + numbers[right]
        if curr == target:
            return [left + 1, right + 1]
        if curr < target:
            left += 1
        else:
            right -= 1
    return []`,
    },
    diagramSteps: [
      {
        title: "Step 1: Place L and R at opposite ends",
        explanation:
          "For numbers = [2, 7, 11, 15] and target = 9, start with L = 0 (2) and R = 3 (15). Current sum is 17 > 9.",
        array: {
          label: "numbers (target = 9)",
          cells: [2, 7, 11, 15],
          highlights: [0, 3],
          pointers: [
            { index: 0, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "sum", value: "2 + 15 = 17" },
          { label: "compare", value: "17 > 9" },
          { label: "action", value: "R -= 1" },
        ],
        callout: "15 paired with even the smallest element is too large, so eliminate R = 3.",
      },
      {
        title: "Step 2: Shrink R to index 2",
        explanation:
          "Now L = 0 (2) and R = 2 (11). Current sum is 13 > 9, still too large, so move R left again.",
        array: {
          label: "numbers (target = 9)",
          cells: [2, 7, 11, 15],
          highlights: [0, 2],
          pointers: [
            { index: 0, label: "L" },
            { index: 2, label: "R" },
          ],
        },
        state: [
          { label: "sum", value: "2 + 11 = 13" },
          { label: "compare", value: "13 > 9" },
          { label: "action", value: "R -= 1" },
        ],
        callout: "Every step discards one endpoint permanently.",
      },
      {
        title: "Step 3: Exact match found at L = 0, R = 1",
        explanation:
          "Now L = 0 (2) and R = 1 (7). Sum is 9 == target. Convert to 1-indexed result [1, 2].",
        array: {
          label: "numbers (target = 9)",
          cells: [2, 7, 11, 15],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "L" },
            { index: 1, label: "R" },
          ],
        },
        state: [
          { label: "sum", value: "2 + 7 = 9" },
          { label: "compare", value: "9 == 9" },
          { label: "return", value: "[1, 2]" },
        ],
        callout: "Single pass inward -> O(n) time and O(1) extra space.",
      },
    ],
  },

  // 173: Binary Search Tree Iterator
  173: {
    leetcodeId: 173,
    description:
      "Implement the BSTIterator class that represents an iterator over the in-order traversal of a binary search tree (BST). Support next() to return the next smallest number and hasNext() to return whether a next number exists, achieving O(1) amortized time and O(h) memory where h is the tree height.",
    examples: [
      {
        input: "root = [7, 3, 15, null, null, 9, 20], calls = [next, next, hasNext, next]",
        output: "[3, 7, true, 9]",
        explanation: "In-order traversal yields 3, 7, 9, 15, 20 one element per next() call.",
      },
      {
        input: "root = [5, 2, null], calls = [hasNext, next, next, hasNext]",
        output: "[true, 2, 5, false]",
        explanation: "After returning 2 and 5, no nodes remain so hasNext() returns false.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 10^5].",
      "0 <= Node.val <= 10^6",
      "At most 10^5 calls will be made to hasNext and next.",
    ],
    analogy: {
      title: "Bookmarking Chapters in a Nested Reference Book",
      story:
        "Instead of photocopying every page of a giant encyclopedia up front, you keep a small stack of bookmarks along the left spine of the current section. Whenever you need the next smallest entry, you pull the top bookmark, read that entry, and if it has a right sub-section, slide bookmarks down its left spine.",
      mapping: [
        { concept: "Controlled stack", realWorld: "Small pile of bookmarks marking paused parent chapters" },
        { concept: "push_left(node)", realWorld: "Flipping straight to the earliest entry in the current section" },
        { concept: "O(h) space", realWorld: "Only holding one bookmark per nesting depth, never the whole book" },
      ],
    },
    simpleSolution: {
      title: "Simple Full In-Order Flatten",
      language: "python",
      timeComplexity: "O(1) next/hasNext, O(n) init",
      spaceComplexity: "O(n)",
      intuition:
        "Run a complete in-order traversal during __init__ to store all node values in a sorted list, then advance an index pointer on each next() call.",
      code: `class BSTIterator:
    def __init__(self, root):
        self.vals = []
        self.idx = 0
        self._inorder(root)

    def _inorder(self, node):
        if not node:
            return
        self._inorder(node.left)
        self.vals.append(node.val)
        self._inorder(node.right)

    def next(self) -> int:
        val = self.vals[self.idx]
        self.idx += 1
        return val

    def hasNext(self) -> bool:
        return self.idx < len(self.vals)`,
    },
    optimalSolution: {
      title: "Optimal Controlled-Stack In-Order Iterator",
      language: "python",
      timeComplexity: "O(1) amortized next, O(1) hasNext",
      spaceComplexity: "O(h)",
      intuition:
        "Simulate recursive in-order traversal lazily with an explicit stack. Push the left spine starting from root; on next(), pop the top node and push the left spine of its right child.",
      code: `class BSTIterator:
    def __init__(self, root):
        self.stack = []
        self._push_left(root)

    def _push_left(self, node):
        while node:
            self.stack.append(node)
            node = node.left

    def next(self) -> int:
        node = self.stack.pop()
        if node.right:
            self._push_left(node.right)
        return node.val

    def hasNext(self) -> bool:
        return len(self.stack) > 0`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize by pushing the left spine",
        explanation:
          "Start at root 7 and walk left to 3. The stack now holds [7, 3] with the smallest node on top.",
        graph: {
          label: "BST after __init__(7)",
          nodes: [
            { id: "7", label: "7", x: 150, y: 30, highlight: true },
            { id: "3", label: "3", x: 80, y: 95, highlight: true },
            { id: "15", label: "15", x: 220, y: 95 },
            { id: "9", label: "9", x: 180, y: 155 },
            { id: "20", label: "20", x: 260, y: 155 },
          ],
          edges: [
            { from: "7", to: "3" },
            { from: "7", to: "15" },
            { from: "15", to: "9" },
            { from: "15", to: "20" },
          ],
        },
        state: [
          { label: "stack", value: "[7, 3]" },
          { label: "top", value: "3" },
          { label: "hasNext()", value: "true" },
        ],
        callout: "Stack size never exceeds tree height h.",
      },
      {
        title: "Step 2: First next() pops 3",
        explanation:
          "Pop 3 from the stack. Node 3 has no right child, so nothing new is pushed. Return 3.",
        graph: {
          label: "After next() -> 3",
          nodes: [
            { id: "7", label: "7", x: 150, y: 30, highlight: true },
            { id: "3", label: "3", x: 80, y: 95 },
            { id: "15", label: "15", x: 220, y: 95 },
            { id: "9", label: "9", x: 180, y: 155 },
            { id: "20", label: "20", x: 260, y: 155 },
          ],
          edges: [
            { from: "7", to: "3" },
            { from: "7", to: "15" },
            { from: "15", to: "9" },
            { from: "15", to: "20" },
          ],
        },
        state: [
          { label: "returned", value: "3" },
          { label: "stack", value: "[7]" },
          { label: "hasNext()", value: "true" },
        ],
        callout: "No right subtree means O(1) immediate return.",
      },
      {
        title: "Step 3: Second next() pops 7 and pushes right subtree's left spine",
        explanation:
          "Pop 7. Its right child is 15, so push 15 and its left child 9 onto the stack. Return 7.",
        graph: {
          label: "After next() -> 7",
          nodes: [
            { id: "7", label: "7", x: 150, y: 30 },
            { id: "3", label: "3", x: 80, y: 95 },
            { id: "15", label: "15", x: 220, y: 95, highlight: true },
            { id: "9", label: "9", x: 180, y: 155, highlight: true },
            { id: "20", label: "20", x: 260, y: 155 },
          ],
          edges: [
            { from: "7", to: "3" },
            { from: "7", to: "15" },
            { from: "15", to: "9" },
            { from: "15", to: "20" },
          ],
        },
        state: [
          { label: "returned", value: "7" },
          { label: "stack", value: "[15, 9]" },
          { label: "next up", value: "9" },
        ],
        callout: "Each node is pushed once and popped once across the full traversal -> O(1) amortized.",
      },
    ],
  },

  // 188: Best Time to Buy and Sell Stock IV
  188: {
    leetcodeId: 188,
    description:
      "You are given an integer array prices where prices[i] is the price of a given stock on the ith day, and an integer k. Find the maximum profit you can achieve with at most k transactions (a buy followed by a sell). You may not hold multiple shares simultaneously.",
    examples: [
      {
        input: "k = 2, prices = [2, 4, 1]",
        output: "2",
        explanation: "Buy on day 0 (price = 2) and sell on day 1 (price = 4) for profit 2.",
      },
      {
        input: "k = 2, prices = [3, 2, 6, 5, 0, 3]",
        output: "7",
        explanation: "Buy at 2, sell at 6 (+4), then buy at 0, sell at 3 (+3) for total profit 7.",
      },
    ],
    constraints: [
      "1 <= k <= 100",
      "1 <= prices.length <= 1000",
      "0 <= prices[i] <= 1000",
    ],
    analogy: {
      title: "Limited VIP Trading Passes at a Daily Market",
      story:
        "You have k VIP passes; each pass lets you buy one item and later sell it. On every market day, for each pass number t, you track two best bank balances: the best balance if you are currently holding an item on pass t, and the best balance if you have already sold pass t. Each day's price simply updates whether buying or selling beats your previous best.",
      mapping: [
        { concept: "buy[t]", realWorld: "Best bank balance while holding a stock on pass t" },
        { concept: "sell[t]", realWorld: "Best bank balance after completing pass t" },
        { concept: "k >= n // 2 shortcut", realWorld: "Having more passes than possible trades lets you grab every upward price move" },
      ],
    },
    simpleSolution: {
      title: "Simple Top-Down Memoized Recursion",
      language: "python",
      timeComplexity: "O(n * k)",
      spaceComplexity: "O(n * k)",
      intuition:
        "Recurse on (day, transactions_left, holding). At each day, either skip or buy/sell and cache every state.",
      code: `from functools import lru_cache

def maxProfit(k: int, prices: list[int]) -> int:
    n = len(prices)

    @lru_cache(None)
    def dp(i: int, rem: int, holding: int) -> int:
        if i == n or rem == 0:
            return 0
        best = dp(i + 1, rem, holding)
        if holding:
            best = max(best, prices[i] + dp(i + 1, rem - 1, 0))
        else:
            best = max(best, -prices[i] + dp(i + 1, rem, 1))
        return best

    return dp(0, k, 0)`,
    },
    optimalSolution: {
      title: "Optimal Space-Compressed State Machine DP",
      language: "python",
      timeComplexity: "O(n * min(k, n))",
      spaceComplexity: "O(k)",
      intuition:
        "If k >= n // 2, greedily sum every positive daily gain. Otherwise maintain buy[t] and sell[t] arrays of length k + 1, updating them in one pass over prices.",
      code: `def maxProfit(k: int, prices: list[int]) -> int:
    n = len(prices)
    if n < 2 or k == 0:
        return 0
    if k >= n // 2:
        return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, n))

    buy = [-float("inf")] * (k + 1)
    sell = [0] * (k + 1)

    for price in prices:
        for t in range(1, k + 1):
            buy[t] = max(buy[t], sell[t - 1] - price)
            sell[t] = max(sell[t], buy[t] + price)

    return sell[k]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Days 0-1 (prices 3, 2) — lower entry cost",
        explanation:
          "With k = 2 and prices = [3, 2, 6, 5, 0, 3], price drops from 3 to 2, improving buy[1] from -3 to -2.",
        array: {
          label: "prices (k = 2)",
          cells: [3, 2, 6, 5, 0, 3],
          highlights: [1],
          pointers: [{ index: 1, label: "day 1" }],
        },
        state: [
          { label: "buy[1], sell[1]", value: "-2, 0" },
          { label: "buy[2], sell[2]", value: "-2, 0" },
          { label: "best profit", value: "0" },
        ],
        callout: "Buying at 2 gives a better balance (-2) than buying at 3 (-3).",
      },
      {
        title: "Step 2: Day 2 (price 6) — lock first profit",
        explanation:
          "Selling at 6 raises sell[1] to -2 + 6 = 4. Pass 2 can also inherit sell[1] = 4.",
        array: {
          label: "prices (k = 2)",
          cells: [3, 2, 6, 5, 0, 3],
          highlights: [1, 2],
          pointers: [{ index: 2, label: "day 2" }],
        },
        state: [
          { label: "buy[1], sell[1]", value: "-2, 4" },
          { label: "buy[2], sell[2]", value: "-2, 4" },
          { label: "best profit", value: "4" },
        ],
        callout: "First transaction completes: 6 - 2 = 4.",
      },
      {
        title: "Step 3: Day 4 (price 0) — reinvest profit into pass 2",
        explanation:
          "At price 0, buying for pass 2 uses sell[1] - 0 = 4, so buy[2] jumps to 4.",
        array: {
          label: "prices (k = 2)",
          cells: [3, 2, 6, 5, 0, 3],
          highlights: [4],
          pointers: [{ index: 4, label: "day 4" }],
        },
        state: [
          { label: "buy[1], sell[1]", value: "0, 4" },
          { label: "buy[2], sell[2]", value: "4, 4" },
          { label: "best profit", value: "4" },
        ],
        callout: "buy[2] = 4 means we hold a stock AND still have 4 net profit banked.",
      },
      {
        title: "Step 4: Day 5 (price 3) — finish second transaction",
        explanation:
          "Selling pass 2 at 3 gives sell[2] = 4 + 3 = 7. Return sell[2] = 7.",
        array: {
          label: "prices (k = 2)",
          cells: [3, 2, 6, 5, 0, 3],
          highlights: [4, 5],
          pointers: [{ index: 5, label: "day 5" }],
        },
        state: [
          { label: "buy[2]", value: "4" },
          { label: "sell[2]", value: "7" },
          { label: "return", value: "7" },
        ],
        callout: "Only O(k) state needed because each day depends solely on the previous day.",
      },
    ],
  },

  // 190: Reverse Bits
  190: {
    leetcodeId: 190,
    description:
      "Reverse bits of a given 32-bit unsigned integer and return the resulting 32-bit unsigned integer.",
    examples: [
      {
        input: "n = 00000010100101000001111010011100 (43261596)",
        output: "964176192 (00111001011110000010100101000000)",
        explanation: "Reversing all 32 bit positions moves bit i to bit 31 - i.",
      },
      {
        input: "n = 11111111111111111111111111111101 (4294967293)",
        output: "3221225471 (10111111111111111111111111111111)",
        explanation: "The single 0 bit at position 1 moves to position 30.",
      },
    ],
    constraints: [
      "The input is a 32-bit unsigned integer.",
      "Follow-up: optimize if called many times (e.g., byte lookup table).",
    ],
    analogy: {
      title: "Unloading a Train Car-by-Car Onto a Reverse Track",
      story:
        "Picture a 32-car train entering a switching yard. You detach the last car (lowest bit) and push it onto an empty outgoing track, shifting the outgoing train forward by one slot each time. After 32 cars, the outgoing train holds the exact same cars in completely reversed order.",
      mapping: [
        { concept: "n & 1", realWorld: "Inspecting the caboose (rightmost car) of the incoming train" },
        { concept: "res = (res << 1) | bit", realWorld: "Shifting the outgoing train left and coupling the detached car" },
        { concept: "n >>= 1", realWorld: "Advancing the incoming train to expose the next car" },
      ],
    },
    simpleSolution: {
      title: "Simple Binary String Reverse",
      language: "python",
      timeComplexity: "O(1) (fixed 32 bits)",
      spaceComplexity: "O(1)",
      intuition:
        "Format n as a zero-padded 32-character binary string, reverse the string with slicing, and parse it back in base 2.",
      code: `def reverseBits(n: int) -> int:
    bits = format(n, "032b")
    return int(bits[::-1], 2)`,
    },
    optimalSolution: {
      title: "Optimal Bit-by-Bit Shift and Accumulate",
      language: "python",
      timeComplexity: "O(1) (32 iterations)",
      spaceComplexity: "O(1)",
      intuition:
        "Repeat 32 times: shift res left by 1 to make room, OR in the lowest bit of n (n & 1), and shift n right by 1.",
      code: `def reverseBits(n: int) -> int:
    res = 0
    for _ in range(32):
        res = (res << 1) | (n & 1)
        n >>= 1
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Read lowest bit (4-bit mini example: 1011)",
        explanation:
          "To visualize cleanly, reverse 4-bit input 1011. Lowest bit is 1. Shift res left and OR 1 -> res = 0001, n becomes 0101.",
        array: {
          label: "n bits (4-bit view)",
          cells: [1, 0, 1, 1],
          highlights: [3],
          pointers: [{ index: 3, label: "n & 1" }],
        },
        state: [
          { label: "bit read", value: "1" },
          { label: "res", value: "0001" },
          { label: "remaining n", value: "0101" },
        ],
        callout: "The rightmost bit of n becomes the first bit pushed into res.",
      },
      {
        title: "Step 2: Read next bit (1)",
        explanation:
          "Lowest bit of remaining n (0101) is 1. res shifts left and appends 1 -> res = 0011, n becomes 0010.",
        array: {
          label: "n bits (4-bit view)",
          cells: [1, 0, 1, 1],
          highlights: [2],
          pointers: [{ index: 2, label: "n & 1" }],
        },
        state: [
          { label: "bit read", value: "1" },
          { label: "res", value: "0011" },
          { label: "remaining n", value: "0010" },
        ],
        callout: "Every shift moves earlier bits one position further left.",
      },
      {
        title: "Step 3: Read remaining bits (0, then 1) to finish",
        explanation:
          "Reading 0 gives res = 0110; reading the final 1 gives res = 1101, the exact bit-reversal of 1011.",
        array: {
          label: "reversed res (4-bit view)",
          cells: [1, 1, 0, 1],
          highlights: [0, 1, 2, 3],
        },
        state: [
          { label: "input", value: "1011" },
          { label: "res", value: "1101" },
          { label: "32-bit ops", value: "32 shifts -> O(1)" },
        ],
        callout: "Running the loop exactly 32 times preserves leading zeros automatically.",
      },
    ],
  },

  // 191: Number of 1 Bits
  191: {
    leetcodeId: 191,
    description:
      "Given a positive integer n, write a function that returns the number of set bits (1s) in its binary representation, also known as the Hamming weight.",
    examples: [
      {
        input: "n = 11 (binary 1011)",
        output: "3",
        explanation: "The binary representation 1011 has three set bits.",
      },
      {
        input: "n = 128 (binary 10000000)",
        output: "1",
        explanation: "Only the highest bit is 1, so the Hamming weight is 1.",
      },
    ],
    constraints: [
      "1 <= n <= 2^31 - 1",
    ],
    analogy: {
      title: "Snapping Off Only the Lit Bulbs on a Switchboard",
      story:
        "Instead of inspecting all 32 light switches one by one (including dark ones), Brian Kernighan's trick lets you jump straight to the rightmost lit bulb and turn it off in a single move. Count how many snaps it takes until the whole board is dark.",
      mapping: [
        { concept: "Set bit (1)", realWorld: "A light bulb currently switched ON" },
        { concept: "n &= (n - 1)", realWorld: "Turning off the rightmost ON bulb in one operation" },
        { concept: "Loop iterations", realWorld: "Exact count of bulbs that were lit (skips all zeros)" },
      ],
    },
    simpleSolution: {
      title: "Simple 32-Bit Right-Shift Check",
      language: "python",
      timeComplexity: "O(1) (up to 32 steps)",
      spaceComplexity: "O(1)",
      intuition:
        "Inspect the lowest bit with n & 1, add it to count, and right-shift n until n reaches 0.",
      code: `def hammingWeight(n: int) -> int:
    count = 0
    while n:
        count += n & 1
        n >>= 1
    return count`,
    },
    optimalSolution: {
      title: "Optimal Brian Kernighan's Trick (n & (n - 1))",
      language: "python",
      timeComplexity: "O(k) where k = number of 1 bits (<= 32)",
      spaceComplexity: "O(1)",
      intuition:
        "Subtracting 1 flips the lowest set bit to 0 and all trailing 0s to 1. ANDing n with n - 1 clears that lowest set bit directly, so the loop runs once per 1 bit.",
      code: `def hammingWeight(n: int) -> int:
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start with n = 11 (1011)",
        explanation:
          "Compute n & (n - 1): 1011 & 1010 = 1010. The lowest 1 bit at index 3 is cleared immediately.",
        array: {
          label: "n = 1011 (11)",
          cells: [1, 0, 1, 1],
          highlights: [3],
          pointers: [{ index: 3, label: "cleared" }],
        },
        state: [
          { label: "n & (n - 1)", value: "1011 & 1010 = 1010" },
          { label: "count", value: "1" },
        ],
        callout: "Clears the lowest set bit without touching higher bits.",
      },
      {
        title: "Step 2: Next iteration with n = 10 (1010)",
        explanation:
          "Compute 1010 & 1001 = 1000. The trailing 0 is skipped automatically and bit at index 2 clears.",
        array: {
          label: "n = 1010 (10)",
          cells: [1, 0, 1, 0],
          highlights: [2],
          pointers: [{ index: 2, label: "cleared" }],
        },
        state: [
          { label: "n & (n - 1)", value: "1010 & 1001 = 1000" },
          { label: "count", value: "2" },
        ],
        callout: "Zero bits never cost an iteration.",
      },
      {
        title: "Step 3: Final iteration with n = 8 (1000)",
        explanation:
          "Compute 1000 & 0111 = 0000. n is now 0, so the loop terminates and returns count = 3.",
        array: {
          label: "n = 1000 (8) -> 0000",
          cells: [1, 0, 0, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "cleared" }],
        },
        state: [
          { label: "n & (n - 1)", value: "1000 & 0111 = 0000" },
          { label: "count", value: "3" },
          { label: "return", value: "3" },
        ],
        callout: "Only 3 iterations for 3 set bits.",
      },
    ],
  },

  // 198: House Robber
  198: {
    leetcodeId: 198,
    description:
      "You are given an integer array nums representing the amount of money stashed at each house along a street. Adjacent houses have connected security systems that trigger an alarm if both are robbed on the same night. Return the maximum amount of money you can rob without alerting the police.",
    examples: [
      {
        input: "nums = [1, 2, 3, 1]",
        output: "4",
        explanation: "Rob house 0 (1) and house 2 (3) for total 1 + 3 = 4.",
      },
      {
        input: "nums = [2, 7, 9, 3, 1]",
        output: "12",
        explanation: "Rob houses 0, 2, and 4 for total 2 + 9 + 1 = 12.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 400",
    ],
    analogy: {
      title: "Choosing Non-Adjacent Freelance Projects",
      story:
        "You are offered one paid gig each day, but taking a gig means you must rest the next day. Walking day-by-day, you only need two numbers in your head: the best total earnings up to yesterday (if you skip today) and the best total up to two days ago (plus today's paycheck if you accept today).",
      mapping: [
        { concept: "prev1", realWorld: "Best earnings possible up through yesterday" },
        { concept: "prev2 + num", realWorld: "Best earnings two days ago plus today's gig" },
        { concept: "max(prev1, prev2 + num)", realWorld: "Optimal choice between resting or working today" },
      ],
    },
    simpleSolution: {
      title: "Simple Top-Down Memoized DP",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "At index i, either skip house i (solve i + 1) or rob house i and jump to i + 2. Memoize each index so it is solved once.",
      code: `from functools import lru_cache

def rob(nums: list[int]) -> int:
    @lru_cache(None)
    def dp(i: int) -> int:
        if i >= len(nums):
            return 0
        return max(dp(i + 1), nums[i] + dp(i + 2))

    return dp(0)`,
    },
    optimalSolution: {
      title: "Optimal O(1)-Space Rolling DP",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Each dp[i] only depends on dp[i - 1] and dp[i - 2]. Track just prev2 and prev1 while scanning left to right.",
      code: `def rob(nums: list[int]) -> int:
    prev2, prev1 = 0, 0
    for amount in nums:
        curr = max(prev1, prev2 + amount)
        prev2, prev1 = prev1, curr
    return prev1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Houses 0 and 1 (nums = [2, 7, 9, 3, 1])",
        explanation:
          "House 0 gives best = 2. At house 1 (7), max(2, 0 + 7) = 7.",
        array: {
          label: "nums",
          cells: [2, 7, 9, 3, 1],
          highlights: [1],
          pointers: [{ index: 1, label: "i=1" }],
        },
        state: [
          { label: "prev2", value: "2" },
          { label: "prev1", value: "7" },
        ],
        callout: "Taking house 1 (7) beats keeping house 0 (2).",
      },
      {
        title: "Step 2: House 2 (amount = 9)",
        explanation:
          "Compare skipping (prev1 = 7) vs robbing (prev2 + 9 = 2 + 9 = 11). Choose 11.",
        array: {
          label: "nums",
          cells: [2, 7, 9, 3, 1],
          highlights: [0, 2],
          pointers: [{ index: 2, label: "i=2" }],
        },
        state: [
          { label: "skip vs rob", value: "max(7, 2 + 9) = 11" },
          { label: "prev2, prev1", value: "7, 11" },
        ],
        callout: "Robbing houses 0 and 2 yields 11.",
      },
      {
        title: "Step 3: House 3 (amount = 3) — skip",
        explanation:
          "Compare skipping (11) vs robbing (7 + 3 = 10). Keeping 11 is better.",
        array: {
          label: "nums",
          cells: [2, 7, 9, 3, 1],
          highlights: [3],
          pointers: [{ index: 3, label: "i=3" }],
        },
        state: [
          { label: "skip vs rob", value: "max(11, 7 + 3) = 11" },
          { label: "prev2, prev1", value: "11, 11" },
        ],
        callout: "Skipping preserves the higher total of 11.",
      },
      {
        title: "Step 4: House 4 (amount = 1) — final rob",
        explanation:
          "Compare skipping (11) vs robbing (11 + 1 = 12). Return prev1 = 12.",
        array: {
          label: "nums",
          cells: [2, 7, 9, 3, 1],
          highlights: [0, 2, 4],
          pointers: [{ index: 4, label: "i=4" }],
        },
        state: [
          { label: "skip vs rob", value: "max(11, 11 + 1) = 12" },
          { label: "return", value: "12" },
        ],
        callout: "Only two variables needed -> O(n) time, O(1) space.",
      },
    ],
  },

  // 199: Binary Tree Right Side View
  199: {
    leetcodeId: 199,
    description:
      "Given the root of a binary tree, imagine yourself standing on the right side of it. Return the values of the nodes you can see ordered from top to bottom.",
    examples: [
      {
        input: "root = [1, 2, 3, null, 5, null, 4]",
        output: "[1, 3, 4]",
        explanation: "The rightmost nodes on levels 0, 1, and 2 are 1, 3, and 4.",
      },
      {
        input: "root = [1, 2, 3, 4, null, null, null, 5]",
        output: "[1, 3, 4, 5]",
        explanation: "Even though 4 and 5 sit in the left subtree, nothing stands to their right on those levels.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 100].",
      "-100 <= Node.val <= 100",
    ],
    analogy: {
      title: "City Skyline Viewed From the East",
      story:
        "Imagine looking at a multi-floor building from the right sidewalk. On every floor (tree level), only the rightmost room is visible — everything behind it on that same floor is hidden in its shadow. Sweep floor by floor and record the last room you see on each level.",
      mapping: [
        { concept: "BFS level", realWorld: "One horizontal floor of the building" },
        { concept: "Last node in level", realWorld: "The rightmost room visible from the east sidewalk" },
        { concept: "Right-first DFS", realWorld: "Scanning the rightmost silhouette first and recording the first room at each new floor" },
      ],
    },
    simpleSolution: {
      title: "Simple Right-First DFS (Track Depth)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Traverse right child before left child. The very first node visited at any new depth equals the rightmost node at that level.",
      code: `def rightSideView(root) -> list[int]:
    view = []

    def dfs(node, depth: int) -> None:
        if not node:
            return
        if depth == len(view):
            view.append(node.val)
        dfs(node.right, depth + 1)
        dfs(node.left, depth + 1)

    dfs(root, 0)
    return view`,
    },
    optimalSolution: {
      title: "Optimal Level-Order BFS (Take Last Node Per Level)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(w) where w = max tree width",
      intuition:
        "Process the tree level by level with a deque. For each level of size k, pop all k nodes left-to-right and append the last node's value to the answer.",
      code: `from collections import deque

def rightSideView(root) -> list[int]:
    if not root:
        return []
    res = []
    q = deque([root])

    while q:
        level_size = len(q)
        for i in range(level_size):
            node = q.popleft()
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
            if i == level_size - 1:
                res.append(node.val)

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Level 0 — root 1 is rightmost",
        explanation:
          "Queue starts with [1]. Level size is 1, so 1 is the last node on level 0. Enqueue children 2 and 3.",
        graph: {
          label: "Level 0",
          nodes: [
            { id: "1", label: "1", x: 150, y: 30, highlight: true },
            { id: "2", label: "2", x: 90, y: 95 },
            { id: "3", label: "3", x: 210, y: 95 },
            { id: "5", label: "5", x: 120, y: 155 },
            { id: "4", label: "4", x: 240, y: 155 },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "5" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "level", value: "[1]" },
          { label: "res", value: "[1]" },
          { label: "next queue", value: "[2, 3]" },
        ],
        callout: "Only one node at depth 0, so 1 is visible.",
      },
      {
        title: "Step 2: Level 1 — process 2 then 3",
        explanation:
          "Pop 2 (enqueue 5), then pop 3 (enqueue 4). Since 3 is last in level 1, append 3 to res.",
        graph: {
          label: "Level 1",
          nodes: [
            { id: "1", label: "1", x: 150, y: 30 },
            { id: "2", label: "2", x: 90, y: 95 },
            { id: "3", label: "3", x: 210, y: 95, highlight: true },
            { id: "5", label: "5", x: 120, y: 155 },
            { id: "4", label: "4", x: 240, y: 155 },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "5" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "level", value: "[2, 3]" },
          { label: "res", value: "[1, 3]" },
          { label: "next queue", value: "[5, 4]" },
        ],
        callout: "Node 2 is hidden behind node 3.",
      },
      {
        title: "Step 3: Level 2 — process 5 then 4",
        explanation:
          "Pop 5 and 4. Node 4 is the last node on level 2, so append 4. Queue is empty -> return [1, 3, 4].",
        graph: {
          label: "Level 2 (Done)",
          nodes: [
            { id: "1", label: "1", x: 150, y: 30, highlight: true },
            { id: "2", label: "2", x: 90, y: 95 },
            { id: "3", label: "3", x: 210, y: 95, highlight: true },
            { id: "5", label: "5", x: 120, y: 155 },
            { id: "4", label: "4", x: 240, y: 155, highlight: true },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
            { from: "2", to: "5" },
            { from: "3", to: "4" },
          ],
        },
        state: [
          { label: "level", value: "[5, 4]" },
          { label: "return", value: "[1, 3, 4]" },
        ],
        callout: "Every node is enqueued and dequeued once -> O(n) time.",
      },
    ],
  },

  // 200: Number of Islands
  200: {
    leetcodeId: 200,
    description:
      "Given an m x n 2D binary grid representing a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.",
    examples: [
      {
        input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
        output: "2",
        explanation: "The top-left 2x2 block forms one island and the bottom-right cell forms a second.",
      },
      {
        input: 'grid = [["1","0","1"],["0","1","0"],["1","0","1"]]',
        output: "5",
        explanation: "Diagonal lands are not connected, so all five '1's are separate islands.",
      },
    ],
    constraints: [
      "m == grid.length, n == grid[i].length",
      "1 <= m, n <= 300",
      'grid[i][j] is "0" or "1".',
    ],
    analogy: {
      title: "Counting Puddles by Mopping Each One Dry",
      story:
        "Imagine walking across a tiled floor looking for puddles. Every time your shoe hits wet tile, you add 1 to your puddle count and immediately mop up every connected wet tile in that puddle so you never count it twice. When you finish scanning the floor, your tally is exact.",
      mapping: [
        { concept: 'Cell == "1"', realWorld: "An uncounted wet tile" },
        { concept: "Flood-fill DFS/BFS", realWorld: "Mopping every connected wet tile belonging to the same puddle" },
        { concept: 'Mark cell = "0"', realWorld: "Drying the tile so future scans skip it" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive Flood-Fill DFS",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Scan every cell. Whenever you see '1', increment islands and recursively flood-fill all 4-connected '1's to '0'.",
      code: `def numIslands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    islands = 0

    def dfs(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":
            return
        grid[r][c] = "0"
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                dfs(r, c)
    return islands`,
    },
    optimalSolution: {
      title: "Optimal Iterative BFS (Avoids Recursion Stack Overflow)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(min(m, n))",
      intuition:
        "Use a deque to sink each discovered island iteratively, marking cells '0' when pushing so the queue holds at most O(min(m, n)) frontier cells.",
      code: `from collections import deque

def numIslands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    islands = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1":
                continue
            islands += 1
            grid[r][c] = "0"
            q = deque([(r, c)])
            while q:
                cr, cc = q.popleft()
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                        grid[nr][nc] = "0"
                        q.append((nr, nc))
    return islands`,
    },
    diagramSteps: [
      {
        title: "Step 1: Hit first land cell at (0,0)",
        explanation:
          "Scanning left-to-right finds '1' at (0,0). Increment islands = 1 and start BFS flood-fill.",
        grid: {
          label: "Grid scan",
          rows: [
            ["1", "1", "0"],
            ["1", "0", "0"],
            ["0", "0", "1"],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
          legend: [
            { symbol: "1", meaning: "Unvisited land" },
            { symbol: "0", meaning: "Water / sunk" },
          ],
        },
        state: [
          { label: "islands", value: "1" },
          { label: "queue", value: "[(0,0)]" },
        ],
        callout: "Mark (0,0) as '0' immediately on discovery.",
      },
      {
        title: "Step 2: Sink connected component #1",
        explanation:
          "BFS expands to (0,1) and (1,0), turning all three cells to '0'. Island #1 is completely cleared.",
        grid: {
          label: "After sinking island #1",
          rows: [
            ["0", "0", "0"],
            ["0", "0", "0"],
            ["0", "0", "1"],
          ],
          highlights: [
            [0, 0],
            [0, 1],
            [1, 0],
          ],
        },
        state: [
          { label: "islands", value: "1" },
          { label: "queue", value: "[]" },
        ],
        callout: "No cell in island #1 will be counted again.",
      },
      {
        title: "Step 3: Discover and sink island #2 at (2,2)",
        explanation:
          "Scan resumes and finds '1' at (2,2). Increment islands = 2, sink (2,2), and finish scan -> return 2.",
        grid: {
          label: "Scan complete",
          rows: [
            ["0", "0", "0"],
            ["0", "0", "0"],
            ["0", "0", "0"],
          ],
          active: [2, 2],
          highlights: [[2, 2]],
        },
        state: [
          { label: "islands", value: "2" },
          { label: "return", value: "2" },
        ],
        callout: "Every cell is visited at most once -> O(m * n) time.",
      },
    ],
  },

  // 207: Course Schedule
  207: {
    leetcodeId: 207,
    description:
      "There are numCourses courses labeled 0 to numCourses - 1. Given an array prerequisites where [a, b] means you must take course b before course a, return true if you can finish all courses (i.e., the dependency graph has no cycle), otherwise return false.",
    examples: [
      {
        input: "numCourses = 2, prerequisites = [[1, 0]]",
        output: "true",
        explanation: "Take course 0 first, then course 1.",
      },
      {
        input: "numCourses = 2, prerequisites = [[1, 0], [0, 1]]",
        output: "false",
        explanation: "Courses 0 and 1 depend on each other, forming a cycle.",
      },
    ],
    constraints: [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= 5000",
      "All pairs [a, b] are unique.",
    ],
    analogy: {
      title: "Unlocking College Classes With Zero Unmet Prereqs",
      story:
        "Every semester, you enroll in any class whose prerequisites you have already satisfied (in-degree 0). Finishing a class crosses it off the requirement list of downstream classes. If you eventually complete every class, graduation is possible; if leftover classes still wait on each other, there is a circular dependency.",
      mapping: [
        { concept: "Directed edge b -> a", realWorld: "Class b must be passed before taking class a" },
        { concept: "indegree[a] == 0", realWorld: "Class a has all prerequisites satisfied right now" },
        { concept: "taken == numCourses", realWorld: "Every class unlocked with no circular deadlock" },
      ],
    },
    simpleSolution: {
      title: "Simple 3-Color DFS Cycle Detection",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Mark nodes 0 = unvisited, 1 = visiting (on current recursion stack), 2 = safe. Seeing a node with state 1 means a back-edge cycle exists.",
      code: `def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    graph = [[] for _ in range(numCourses)]
    for course, pre in prerequisites:
        graph[pre].append(course)
    state = [0] * numCourses

    def has_cycle(u: int) -> bool:
        if state[u] == 1:
            return True
        if state[u] == 2:
            return False
        state[u] = 1
        for v in graph[u]:
            if has_cycle(v):
                return True
        state[u] = 2
        return False

    return not any(has_cycle(i) for i in range(numCourses))`,
    },
    optimalSolution: {
      title: "Optimal Kahn's Algorithm (BFS Topological Sort)",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Compute each course's in-degree, enqueue all 0-in-degree courses, and repeatedly pop a course to decrement its neighbors' in-degrees. All courses can be finished iff taken == numCourses.",
      code: `from collections import deque

def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    graph = [[] for _ in range(numCourses)]
    indegree = [0] * numCourses
    for course, pre in prerequisites:
        graph[pre].append(course)
        indegree[course] += 1

    q = deque(i for i in range(numCourses) if indegree[i] == 0)
    taken = 0
    while q:
        u = q.popleft()
        taken += 1
        for v in graph[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    return taken == numCourses`,
    },
    diagramSteps: [
      {
        title: "Step 1: Build DAG and seed 0-indegree queue",
        explanation:
          "Edges 0 -> 1, 0 -> 2, 1 -> 3, 2 -> 3. Only course 0 has indegree 0, so enqueue 0.",
        graph: {
          label: "Course DAG (initial)",
          nodes: [
            { id: "0", label: "0 (in=0)", x: 50, y: 90, highlight: true },
            { id: "1", label: "1 (in=1)", x: 150, y: 40 },
            { id: "2", label: "2 (in=1)", x: 150, y: 140 },
            { id: "3", label: "3 (in=2)", x: 255, y: 90 },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "queue", value: "[0]" },
          { label: "taken", value: "0" },
        ],
        callout: "Course 0 has no prerequisites and can be taken immediately.",
      },
      {
        title: "Step 2: Take course 0 -> unlock 1 and 2",
        explanation:
          "Pop 0 (taken = 1). Decrement indegrees of 1 and 2 to 0, so both enter the queue.",
        graph: {
          label: "After taking 0",
          nodes: [
            { id: "0", label: "0 (done)", x: 50, y: 90 },
            { id: "1", label: "1 (in=0)", x: 150, y: 40, highlight: true },
            { id: "2", label: "2 (in=0)", x: 150, y: 140, highlight: true },
            { id: "3", label: "3 (in=2)", x: 255, y: 90 },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "queue", value: "[1, 2]" },
          { label: "taken", value: "1" },
        ],
        callout: "Completing 0 satisfies prerequisites for both 1 and 2.",
      },
      {
        title: "Step 3: Take 1 and 2 -> unlock and take 3",
        explanation:
          "Popping 1 and 2 reduces course 3's indegree 2 -> 1 -> 0. Pop 3: taken = 4 == numCourses -> return true.",
        graph: {
          label: "All courses completed",
          nodes: [
            { id: "0", label: "0", x: 50, y: 90 },
            { id: "1", label: "1", x: 150, y: 40 },
            { id: "2", label: "2", x: 150, y: 140 },
            { id: "3", label: "3 (done)", x: 255, y: 90, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "taken", value: "4 / 4" },
          { label: "return", value: "true" },
        ],
        callout: "Any cycle would leave nodes stuck with indegree > 0.",
      },
    ],
  },

  // 208: Implement Trie (Prefix Tree)
  208: {
    leetcodeId: 208,
    description:
      "Implement a Trie (prefix tree) with insert(word), search(word) returning true if the exact word was inserted, and startsWith(prefix) returning true if any previously inserted word starts with prefix.",
    examples: [
      {
        input: 'insert("apple"), search("apple"), search("app"), startsWith("app")',
        output: "[null, true, false, true]",
        explanation: '"app" is a prefix of "apple" but was not inserted as a complete word.',
      },
      {
        input: 'insert("app"), search("app")',
        output: "[null, true]",
        explanation: 'After inserting "app", exact search("app") now returns true.',
      },
    ],
    constraints: [
      "1 <= word.length, prefix.length <= 2000",
      "word and prefix consist only of lowercase English letters.",
      "At most 3 * 10^4 calls in total will be made.",
    ],
    analogy: {
      title: "Filing Cabinet With Lettered Folder Tabs",
      story:
        "Instead of dumping every word into one giant list, you nest folders one letter deep: folder 'a' holds folder 'p', which holds folder 'p', and so on. A red sticker inside a folder marks that a complete word ends right there, so checking a prefix only walks down those few folders.",
      mapping: [
        { concept: "TrieNode.children", realWorld: "Sub-folders labeled 'a' through 'z' inside the current folder" },
        { concept: "TrieNode.is_end", realWorld: "Red sticker marking a complete inserted word" },
        { concept: "startsWith(prefix)", realWorld: "Walking down the folder path without needing a red sticker at the end" },
      ],
    },
    simpleSolution: {
      title: "Simple Set + Linear Prefix Scan",
      language: "python",
      timeComplexity: "O(1) insert/search, O(N * L) startsWith",
      spaceComplexity: "O(N * L)",
      intuition:
        "Store words in a hash set for fast exact search, and scan all stored words with str.startswith for prefix queries.",
      code: `class Trie:
    def __init__(self):
        self.words = set()

    def insert(self, word: str) -> None:
        self.words.add(word)

    def search(self, word: str) -> bool:
        return word in self.words

    def startsWith(self, prefix: str) -> bool:
        return any(w.startswith(prefix) for w in self.words)`,
    },
    optimalSolution: {
      title: "Optimal Character-Tree TrieNode Structure",
      language: "python",
      timeComplexity: "O(L) per insert, search, and startsWith",
      spaceComplexity: "O(total characters stored)",
      intuition:
        "Each node stores a dict of child characters and an is_end flag. Shared prefixes reuse the same path, making every operation proportional only to the query length L.",
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def _walk(self, text: str):
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and node.is_end

    def startsWith(self, prefix: str) -> bool:
        return self._walk(prefix) is not None`,
    },
    diagramSteps: [
      {
        title: 'Step 1: insert("cat") creates path c -> a -> t*',
        explanation:
          "Start at root and create nodes for 'c', 'a', and 't', marking 't' with is_end = True.",
        graph: {
          label: 'Trie after insert("cat")',
          nodes: [
            { id: "r", label: "root", x: 50, y: 80 },
            { id: "c", label: "c", x: 120, y: 80, highlight: true },
            { id: "a", label: "a", x: 190, y: 80, highlight: true },
            { id: "t", label: "t*", x: 260, y: 80, highlight: true },
          ],
          edges: [
            { from: "r", to: "c", directed: true },
            { from: "c", to: "a", directed: true },
            { from: "a", to: "t", directed: true },
          ],
        },
        state: [
          { label: "inserted", value: '"cat"' },
          { label: "end nodes", value: "{ t }" },
        ],
        callout: "* denotes is_end = True.",
      },
      {
        title: 'Step 2: insert("car") shares prefix "ca"',
        explanation:
          "Reuse existing 'c' and 'a' nodes, then branch only at 'r' and mark 'r' as an end node.",
        graph: {
          label: 'Trie after insert("car")',
          nodes: [
            { id: "r", label: "root", x: 50, y: 85 },
            { id: "c", label: "c", x: 120, y: 85 },
            { id: "a", label: "a", x: 190, y: 85 },
            { id: "t", label: "t*", x: 265, y: 45 },
            { id: "r2", label: "r*", x: 265, y: 125, highlight: true },
          ],
          edges: [
            { from: "r", to: "c", directed: true },
            { from: "c", to: "a", directed: true },
            { from: "a", to: "t", directed: true },
            { from: "a", to: "r2", directed: true },
          ],
        },
        state: [
          { label: "shared prefix", value: '"ca"' },
          { label: "new node", value: "r*" },
        ],
        callout: "Shared prefixes save memory and keep lookups O(L).",
      },
      {
        title: 'Step 3: search("ca") vs startsWith("ca")',
        explanation:
          'Walking "ca" reaches node "a". Since a.is_end is False, search("ca") returns False, while startsWith("ca") returns True.',
        graph: {
          label: 'Query "ca"',
          nodes: [
            { id: "r", label: "root", x: 50, y: 85 },
            { id: "c", label: "c", x: 120, y: 85, highlight: true },
            { id: "a", label: "a", x: 190, y: 85, highlight: true },
            { id: "t", label: "t*", x: 265, y: 45 },
            { id: "r2", label: "r*", x: 265, y: 125 },
          ],
          edges: [
            { from: "r", to: "c", directed: true },
            { from: "c", to: "a", directed: true },
            { from: "a", to: "t", directed: true },
            { from: "a", to: "r2", directed: true },
          ],
        },
        state: [
          { label: 'search("ca")', value: "False (is_end=False)" },
          { label: 'startsWith("ca")', value: "True (path exists)" },
        ],
        callout: "The single boolean is_end cleanly separates full words from prefixes.",
      },
    ],
  },

  // 209: Minimum Size Subarray Sum
  209: {
    leetcodeId: 209,
    description:
      "Given an array of positive integers nums and a positive integer target, return the minimal length of a contiguous subarray whose sum is greater than or equal to target. If there is no such subarray, return 0.",
    examples: [
      {
        input: "target = 7, nums = [2, 3, 1, 2, 4, 3]",
        output: "2",
        explanation: "The subarray [4, 3] has sum 7 >= 7 and minimal length 2.",
      },
      {
        input: "target = 11, nums = [1, 1, 1, 1, 1]",
        output: "0",
        explanation: "Even the entire array sums to 5 < 11, so return 0.",
      },
    ],
    constraints: [
      "1 <= target <= 10^9",
      "1 <= nums.length <= 10^5",
      "1 <= nums[i] <= 10^4 (all numbers are strictly positive).",
    ],
    analogy: {
      title: "Filling a Donation Quota With the Fewest Consecutive Donors",
      story:
        "You walk down a line of donors who each give a positive amount. You expand the front of your group until your running pot hits the target quota. The instant it does, you trim donors from the back of the group as long as the pot still stays at or above the quota, recording the smallest group size that meets the goal.",
      mapping: [
        { concept: "All nums[i] > 0", realWorld: "Adding a donor always increases the pot; dropping one always decreases it" },
        { concept: "Expand right", realWorld: "Inviting the next donor in line until the quota is reached" },
        { concept: "While curr_sum >= target: shrink left", realWorld: "Trimming extra donors from the back to tighten the window" },
      ],
    },
    simpleSolution: {
      title: "Simple Brute Force (Try Every Start Index)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For each starting index i, accumulate sums rightward until total >= target, update the shortest length, and break.",
      code: `def minSubArrayLen(target: int, nums: list[int]) -> int:
    n = len(nums)
    best = float("inf")
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += nums[j]
            if total >= target:
                best = min(best, j - i + 1)
                break
    return 0 if best == float("inf") else best`,
    },
    optimalSolution: {
      title: "Optimal Variable-Size Sliding Window",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Because all elements are positive, window sum is monotonic with window expansion/contraction. Add nums[right], then shrink left while curr_sum >= target, updating the minimum window length.",
      code: `def minSubArrayLen(target: int, nums: list[int]) -> int:
    left = 0
    curr_sum = 0
    best = float("inf")

    for right, val in enumerate(nums):
        curr_sum += val
        while curr_sum >= target:
            best = min(best, right - left + 1)
            curr_sum -= nums[left]
            left += 1

    return 0 if best == float("inf") else best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Expand R until sum >= 7",
        explanation:
          "For nums = [2, 3, 1, 2, 4, 3], expanding R to index 3 gives window [2, 3, 1, 2] with sum = 8 >= 7 (len 4).",
        array: {
          label: "nums (target = 7)",
          cells: [2, 3, 1, 2, 4, 3],
          window: [0, 3],
          highlights: [0, 1, 2, 3],
          pointers: [
            { index: 0, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "curr_sum", value: "8 (>= 7)" },
          { label: "best", value: "4" },
        ],
        callout: "Quota met! Now try shrinking L to shorten the window.",
      },
      {
        title: "Step 2: Shrink L to index 1 -> sum drops below 7",
        explanation:
          "Drop nums[0] = 2 -> curr_sum = 6 < 7. Stop shrinking and resume expanding R.",
        array: {
          label: "nums (target = 7)",
          cells: [2, 3, 1, 2, 4, 3],
          window: [1, 3],
          highlights: [1, 2, 3],
          pointers: [
            { index: 1, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "curr_sum", value: "6 (< 7)" },
          { label: "best", value: "4" },
        ],
        callout: "L only ever moves right.",
      },
      {
        title: "Step 3: Expand to index 4 (4) and shrink to [2..4]",
        explanation:
          "Adding 4 gives sum 10 >= 7. Shrinking L past 3 (sum 7, len 3) updates best = 3, then past 1 drops sum to 6.",
        array: {
          label: "nums (target = 7)",
          cells: [2, 3, 1, 2, 4, 3],
          window: [2, 4],
          highlights: [2, 3, 4],
          pointers: [
            { index: 2, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "window", value: "[1, 2, 4] (sum 7)" },
          { label: "best", value: "3" },
        ],
        callout: "Best length improves from 4 to 3.",
      },
      {
        title: "Step 4: Expand to index 5 (3) and tighten to [4..5]",
        explanation:
          "Adding 3 gives [2, 4, 3] (sum 9), then shrinking L drops 2 leaving [4, 3] (sum 7, len 2). Return best = 2.",
        array: {
          label: "nums (target = 7)",
          cells: [2, 3, 1, 2, 4, 3],
          window: [4, 5],
          highlights: [4, 5],
          pointers: [
            { index: 4, label: "L" },
            { index: 5, label: "R" },
          ],
        },
        state: [
          { label: "window", value: "[4, 3] (sum 7)" },
          { label: "return", value: "2" },
        ],
        callout: "Both L and R traverse the array once -> O(n) time.",
      },
    ],
  },

  // 210: Course Schedule II
  210: {
    leetcodeId: 210,
    description:
      "There are numCourses courses labeled 0 to numCourses - 1 and prerequisites where [a, b] means course b must be taken before course a. Return a valid ordering of courses to finish all of them, or an empty array if no valid ordering exists.",
    examples: [
      {
        input: "numCourses = 2, prerequisites = [[1, 0]]",
        output: "[0, 1]",
        explanation: "Take course 0 first, then course 1.",
      },
      {
        input: "numCourses = 4, prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]",
        output: "[0, 1, 2, 3]",
        explanation: "0 unlocks both 1 and 2, and completing both unlocks 3. [0, 2, 1, 3] is also valid.",
      },
    ],
    constraints: [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= numCourses * (numCourses - 1)",
      "All prerequisite pairs [a, b] are distinct.",
    ],
    analogy: {
      title: "Writing Down an Assembly Manual Step-by-Step",
      story:
        "When assembling furniture, you lay out all parts whose prerequisites are already built. Each time you screw a part in, you write its ID at the bottom of your step-by-step manual and cross it off the waiting list of parts that needed it. If your manual lists every part, you have a valid build order.",
      mapping: [
        { concept: "order list", realWorld: "The step-by-step assembly manual being written" },
        { concept: "indegree == 0 queue", realWorld: "Parts ready to be installed right now" },
        { concept: "len(order) < numCourses", realWorld: "Leftover parts locked in a circular dependency -> return []" },
      ],
    },
    simpleSolution: {
      title: "Simple Post-Order DFS Topological Sort",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Run 3-color DFS; append a node to order after all its dependents finish, then reverse order at the end. Return [] if any cycle is detected.",
      code: `def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(numCourses)]
    for course, pre in prerequisites:
        graph[pre].append(course)
    state = [0] * numCourses
    order = []

    def dfs(u: int) -> bool:
        if state[u] == 1:
            return False
        if state[u] == 2:
            return True
        state[u] = 1
        for v in graph[u]:
            if not dfs(v):
                return False
        state[u] = 2
        order.append(u)
        return True

    for i in range(numCourses):
        if not dfs(i):
            return []
    return order[::-1]`,
    },
    optimalSolution: {
      title: "Optimal Kahn's BFS Topological Order",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Record each popped 0-indegree course directly into order. When a neighbor's indegree drops to 0, enqueue it. Return order if it contains all courses, else [].",
      code: `from collections import deque

def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(numCourses)]
    indegree = [0] * numCourses
    for course, pre in prerequisites:
        graph[pre].append(course)
        indegree[course] += 1

    q = deque(i for i in range(numCourses) if indegree[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    return order if len(order) == numCourses else []`,
    },
    diagramSteps: [
      {
        title: "Step 1: Enqueue course 0 (indegree 0)",
        explanation:
          "For [[1,0],[2,0],[3,1],[3,2]], only course 0 starts with indegree 0.",
        graph: {
          label: "Initial DAG",
          nodes: [
            { id: "0", label: "0 (0)", x: 50, y: 90, highlight: true },
            { id: "1", label: "1 (1)", x: 150, y: 40 },
            { id: "2", label: "2 (1)", x: 150, y: 140 },
            { id: "3", label: "3 (2)", x: 255, y: 90 },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "queue", value: "[0]" },
          { label: "order", value: "[]" },
        ],
        callout: "Only zero-indegree nodes can appear next in a valid schedule.",
      },
      {
        title: "Step 2: Emit 0, enqueue 1 and 2",
        explanation:
          "Pop 0 into order = [0]. Neighbors 1 and 2 both drop to indegree 0 and enter the queue.",
        graph: {
          label: "After emitting 0",
          nodes: [
            { id: "0", label: "0", x: 50, y: 90 },
            { id: "1", label: "1 (0)", x: 150, y: 40, highlight: true },
            { id: "2", label: "2 (0)", x: 150, y: 140, highlight: true },
            { id: "3", label: "3 (2)", x: 255, y: 90 },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "queue", value: "[1, 2]" },
          { label: "order", value: "[0]" },
        ],
        callout: "1 and 2 are independent and can be emitted in either order.",
      },
      {
        title: "Step 3: Emit 1, 2, then 3",
        explanation:
          "Pop 1 and 2 into order -> 3's indegree reaches 0 -> pop 3. Final order = [0, 1, 2, 3].",
        graph: {
          label: "Topological order complete",
          nodes: [
            { id: "0", label: "0", x: 50, y: 90 },
            { id: "1", label: "1", x: 150, y: 40 },
            { id: "2", label: "2", x: 150, y: 140 },
            { id: "3", label: "3 (0)", x: 255, y: 90, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "order", value: "[0, 1, 2, 3]" },
          { label: "len == 4", value: "valid!" },
        ],
        callout: "No post-order reversal needed with Kahn's BFS.",
      },
    ],
  },

  // 211: Design Add and Search Words Data Structure
  211: {
    leetcodeId: 211,
    description:
      "Design a data structure that supports adding new words and finding if a string matches any previously added word. Search queries may contain '.' wildcard characters, where each '.' can match any single lowercase letter.",
    examples: [
      {
        input: 'addWord("bad"), addWord("dad"), search(".ad"), search("b..")',
        output: "[null, null, true, true]",
        explanation: '".ad" matches "bad"/"dad" and "b.." matches "bad".',
      },
      {
        input: 'addWord("mad"), search("pad"), search("ma")',
        output: "[null, false, false]",
        explanation: '"pad" has no "p" branch and "ma" does not end on a complete word.',
      },
    ],
    constraints: [
      "1 <= word.length <= 25",
      "word in addWord consists of lowercase English letters.",
      "word in search consists of '.' or lowercase English letters (at most 2 dots).",
      "At most 10^4 calls in total.",
    ],
    analogy: {
      title: "Crossword Clue Lookup in a Letter-Tree Dictionary",
      story:
        "You store words in a branching letter tree. For normal letters, you follow the single matching branch. When you hit a blank crossword square ('.'), you peek down every child branch available at that node and succeed if any one branch finishes the rest of the clue.",
      mapping: [
        { concept: "TrieNode.children", realWorld: "Available next letters from the current prefix" },
        { concept: "ch == '.'", realWorld: "Blank crossword square that branches across all existing child letters" },
        { concept: "dfs(index, node)", realWorld: "Trying each candidate letter for a blank until one reaches is_end" },
      ],
    },
    simpleSolution: {
      title: "Simple Length-Bucketed Linear Scan",
      language: "python",
      timeComplexity: "O(1) addWord, O(N * L) search",
      spaceComplexity: "O(N * L)",
      intuition:
        "Group added words by length in a dictionary. On search, check each word of the same length character-by-character, treating '.' as a match.",
      code: `from collections import defaultdict

class WordDictionary:
    def __init__(self):
        self.by_len = defaultdict(list)

    def addWord(self, word: str) -> None:
        self.by_len[len(word)].append(word)

    def search(self, word: str) -> bool:
        for cand in self.by_len[len(word)]:
            if all(a == "." or a == b for a, b in zip(word, cand)):
                return True
        return False`,
    },
    optimalSolution: {
      title: "Optimal Trie + Wildcard DFS",
      language: "python",
      timeComplexity: "O(L) addWord, O(L) exact search, O(26^d * L) with d dots",
      spaceComplexity: "O(total characters stored)",
      intuition:
        "Insert words into a standard Trie. During search, walk directly on normal letters and recursively branch over node.children.values() only when encountering '.'.",
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class WordDictionary:
    def __init__(self):
        self.root = TrieNode()

    def addWord(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.is_end = True

    def search(self, word: str) -> bool:
        def dfs(i: int, node: TrieNode) -> bool:
            if i == len(word):
                return node.is_end
            ch = word[i]
            if ch == ".":
                return any(dfs(i + 1, child) for child in node.children.values())
            if ch not in node.children:
                return False
            return dfs(i + 1, node.children[ch])

        return dfs(0, self.root)`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Wildcard "." at index 0 of ".ad"',
        explanation:
          'Trie holds "bad" and "dad". At root, "." branches to both children "b" and "d".',
        graph: {
          label: 'search(".ad") at index 0',
          nodes: [
            { id: "r", label: "root", x: 50, y: 90, highlight: true },
            { id: "b", label: "b", x: 130, y: 45, highlight: true },
            { id: "d", label: "d", x: 130, y: 135, highlight: true },
            { id: "a1", label: "a", x: 205, y: 45 },
            { id: "d1", label: "d*", x: 275, y: 45 },
            { id: "a2", label: "a", x: 205, y: 135 },
            { id: "d2", label: "d*", x: 275, y: 135 },
          ],
          edges: [
            { from: "r", to: "b", directed: true },
            { from: "r", to: "d", directed: true },
            { from: "b", to: "a1", directed: true },
            { from: "a1", to: "d1", directed: true },
            { from: "d", to: "a2", directed: true },
            { from: "a2", to: "d2", directed: true },
          ],
        },
        state: [
          { label: "query[0]", value: '"." (wildcard)' },
          { label: "branches", value: "b, d" },
        ],
        callout: "Only existing child edges are explored, never all 26 letters.",
      },
      {
        title: 'Step 2: Follow exact letters "a" -> "d" on branch "b"',
        explanation:
          'On branch "b", query[1] = "a" matches directly, then query[2] = "d" reaches "d*".',
        graph: {
          label: 'Match on branch "b"',
          nodes: [
            { id: "r", label: "root", x: 50, y: 90 },
            { id: "b", label: "b", x: 130, y: 45, highlight: true },
            { id: "d", label: "d", x: 130, y: 135 },
            { id: "a1", label: "a", x: 205, y: 45, highlight: true },
            { id: "d1", label: "d*", x: 275, y: 45, highlight: true },
            { id: "a2", label: "a", x: 205, y: 135 },
            { id: "d2", label: "d*", x: 275, y: 135 },
          ],
          edges: [
            { from: "r", to: "b", directed: true },
            { from: "r", to: "d", directed: true },
            { from: "b", to: "a1", directed: true },
            { from: "a1", to: "d1", directed: true },
            { from: "d", to: "a2", directed: true },
            { from: "a2", to: "d2", directed: true },
          ],
        },
        state: [
          { label: "path", value: "b -> a -> d*" },
          { label: "is_end", value: "True" },
        ],
        callout: "Short-circuiting with any() stops as soon as the first match succeeds.",
      },
      {
        title: "Step 3: Return True immediately without searching branch 'd'",
        explanation:
          'Because "bad" matched ".ad" and ended on is_end = True, search returns True immediately.',
        graph: {
          label: "Short-circuit return",
          nodes: [
            { id: "r", label: "root", x: 50, y: 90 },
            { id: "b", label: "b", x: 130, y: 45 },
            { id: "d", label: "d", x: 130, y: 135 },
            { id: "a1", label: "a", x: 205, y: 45 },
            { id: "d1", label: "d*", x: 275, y: 45, highlight: true },
            { id: "a2", label: "a", x: 205, y: 135 },
            { id: "d2", label: "d*", x: 275, y: 135 },
          ],
          edges: [
            { from: "r", to: "b", directed: true },
            { from: "r", to: "d", directed: true },
            { from: "b", to: "a1", directed: true },
            { from: "a1", to: "d1", directed: true },
            { from: "d", to: "a2", directed: true },
            { from: "a2", to: "d2", directed: true },
          ],
        },
        state: [
          { label: "matched", value: '"bad"' },
          { label: "return", value: "True" },
        ],
        callout: "With at most 2 dots in constraints, Trie DFS stays fast even with thousands of words.",
      },
    ],
  },

  // 212: Word Search II
  212: {
    leetcodeId: 212,
    description:
      "Given an m x n board of characters and a list of strings words, return all words on the board. Each word must be constructed from letters of sequentially adjacent cells (horizontally or vertically), and the same letter cell may not be used more than once in a word.",
    examples: [
      {
        input: 'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]',
        output: '["eat", "oath"]',
        explanation: 'Both "oath" and "eat" trace valid non-repeating paths on the board.',
      },
      {
        input: 'board = [["a","b"],["c","d"]], words = ["abcb"]',
        output: "[]",
        explanation: 'Cannot reuse cell "b" to form "abcb".',
      },
    ],
    constraints: [
      "m == board.length, n == board[i].length, 1 <= m, n <= 12",
      "1 <= words.length <= 3 * 10^4",
      "1 <= words[i].length <= 10",
    ],
    analogy: {
      title: "Boggle With a Prefix Checklist That Crosses Off Dead Ends",
      story:
        "Searching for 30,000 words one-by-one on a Boggle board wastes time re-walking the same letter paths. Instead, merge all target words into one Trie. As you walk the board, if the current letter isn't a valid next letter in the Trie, stop immediately; and once you find a word, prune its empty branch from the Trie so you never chase it again.",
      mapping: [
        { concept: "Trie of all words", realWorld: "Shared prefix checklist checked simultaneously during one board walk" },
        { concept: 'board[r][c] = "#"', realWorld: "Placing a coin on the current tile so the same path can't reuse it" },
        { concept: "Prune empty Trie leaf", realWorld: "Tearing off a completed word from the checklist so future paths skip it" },
      ],
    },
    simpleSolution: {
      title: "Simple Per-Word Backtracking (Word Search I Loop)",
      language: "python",
      timeComplexity: "O(W * m * n * 3^L)",
      spaceComplexity: "O(L)",
      intuition:
        "Run independent DFS backtracking on the board for each word in words. Works on small lists but times out when words has 30,000 entries.",
      code: `def findWords(board: list[list[str]], words: list[str]) -> list[str]:
    rows, cols = len(board), len(board[0])

    def exists(word: str) -> bool:
        def dfs(r: int, c: int, i: int) -> bool:
            if i == len(word):
                return True
            if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[i]:
                return False
            ch = board[r][c]
            board[r][c] = "#"
            found = (
                dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1)
                or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1)
            )
            board[r][c] = ch
            return found

        return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))

    return [w for w in words if exists(w)]`,
    },
    optimalSolution: {
      title: "Optimal Trie-Guided Backtracking + Leaf Pruning",
      language: "python",
      timeComplexity: "O(m * n * 3^L) amortized with aggressive pruning",
      spaceComplexity: "O(sum of word lengths)",
      intuition:
        "Build a Trie storing the full word at each terminal node. DFS from each board cell along matching Trie edges, clear node.word on match to avoid duplicates, and delete exhausted Trie branches.",
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.word = None

def findWords(board: list[list[str]], words: list[str]) -> list[str]:
    root = TrieNode()
    for w in words:
        node = root
        for ch in w:
            node = node.children.setdefault(ch, TrieNode())
        node.word = w

    rows, cols = len(board), len(board[0])
    found = []

    def dfs(r: int, c: int, parent: TrieNode) -> None:
        ch = board[r][c]
        node = parent.children.get(ch)
        if not node:
            return
        if node.word:
            found.append(node.word)
            node.word = None

        board[r][c] = "#"
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] in node.children:
                dfs(nr, nc, node)
        board[r][c] = ch

        if not node.children:
            del parent.children[ch]

    for r in range(rows):
        for c in range(cols):
            if board[r][c] in root.children:
                dfs(r, c, root)
    return found`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Start DFS at (0,0) "o" — matches Trie root',
        explanation:
          'Trie contains "oath" and "eat". Cell (0,0) = "o" exists in root.children, so mark visited "#" and explore neighbors.',
        grid: {
          label: 'Board (words: "oath", "eat")',
          rows: [
            ["o", "a", "t"],
            ["e", "a", "h"],
            ["x", "t", "x"],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
        },
        state: [
          { label: "prefix", value: '"o"' },
          { label: "found", value: "[]" },
        ],
        callout: "Cells whose letters aren't in root.children are skipped immediately.",
      },
      {
        title: 'Step 2: Follow Trie path o -> a -> t -> h',
        explanation:
          'Adjacent cells (0,0) -> (0,1) -> (0,2) -> (1,2) spell "oath". Record "oath", clear node.word, and prune empty Trie leaves.',
        grid: {
          label: 'Found "oath"',
          rows: [
            ["#", "#", "#"],
            ["e", "a", "#"],
            ["x", "t", "x"],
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
          { label: "found", value: '["oath"]' },
          { label: "pruned", value: '"oath" branch removed' },
        ],
        callout: "Pruning prevents re-exploring any dead branch later.",
      },
      {
        title: 'Step 3: Restore board and match "eat" from (1,0)',
        explanation:
          'Backtracking restores letters. Next, DFS from (1,0) follows "e" -> (1,1) "a" -> (2,1) "t" to record "eat" and prune its branch -> return ["oath", "eat"].',
        grid: {
          label: 'Found "eat" (Done)',
          rows: [
            ["o", "a", "t"],
            ["#", "#", "h"],
            ["x", "#", "x"],
          ],
          active: [2, 1],
          highlights: [
            [1, 0],
            [1, 1],
            [2, 1],
          ],
        },
        state: [
          { label: "remaining Trie", value: "empty" },
          { label: "return", value: '["oath", "eat"]' },
        ],
        callout: "One Trie-guided pass replaces tens of thousands of separate board searches.",
      },
    ],
  },

  // 213: House Robber II
  213: {
    leetcodeId: 213,
    description:
      "All houses along this street are arranged in a circle, meaning the first house is adjacent to the last house. Adjacent houses cannot both be robbed on the same night. Given an integer array nums of money at each house, return the maximum amount you can rob.",
    examples: [
      {
        input: "nums = [2, 3, 2]",
        output: "3",
        explanation: "House 0 and house 2 are adjacent in the circle, so the best option is robbing house 1 (3).",
      },
      {
        input: "nums = [1, 2, 3, 1]",
        output: "4",
        explanation: "Rob house 0 (1) and house 2 (3) for total 4.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 1000",
    ],
    analogy: {
      title: "Breaking a Circular Necklace Into Two Straight Strands",
      story:
        "Because the first and last houses touch in a ring, you can never rob both of them together. That means any legal plan either ignores the last house (a straight street from 0 to n - 2) or ignores the first house (a straight street from 1 to n - 1). Solve the straight-street problem twice and keep the larger payout.",
      mapping: [
        { concept: "Circular constraint", realWorld: "First and last houses cannot both be chosen" },
        { concept: "rob_linear(nums[:-1])", realWorld: "Best haul when excluding the last house" },
        { concept: "rob_linear(nums[1:])", realWorld: "Best haul when excluding the first house" },
      ],
    },
    simpleSolution: {
      title: "Simple Memoized Linear Helper Called Twice",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Handle length 1 directly, then run top-down memoized House Robber I on nums[:-1] and nums[1:] and return the maximum.",
      code: `from functools import lru_cache

def rob(nums: list[int]) -> int:
    if len(nums) == 1:
        return nums[0]

    def solve(arr: list[int]) -> int:
        @lru_cache(None)
        def dp(i: int) -> int:
            if i >= len(arr):
                return 0
            return max(dp(i + 1), arr[i] + dp(i + 2))
        return dp(0)

    return max(solve(nums[:-1]), solve(nums[1:]))`,
    },
    optimalSolution: {
      title: "Optimal Two-Pass O(1)-Space Linear DP",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Write an O(1)-space index-range helper rob_range(lo, hi) using prev2 and prev1. Return max(rob_range(0, n - 2), rob_range(1, n - 1)).",
      code: `def rob(nums: list[int]) -> int:
    n = len(nums)
    if n == 1:
        return nums[0]

    def rob_range(lo: int, hi: int) -> int:
        prev2, prev1 = 0, 0
        for i in range(lo, hi + 1):
            prev2, prev1 = prev1, max(prev1, prev2 + nums[i])
        return prev1

    return max(rob_range(0, n - 2), rob_range(1, n - 1))`,
    },
    diagramSteps: [
      {
        title: "Step 1: Identify circular conflict on [2, 3, 2]",
        explanation:
          "Index 0 and index 2 are neighbors in the ring, so we split into two linear windows.",
        array: {
          label: "Circular nums",
          cells: [2, 3, 2],
          highlights: [0, 2],
          pointers: [
            { index: 0, label: "first" },
            { index: 2, label: "last (adj!)" },
          ],
        },
        state: [
          { label: "conflict", value: "index 0 touches index 2" },
          { label: "strategy", value: "try [0..1] and [1..2]" },
        ],
        callout: "Eliminating either endpoint turns the ring into a standard line.",
      },
      {
        title: "Step 2: Pass A — exclude last house ([0..1])",
        explanation:
          "Run linear DP on [2, 3]: max(2, 3) = 3.",
        array: {
          label: "Pass A: range [0..1]",
          cells: [2, 3, 2],
          window: [0, 1],
          highlights: [1],
        },
        state: [
          { label: "subarray", value: "[2, 3]" },
          { label: "best_A", value: "3" },
        ],
        callout: "House 2 is locked out during Pass A.",
      },
      {
        title: "Step 3: Pass B — exclude first house ([1..2])",
        explanation:
          "Run linear DP on [3, 2]: max(3, 2) = 3. Final answer = max(3, 3) = 3.",
        array: {
          label: "Pass B: range [1..2]",
          cells: [2, 3, 2],
          window: [1, 2],
          highlights: [1],
        },
        state: [
          { label: "subarray", value: "[3, 2]" },
          { label: "best_B", value: "3" },
          { label: "return", value: "max(3, 3) = 3" },
        ],
        callout: "Two O(n) scans with O(1) extra space.",
      },
    ],
  },

  // 215: Kth Largest Element in an Array
  215: {
    leetcodeId: 215,
    description:
      "Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in sorted order, not the kth distinct element.",
    examples: [
      {
        input: "nums = [3, 2, 1, 5, 6, 4], k = 2",
        output: "5",
        explanation: "Sorted descending is [6, 5, 4, 3, 2, 1]; the 2nd largest element is 5.",
      },
      {
        input: "nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4",
        output: "4",
        explanation: "Top 4 values are 6, 5, 5, 4, so the 4th largest is 4.",
      },
    ],
    constraints: [
      "1 <= k <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
    ],
    analogy: {
      title: "VIP Podium With Exactly k Seats",
      story:
        "You run a podium that holds only the k highest scores seen so far, and you always keep the lowest score on the podium right by the exit door (a min-heap). Whenever a new contestant scores higher than the person at the exit door, you swap them in. At the end, the person standing at the exit door is the kth highest overall.",
      mapping: [
        { concept: "Min-heap of size k", realWorld: "VIP podium holding the top k scores seen so far" },
        { concept: "heap[0]", realWorld: "The smallest of the top k scores (stands by the exit door)" },
        { concept: "heappushpop", realWorld: "Admitting a stronger score and evicting the weakest podium member" },
      ],
    },
    simpleSolution: {
      title: "Simple Full Sort",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort the array in ascending order and index from the back at position -k.",
      code: `def findKthLargest(nums: list[int], k: int) -> int:
    return sorted(nums)[-k]`,
    },
    optimalSolution: {
      title: "Optimal Size-k Min-Heap (Guaranteed O(n log k))",
      language: "python",
      timeComplexity: "O(n log k)",
      spaceComplexity: "O(k)",
      intuition:
        "Maintain a min-heap capped at size k. Push each element and pop the minimum whenever size exceeds k; the root heap[0] is guaranteed to be the kth largest element.",
      code: `import heapq

def findKthLargest(nums: list[int], k: int) -> int:
    heap = []
    for num in nums:
        if len(heap) < k:
            heapq.heappush(heap, num)
        elif num > heap[0]:
            heapq.heapreplace(heap, num)
    return heap[0]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Fill min-heap with first k = 2 elements",
        explanation:
          "For nums = [3, 2, 1, 5, 6, 4] and k = 2, push 3 and 2. Min-heap becomes [2, 3].",
        array: {
          label: "nums (k = 2)",
          cells: [3, 2, 1, 5, 6, 4],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "i=1" }],
        },
        state: [
          { label: "min-heap", value: "[2, 3]" },
          { label: "heap[0]", value: "2" },
        ],
        callout: "heap[0] is the threshold any newcomer must beat.",
      },
      {
        title: "Step 2: Skip 1, then replace with 5",
        explanation:
          "1 <= heap[0] (2) so ignore 1. Next, 5 > 2 -> evict 2 and push 5. Heap is [3, 5].",
        array: {
          label: "nums (k = 2)",
          cells: [3, 2, 1, 5, 6, 4],
          highlights: [3],
          pointers: [{ index: 3, label: "i=3" }],
        },
        state: [
          { label: "action", value: "replace 2 with 5" },
          { label: "min-heap", value: "[3, 5]" },
        ],
        callout: "Heap never grows larger than k = 2.",
      },
      {
        title: "Step 3: Process 6 and 4 -> return heap[0] = 5",
        explanation:
          "6 > 3 -> evict 3, heap becomes [5, 6]. 4 <= 5 -> skip 4. End of array: return heap[0] = 5.",
        array: {
          label: "nums (k = 2)",
          cells: [3, 2, 1, 5, 6, 4],
          highlights: [3, 4],
          pointers: [{ index: 5, label: "done" }],
        },
        state: [
          { label: "min-heap", value: "[5, 6]" },
          { label: "return", value: "5" },
        ],
        callout: "Works smoothly on streams too, using only O(k) memory.",
      },
    ],
  },

  // 217: Contains Duplicate
  217: {
    leetcodeId: 217,
    description:
      "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    examples: [
      {
        input: "nums = [1, 2, 3, 1]",
        output: "true",
        explanation: "The value 1 appears at indices 0 and 3.",
      },
      {
        input: "nums = [1, 2, 3, 4]",
        output: "false",
        explanation: "All elements are distinct.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
    ],
    analogy: {
      title: "Event Check-In Desk With a Scanned Ticket Log",
      story:
        "As guests walk through the gate, the scanner checks whether their ticket ID is already in the scanned log. If it is, the scanner beeps immediately for a duplicate ticket; otherwise it adds the ID in O(1) time and waves them through.",
      mapping: [
        { concept: "seen = set()", realWorld: "Instant lookup log of already-scanned ticket IDs" },
        { concept: "if num in seen", realWorld: "Scanner beeping immediately on a repeated ticket" },
        { concept: "Early return True", realWorld: "Stopping the check the instant the first duplicate appears" },
      ],
    },
    simpleSolution: {
      title: "Simple Sort and Check Adjacent Pairs",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(1) or O(n) depending on sort",
      intuition:
        "Sorting places identical values next to each other, so a single scan comparing nums[i] == nums[i - 1] detects any duplicate.",
      code: `def containsDuplicate(nums: list[int]) -> bool:
    nums.sort()
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            return True
    return False`,
    },
    optimalSolution: {
      title: "Optimal Hash Set Early-Exit Scan",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Insert each element into a hash set as you scan. If an element is already present, return True immediately.",
      code: `def containsDuplicate(nums: list[int]) -> bool:
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False`,
    },
    diagramSteps: [
      {
        title: "Step 1: Scan index 0 and 1 (1, 2)",
        explanation:
          "Neither 1 nor 2 is in seen yet, so add both to the set.",
        array: {
          label: "nums",
          cells: [1, 2, 3, 1],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "i=1" }],
        },
        state: [
          { label: "seen", value: "{1, 2}" },
          { label: "duplicate?", value: "no" },
        ],
        callout: "Hash set membership lookup is O(1) average.",
      },
      {
        title: "Step 2: Scan index 2 (3)",
        explanation:
          "3 is not in seen -> add 3 to seen.",
        array: {
          label: "nums",
          cells: [1, 2, 3, 1],
          highlights: [2],
          pointers: [{ index: 2, label: "i=2" }],
        },
        state: [
          { label: "seen", value: "{1, 2, 3}" },
          { label: "duplicate?", value: "no" },
        ],
        callout: "All elements unique so far.",
      },
      {
        title: "Step 3: Hit duplicate 1 at index 3",
        explanation:
          "1 is already in seen! Return True immediately.",
        array: {
          label: "nums",
          cells: [1, 2, 3, 1],
          highlights: [0, 3],
          pointers: [{ index: 3, label: "dup!" }],
        },
        state: [
          { label: "check", value: "1 in {1, 2, 3} -> True" },
          { label: "return", value: "True" },
        ],
        callout: "Single pass -> O(n) time, O(n) space.",
      },
    ],
  },

  // 221: Maximal Square
  221: {
    leetcodeId: 221,
    description:
      "Given an m x n binary matrix filled with '0's and '1's, find the largest square containing only '1's and return its area.",
    examples: [
      {
        input: 'matrix = [["1","0","1","0"],["1","0","1","1"],["1","1","1","1"],["1","0","0","1"]]',
        output: "4",
        explanation: "The largest all-1s square is 2x2, giving area 2 * 2 = 4.",
      },
      {
        input: 'matrix = [["0","1"],["1","0"]]',
        output: "1",
        explanation: "Only 1x1 squares of '1' exist, so the maximum area is 1.",
      },
    ],
    constraints: [
      "m == matrix.length, n == matrix[i].length",
      "1 <= m, n <= 300",
      'matrix[i][j] is "0" or "1".',
    ],
    analogy: {
      title: "Expanding a Patio Tile From Its Bottom-Right Corner",
      story:
        "To know how big a square patio can end at corner (r, c), check three neighboring squares: directly above, directly left, and top-left diagonally. A square of side s can only form if all three neighbors already support at least side s - 1; the smallest of those three neighbors is the bottleneck.",
      mapping: [
        { concept: "dp[r][c]", realWorld: "Max side length of an all-'1' square ending at bottom-right cell (r, c)" },
        { concept: "min(top, left, diag) + 1", realWorld: "Weakest of the three neighboring squares sets the expansion limit" },
        { concept: "max_side * max_side", realWorld: "Converting the largest side length into square area" },
      ],
    },
    simpleSolution: {
      title: "Simple 2D DP Table",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Allocate a (m + 1) x (n + 1) DP table padded with zeros. For every '1' cell, set dp[r][c] = 1 + min(dp[r-1][c], dp[r][c-1], dp[r-1][c-1]).",
      code: `def maximalSquare(matrix: list[list[str]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    dp = [[0] * (cols + 1) for _ in range(rows + 1)]
    best = 0

    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            if matrix[r - 1][c - 1] == "1":
                dp[r][c] = 1 + min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])
                best = max(best, dp[r][c])

    return best * best`,
    },
    optimalSolution: {
      title: "Optimal 1D Space-Compressed DP",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(n)",
      intuition:
        "Each row only reads the previous row and the cell immediately left. Keep a single 1D array dp of length cols + 1 plus a prev_diag scalar for dp[r - 1][c - 1].",
      code: `def maximalSquare(matrix: list[list[str]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    dp = [0] * (cols + 1)
    best = 0

    for r in range(1, rows + 1):
        prev_diag = 0
        for c in range(1, cols + 1):
            temp = dp[c]
            if matrix[r - 1][c - 1] == "1":
                dp[c] = 1 + min(dp[c], dp[c - 1], prev_diag)
                best = max(best, dp[c])
            else:
                dp[c] = 0
            prev_diag = temp

    return best * best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Row 0 initializes base side lengths",
        explanation:
          "Every '1' in the top row can form at most a 1x1 square (dp = 1); '0' gives dp = 0.",
        grid: {
          label: "DP side lengths after row 0",
          rows: [
            [1, 1, 0],
            [".", ".", "."],
            [".", ".", "."],
          ],
          highlights: [
            [0, 0],
            [0, 1],
          ],
        },
        state: [
          { label: "best side", value: "1" },
          { label: "area", value: "1" },
        ],
        callout: "Border cells can never end a square larger than 1x1.",
      },
      {
        title: "Step 2: Row 1 forms a 2x2 square at (1,1)",
        explanation:
          "At (1,1) = '1', top=1, left=1, diag=1 -> dp[1][1] = 1 + min(1, 1, 1) = 2.",
        grid: {
          label: "DP side lengths after row 1",
          rows: [
            [1, 1, 0],
            [1, 2, 1],
            [".", ".", "."],
          ],
          active: [1, 1],
          highlights: [
            [0, 0],
            [0, 1],
            [1, 0],
            [1, 1],
          ],
        },
        state: [
          { label: "dp[1][1]", value: "1 + min(1,1,1) = 2" },
          { label: "best side", value: "2" },
        ],
        callout: "All three neighbors >= 1 unlock a 2x2 square.",
      },
      {
        title: "Step 3: Row 2 hits a bottleneck at (2,2)",
        explanation:
          "At (2,2) = '1', top=1, left=2, diag=2 -> min is 1, so dp[2][2] = 2. Max area = 2 * 2 = 4.",
        grid: {
          label: "Final DP table",
          rows: [
            [1, 1, 0],
            [1, 2, 1],
            [1, 2, 2],
          ],
          active: [2, 2],
          highlights: [[2, 2]],
        },
        state: [
          { label: "dp[2][2]", value: "1 + min(1,2,2) = 2" },
          { label: "return", value: "2 * 2 = 4" },
        ],
        callout: "Always square the max side length before returning.",
      },
    ],
  },

  // 226: Invert Binary Tree
  226: {
    leetcodeId: 226,
    description:
      "Given the root of a binary tree, invert the tree (mirror it horizontally so every node's left and right children are swapped), and return its root.",
    examples: [
      {
        input: "root = [4, 2, 7, 1, 3, 6, 9]",
        output: "[4, 7, 2, 9, 6, 3, 1]",
        explanation: "Every node's left and right subtrees are mirrored.",
      },
      {
        input: "root = [2, 1, 3]",
        output: "[2, 3, 1]",
        explanation: "Children 1 and 3 swap sides under root 2.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 100].",
      "-100 <= Node.val <= 100",
    ],
    analogy: {
      title: "Flipping a Hanging Mobile in Front of a Mirror",
      story:
        "Imagine a hanging ceiling mobile where every crossbar holds a left and right sub-mobile. To mirror the whole sculpture, simply spin the top crossbar 180 degrees so left and right trade places, and then spin every crossbar hanging below it the exact same way.",
      mapping: [
        { concept: "node.left, node.right = node.right, node.left", realWorld: "Spinning one crossbar 180 degrees" },
        { concept: "Recursive call on both children", realWorld: "Spinning every smaller crossbar underneath" },
        { concept: "if not node: return None", realWorld: "Empty hook needs no spinning" },
      ],
    },
    simpleSolution: {
      title: "Simple Iterative BFS Swap",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(w) where w = max tree width",
      intuition:
        "Use a queue to visit every node level-by-level, swapping each node's left and right pointers and enqueueing non-null children.",
      code: `from collections import deque

def invertTree(root):
    if not root:
        return None
    q = deque([root])
    while q:
        node = q.popleft()
        node.left, node.right = node.right, node.left
        if node.left:
            q.append(node.left)
        if node.right:
            q.append(node.right)
    return root`,
    },
    optimalSolution: {
      title: "Optimal Recursive DFS Mirror",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h) where h = tree height",
      intuition:
        "Swap root.left and root.right, recursively invert both subtrees, and return root.",
      code: `def invertTree(root):
    if not root:
        return None
    root.left, root.right = invertTree(root.right), invertTree(root.left)
    return root`,
    },
    diagramSteps: [
      {
        title: "Step 1: Original tree rooted at 4",
        explanation:
          "Start at root 4 with left subtree (2 -> 1, 3) and right subtree (7 -> 6, 9).",
        graph: {
          label: "Before inversion",
          nodes: [
            { id: "4", label: "4", x: 150, y: 30, highlight: true },
            { id: "2", label: "2", x: 85, y: 90 },
            { id: "7", label: "7", x: 215, y: 90 },
            { id: "1", label: "1", x: 45, y: 150 },
            { id: "3", label: "3", x: 115, y: 150 },
            { id: "6", label: "6", x: 185, y: 150 },
            { id: "9", label: "9", x: 255, y: 150 },
          ],
          edges: [
            { from: "4", to: "2" },
            { from: "4", to: "7" },
            { from: "2", to: "1" },
            { from: "2", to: "3" },
            { from: "7", to: "6" },
            { from: "7", to: "9" },
          ],
        },
        state: [
          { label: "current", value: "node 4" },
          { label: "children", value: "L=2, R=7" },
        ],
        callout: "Swap children at root first, then mirror each subtree.",
      },
      {
        title: "Step 2: Swap root's children (2 <-> 7)",
        explanation:
          "Now 7 is on the left and 2 is on the right, carrying their un-inverted subtrees along.",
        graph: {
          label: "After swapping at root 4",
          nodes: [
            { id: "4", label: "4", x: 150, y: 30 },
            { id: "7", label: "7", x: 85, y: 90, highlight: true },
            { id: "2", label: "2", x: 215, y: 90, highlight: true },
            { id: "6", label: "6", x: 45, y: 150 },
            { id: "9", label: "9", x: 115, y: 150 },
            { id: "1", label: "1", x: 185, y: 150 },
            { id: "3", label: "3", x: 255, y: 150 },
          ],
          edges: [
            { from: "4", to: "7" },
            { from: "4", to: "2" },
            { from: "7", to: "6" },
            { from: "7", to: "9" },
            { from: "2", to: "1" },
            { from: "2", to: "3" },
          ],
        },
        state: [
          { label: "swapped", value: "4.left=7, 4.right=2" },
          { label: "next", value: "invert(7) and invert(2)" },
        ],
        callout: "Subtrees moved as intact units; now swap their children.",
      },
      {
        title: "Step 3: Swap children of 7 (6 <-> 9) and 2 (1 <-> 3)",
        explanation:
          "Leaves have no children to swap. The entire tree is now completely mirrored.",
        graph: {
          label: "Inverted tree (Done)",
          nodes: [
            { id: "4", label: "4", x: 150, y: 30 },
            { id: "7", label: "7", x: 85, y: 90 },
            { id: "2", label: "2", x: 215, y: 90 },
            { id: "9", label: "9", x: 45, y: 150, highlight: true },
            { id: "6", label: "6", x: 115, y: 150, highlight: true },
            { id: "3", label: "3", x: 185, y: 150, highlight: true },
            { id: "1", label: "1", x: 255, y: 150, highlight: true },
          ],
          edges: [
            { from: "4", to: "7" },
            { from: "4", to: "2" },
            { from: "7", to: "9" },
            { from: "7", to: "6" },
            { from: "2", to: "3" },
            { from: "2", to: "1" },
          ],
        },
        state: [
          { label: "result", value: "[4, 7, 2, 9, 6, 3, 1]" },
          { label: "time", value: "O(n)" },
        ],
        callout: "Every node is visited and swapped exactly once.",
      },
    ],
  },

  // 230: Kth Smallest Element in a BST
  230: {
    leetcodeId: 230,
    description:
      "Given the root of a binary search tree and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.",
    examples: [
      {
        input: "root = [3, 1, 4, null, 2], k = 1",
        output: "1",
        explanation: "In-order traversal is [1, 2, 3, 4]; the 1st smallest value is 1.",
      },
      {
        input: "root = [5, 3, 6, 2, 4, null, null, 1], k = 3",
        output: "3",
        explanation: "In-order traversal is [1, 2, 3, 4, 5, 6]; the 3rd smallest value is 3.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is n.",
      "1 <= k <= n <= 10^4",
      "0 <= Node.val <= 10^4",
    ],
    analogy: {
      title: "Calling Ticket Numbers From Smallest Up Until #k",
      story:
        "A BST's in-order walk naturally reads values in sorted ascending order. Instead of writing down every single customer's ticket in the entire store, you walk down to the smallest ticket and count 1, 2, 3... stopping the instant your counter hits k.",
      mapping: [
        { concept: "BST in-order traversal", realWorld: "Reading ticket numbers in exact ascending order" },
        { concept: "Iterative stack", realWorld: "Stepping one ticket at a time so you can halt immediately at #k" },
        { concept: "k -= 1; if k == 0", realWorld: "Stopping the moment the kth smallest ticket is called" },
      ],
    },
    simpleSolution: {
      title: "Simple Full In-Order Collect",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Collect all BST values in ascending order via recursive in-order traversal and return vals[k - 1].",
      code: `def kthSmallest(root, k: int) -> int:
    vals = []

    def inorder(node) -> None:
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)

    inorder(root)
    return vals[k - 1]`,
    },
    optimalSolution: {
      title: "Optimal Iterative In-Order With Early Exit",
      language: "python",
      timeComplexity: "O(h + k)",
      spaceComplexity: "O(h)",
      intuition:
        "Walk down the left spine with a stack. Pop the smallest unvisited node, decrement k, and return immediately when k reaches 0 without touching the rest of the tree.",
      code: `def kthSmallest(root, k: int) -> int:
    stack = []
    curr = root

    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        k -= 1
        if k == 0:
            return curr.val
        curr = curr.right

    return -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Walk left spine to smallest node (k = 2)",
        explanation:
          "For root = [3, 1, 4, null, 2] and k = 2, push 3 then 1 onto the stack.",
        graph: {
          label: "BST (find k = 2)",
          nodes: [
            { id: "3", label: "3", x: 150, y: 35, highlight: true },
            { id: "1", label: "1", x: 90, y: 100, highlight: true },
            { id: "4", label: "4", x: 210, y: 100 },
            { id: "2", label: "2", x: 125, y: 155 },
          ],
          edges: [
            { from: "3", to: "1" },
            { from: "3", to: "4" },
            { from: "1", to: "2" },
          ],
        },
        state: [
          { label: "stack", value: "[3, 1]" },
          { label: "k remaining", value: "2" },
        ],
        callout: "Leftmost node 1 is the 1st smallest element.",
      },
      {
        title: "Step 2: Pop 1 (1st smallest), move to right child 2",
        explanation:
          "Pop 1 -> k drops 2 -> 1. Node 1 has right child 2, so push 2 onto the stack.",
        graph: {
          label: "After visiting 1",
          nodes: [
            { id: "3", label: "3", x: 150, y: 35 },
            { id: "1", label: "1 (#1)", x: 90, y: 100 },
            { id: "4", label: "4", x: 210, y: 100 },
            { id: "2", label: "2", x: 125, y: 155, highlight: true },
          ],
          edges: [
            { from: "3", to: "1" },
            { from: "3", to: "4" },
            { from: "1", to: "2" },
          ],
        },
        state: [
          { label: "stack", value: "[3, 2]" },
          { label: "k remaining", value: "1" },
        ],
        callout: "Right subtree of 1 comes before parent 3 in sorted order.",
      },
      {
        title: "Step 3: Pop 2 -> k hits 0, return 2 immediately",
        explanation:
          "Pop 2 -> k drops 1 -> 0. Return 2 without ever visiting node 3 or node 4.",
        graph: {
          label: "Early exit at #2",
          nodes: [
            { id: "3", label: "3", x: 150, y: 35 },
            { id: "1", label: "1 (#1)", x: 90, y: 100 },
            { id: "4", label: "4", x: 210, y: 100 },
            { id: "2", label: "2 (#2)", x: 125, y: 155, highlight: true },
          ],
          edges: [
            { from: "3", to: "1" },
            { from: "3", to: "4" },
            { from: "1", to: "2" },
          ],
        },
        state: [
          { label: "k remaining", value: "0" },
          { label: "return", value: "2" },
        ],
        callout: "Early termination gives O(h + k) time instead of visiting all n nodes.",
      },
    ],
  },
};
