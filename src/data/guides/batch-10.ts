import type { ProblemGuide } from "./types";

export const BATCH_10_GUIDES: Record<number, ProblemGuide> = {
  // 875. Koko Eating Bananas
  875: {
    leetcodeId: 875,
    description:
      "Koko has n piles of bananas, where piles[i] is the number of bananas in the ith pile. The guards return in h hours. Each hour, Koko chooses one pile and eats up to k bananas from it (if the pile has fewer than k, she finishes the pile and does not eat more that hour). Return the minimum integer eating speed k such that she can finish all bananas within h hours.",
    examples: [
      {
        input: "piles = [3,6,7,11], h = 8",
        output: "4",
        explanation:
          "At speed k = 4, hours per pile are ceil(3/4)=1, ceil(6/4)=2, ceil(7/4)=2, ceil(11/4)=3; total = 8 <= 8.",
      },
      {
        input: "piles = [30,11,23,4,20], h = 5",
        output: "30",
        explanation:
          "With only 5 hours for 5 piles, Koko must finish each pile in 1 hour, requiring k = max(piles) = 30.",
      },
    ],
    constraints: [
      "1 <= piles.length <= 10^4",
      "piles.length <= h <= 10^9",
      "1 <= piles[i] <= 10^9",
    ],
    analogy: {
      title: "Dialing in the Minimum Study Pace Before Exam Day",
      story:
        "You have several textbooks of different lengths to finish before an exam in h days, and you only read one book per day at a steady pages-per-day pace k. If a pace k lets you finish on time, any faster pace also works. Instead of testing 1, 2, 3... pages per day, you binary search the pace dial between 1 and the thickest book to find the slowest sustainable speed.",
      mapping: [
        { concept: "Speed k in [1..max(piles)]", realWorld: "Candidate reading pace (pages per day)" },
        { concept: "sum(ceil(p / k)) <= h", realWorld: "Checking whether that pace finishes all books before the exam" },
        { concept: "Shrink right = mid on success", realWorld: "Dialing the speed down to find the minimum feasible pace" },
      ],
    },
    simpleSolution: {
      title: "Linear Search Over Eating Speed",
      language: "python",
      timeComplexity: "O(n * max(piles))",
      spaceComplexity: "O(1)",
      intuition:
        "Try every speed k starting from 1 upwards. Return the first speed whose total required hours does not exceed h.",
      code: `def minEatingSpeed(piles: list[int], h: int) -> int:
    k = 1
    while True:
        hours = sum((p + k - 1) // k for p in piles)
        if hours <= h:
            return k
        k += 1`,
    },
    optimalSolution: {
      title: "Binary Search on Answer Space",
      language: "python",
      timeComplexity: "O(n log(max(piles)))",
      spaceComplexity: "O(1)",
      intuition:
        "Feasibility is monotonic: if speed k finishes within h hours, every speed > k also works. Binary search [1, max(piles)] for the smallest feasible k.",
      code: `def minEatingSpeed(piles: list[int], h: int) -> int:
    left, right = 1, max(piles)
    while left < right:
        mid = (left + right) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h:
            right = mid
        else:
            left = mid + 1
    return left`,
    },
    diagramSteps: [
      {
        title: "Step 1: Set search bounds [1..11]",
        explanation:
          "For piles = [3, 6, 7, 11], h = 8, the speed must lie between 1 and max(piles) = 11. Test mid = 6.",
        array: {
          label: "Candidate speeds k = 1..11",
          cells: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          window: [0, 10],
          highlights: [5],
          pointers: [
            { index: 0, label: "L" },
            { index: 5, label: "M" },
            { index: 10, label: "R" },
          ],
        },
        state: [
          { label: "mid", value: "6" },
          { label: "hours(6)", value: "1+1+2+2 = 6 <= 8" },
          { label: "Decision", value: "Feasible -> right = 6" },
        ],
        callout: "Speed 6 works, so speeds 7..11 can be discarded.",
      },
      {
        title: "Step 2: Narrow to [1..6], test mid = 3",
        explanation:
          "Compute hours at k = 3: ceil(3/3)+ceil(6/3)+ceil(7/3)+ceil(11/3) = 1+2+3+4 = 10 > 8.",
        array: {
          label: "Candidate speeds k = 1..11",
          cells: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          window: [0, 5],
          highlights: [2],
          pointers: [
            { index: 0, label: "L" },
            { index: 2, label: "M" },
            { index: 5, label: "R" },
          ],
        },
        state: [
          { label: "mid", value: "3" },
          { label: "hours(3)", value: "10 > 8 (too slow)" },
          { label: "Decision", value: "left = 4" },
        ],
        callout: "Speed 3 is too slow, so 1..3 are eliminated.",
      },
      {
        title: "Step 3: Narrow to [4..6], test mid = 5 then 4",
        explanation:
          "At k = 5, hours = 1+2+2+3 = 8 <= 8 -> right = 5. Next mid = 4 gives hours = 1+2+2+3 = 8 <= 8 -> right = 4.",
        array: {
          label: "Candidate speeds k = 1..11",
          cells: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          window: [3, 3],
          highlights: [3],
          pointers: [{ index: 3, label: "L,R" }],
        },
        state: [
          { label: "hours(4)", value: "8 <= 8" },
          { label: "left == right", value: "4" },
          { label: "Return", value: "4" },
        ],
        callout: "Converged on minimum feasible speed k = 4 in O(log M) checks.",
      },
    ],
  },

  // 876. Middle of the Linked List
  876: {
    leetcodeId: 876,
    description:
      "Given the head of a singly linked list, return the middle node of the linked list. If there are two middle nodes (even length), return the second middle node.",
    examples: [
      {
        input: "head = [1,2,3,4,5]",
        output: "[3,4,5]",
        explanation: "The middle node of the 5-node list is node 3.",
      },
      {
        input: "head = [1,2,3,4,5,6]",
        output: "[4,5,6]",
        explanation: "The two middle nodes are 3 and 4; return the second middle node, 4.",
      },
    ],
    constraints: [
      "The number of nodes in the list is in the range [1, 100].",
      "1 <= Node.val <= 100",
    ],
    analogy: {
      title: "Two Runners on a Straight Track",
      story:
        "Two runners start together at the starting line of a straight trail of unknown length. Runner B sprints at exactly twice the speed of Runner A. The instant Runner B reaches the finish line, Runner A must be standing at the exact midpoint of the trail—without ever measuring the trail beforehand.",
      mapping: [
        { concept: "slow = slow.next", realWorld: "Runner A advancing 1 marker per tick" },
        { concept: "fast = fast.next.next", realWorld: "Runner B advancing 2 markers per tick" },
        { concept: "fast is None or fast.next is None", realWorld: "Runner B crossing the finish line" },
      ],
    },
    simpleSolution: {
      title: "Store Nodes in an Array",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Traverse the list once, append every node to a Python list, and return nodes[len(nodes) // 2].",
      code: `def middleNode(head):
    nodes = []
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.next
    return nodes[len(nodes) // 2]`,
    },
    optimalSolution: {
      title: "Fast and Slow Pointers (Tortoise & Hare)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Move slow by 1 step and fast by 2 steps each iteration. When fast reaches the end (None or last node), slow sits on the exact middle (or second middle for even length).",
      code: `def middleNode(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize slow and fast at head",
        explanation:
          "List is 1 -> 2 -> 3 -> 4 -> 5 -> 6. Both slow and fast start at node 1.",
        array: {
          label: "Linked list nodes",
          cells: [1, 2, 3, 4, 5, 6],
          highlights: [0],
          pointers: [{ index: 0, label: "S,F" }],
        },
        state: [
          { label: "slow", value: "1" },
          { label: "fast", value: "1" },
        ],
        callout: "Both pointers begin at index 0.",
      },
      {
        title: "Step 2: Advance slow by 1, fast by 2 (twice)",
        explanation:
          "After 2 iterations: slow moves 1 -> 2 -> 3, while fast moves 1 -> 3 -> 5.",
        array: {
          label: "Linked list nodes",
          cells: [1, 2, 3, 4, 5, 6],
          highlights: [2, 4],
          pointers: [
            { index: 2, label: "S" },
            { index: 4, label: "F" },
          ],
        },
        state: [
          { label: "slow", value: "3" },
          { label: "fast", value: "5" },
          { label: "fast.next", value: "6 (truthy)" },
        ],
        callout: "fast.next still exists, so take one more step.",
      },
      {
        title: "Step 3: Fast exits list -> slow is at second middle",
        explanation:
          "slow advances to 4 and fast jumps to None. Loop ends and returns node 4.",
        array: {
          label: "Linked list nodes",
          cells: [1, 2, 3, 4, 5, 6],
          highlights: [3],
          pointers: [{ index: 3, label: "S (ans)" }],
        },
        state: [
          { label: "slow", value: "4" },
          { label: "fast", value: "None" },
          { label: "Return", value: "Node(4)" },
        ],
        callout: "Single pass with O(1) extra space.",
      },
    ],
  },

  // 901. Online Stock Span
  901: {
    leetcodeId: 901,
    description:
      "Design an algorithm that collects daily price quotes for a stock and returns the span of that stock's price for the current day. The span is the maximum number of consecutive days (starting from today and going backward) for which the stock price was less than or equal to today's price.",
    examples: [
      {
        input: "prices = [100, 80, 60, 70, 60, 75, 85]",
        output: "[1, 1, 1, 2, 1, 4, 6]",
        explanation:
          "For 75, the last 4 days (60, 70, 60, 75) are all <= 75, so span is 4. For 85, the last 6 days are <= 85.",
      },
      {
        input: "prices = [10, 20, 30]",
        output: "[1, 2, 3]",
        explanation:
          "Each day beats all previous days, so spans grow as 1, 2, 3.",
      },
    ],
    constraints: [
      "1 <= price <= 10^5",
      "At most 10^4 calls will be made to next.",
    ],
    analogy: {
      title: "Tallest Person Looking Back Down a Line",
      story:
        "People step into a line one by one and ask how many consecutive people right behind them are no taller than they are. Anyone shorter than the newcomer gets completely overshadowed and can never block a future person on their own—so you merge their count into the newcomer's badge and only keep a strictly descending skyline of record-holders.",
      mapping: [
        { concept: "Monotonic decreasing stack", realWorld: "Visible skyline of taller people standing behind" },
        { concept: "(price, span) tuple", realWorld: "Each person's height plus how many people they already absorbed" },
        { concept: "Pop while stack[-1][0] <= price", realWorld: "Absorbing overshadowed shorter neighbors in O(1) amortized" },
      ],
    },
    simpleSolution: {
      title: "Scan Backward Through Price History",
      language: "python",
      timeComplexity: "O(n) per next() call, O(n^2) total",
      spaceComplexity: "O(n)",
      intuition:
        "Store all past prices in a list. On each next(price), walk backward counting consecutive days with past_price <= price.",
      code: `class StockSpanner:
    def __init__(self):
        self.prices = []

    def next(self, price: int) -> int:
        self.prices.append(price)
        span = 0
        for p in reversed(self.prices):
            if p <= price:
                span += 1
            else:
                break
        return span`,
    },
    optimalSolution: {
      title: "Monotonic Decreasing Stack of (price, span)",
      language: "python",
      timeComplexity: "O(1) amortized per next() call",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain a stack of (price, span) pairs in strictly decreasing order of price. When a new price arrives, pop all entries with top_price <= price and accumulate their spans into today's span.",
      code: `class StockSpanner:
    def __init__(self):
        self.stack = []  # (price, span)

    def next(self, price: int) -> int:
        span = 1
        while self.stack and self.stack[-1][0] <= price:
            span += self.stack.pop()[1]
        self.stack.append((price, span))
        return span`,
    },
    diagramSteps: [
      {
        title: "Step 1: Push 100, 80, 60 (strictly decreasing)",
        explanation:
          "Each price is smaller than the previous one, so nothing pops. Each gets span = 1.",
        array: {
          label: "Stack (price:span)",
          cells: ["100:1", "80:1", "60:1"],
          highlights: [2],
          pointers: [{ index: 2, label: "top" }],
        },
        state: [
          { label: "Input", value: "100, 80, 60" },
          { label: "Spans", value: "1, 1, 1" },
        ],
        callout: "Strictly decreasing prices sit peacefully on the stack.",
      },
      {
        title: "Step 2: Price 70 arrives -> absorb 60:1",
        explanation:
          "70 >= 60, so pop (60, 1) and add its span: 1 + 1 = 2. 70 < 80, so stop and push (70, 2).",
        array: {
          label: "Stack (price:span)",
          cells: ["100:1", "80:1", "70:2"],
          highlights: [2],
          pointers: [{ index: 2, label: "top" }],
        },
        state: [
          { label: "price", value: "70" },
          { label: "Popped", value: "(60, 1)" },
          { label: "Return", value: "2" },
        ],
        callout: "60 is permanently folded into 70's span.",
      },
      {
        title: "Step 3: Price 60 arrives, then 75 arrives",
        explanation:
          "60 pushes (60, 1). Then 75 pops (60, 1) and (70, 2), accumulating span = 1 + 1 + 2 = 4.",
        array: {
          label: "Stack (price:span)",
          cells: ["100:1", "80:1", "75:4"],
          highlights: [2],
          pointers: [{ index: 2, label: "top" }],
        },
        state: [
          { label: "price", value: "75" },
          { label: "Popped", value: "(60,1), (70,2)" },
          { label: "Return", value: "4" },
        ],
        callout: "Every element is pushed once and popped at most once -> O(1) amortized.",
      },
    ],
  },

  // 904. Fruit Into Baskets
  904: {
    leetcodeId: 904,
    description:
      "You are visiting a farm with a single row of fruit trees represented by an integer array fruits, where fruits[i] is the type of fruit the ith tree produces. You have two baskets, and each basket can only hold a single type of fruit (unlimited quantity). Starting from any tree, you must pick exactly one fruit from every consecutive tree moving right until you cannot pick. Return the maximum number of fruits you can pick.",
    examples: [
      {
        input: "fruits = [1,2,1]",
        output: "3",
        explanation: "All 3 trees have at most 2 fruit types ({1, 2}), so we pick all 3.",
      },
      {
        input: "fruits = [1,2,3,2,2]",
        output: "4",
        explanation: "Start at index 1 to pick [2,3,2,2] (types 2 and 3), length 4.",
      },
    ],
    constraints: [
      "1 <= fruits.length <= 10^5",
      "0 <= fruits[i] < fruits.length",
    ],
    analogy: {
      title: "Two-Flavor Ice Cream Tasting Walk",
      story:
        "You walk down a row of gelato stalls with two cups, each dedicated to one flavor. As you move forward, you keep scooping as long as you see one of your two chosen flavors. The moment a third flavor appears, you slide your starting point forward, dropping earlier scoops until one of your two cups empties out and can take the new flavor.",
      mapping: [
        { concept: "Window [left..right]", realWorld: "Contiguous stretch of stalls you are currently sampling" },
        { concept: "counts dict (size <= 2)", realWorld: "How many scoops of each active flavor are in your two cups" },
        { concept: "Shrink left while len(counts) > 2", realWorld: "Dropping earliest scoops until one cup is completely empty" },
      ],
    },
    simpleSolution: {
      title: "Brute Force From Every Starting Tree",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For each starting index i, scan right while tracking the set of fruit types seen; stop as soon as a 3rd distinct type appears.",
      code: `def totalFruit(fruits: list[int]) -> int:
    best = 0
    n = len(fruits)
    for i in range(n):
        baskets = set()
        for j in range(i, n):
            baskets.add(fruits[j])
            if len(baskets) > 2:
                break
            best = max(best, j - i + 1)
    return best`,
    },
    optimalSolution: {
      title: "Sliding Window With At Most 2 Distinct Types",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Expand right and count fruit frequencies in a dictionary. Whenever more than 2 distinct types are in the window, decrement counts[fruits[left]] and advance left until at most 2 types remain.",
      code: `from collections import defaultdict

def totalFruit(fruits: list[int]) -> int:
    counts = defaultdict(int)
    left = 0
    best = 0
    for right, fruit in enumerate(fruits):
        counts[fruit] += 1
        while len(counts) > 2:
            left_fruit = fruits[left]
            counts[left_fruit] -= 1
            if counts[left_fruit] == 0:
                del counts[left_fruit]
            left += 1
        best = max(best, right - left + 1)
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Expand over [1, 2] (2 distinct types)",
        explanation:
          "For fruits = [1, 2, 3, 2, 2], R moves from 0 to 1. Baskets hold {1:1, 2:1}, valid window length = 2.",
        array: {
          label: "fruits",
          cells: [1, 2, 3, 2, 2],
          window: [0, 1],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "L" },
            { index: 1, label: "R" },
          ],
        },
        state: [
          { label: "counts", value: "{1:1, 2:1}" },
          { label: "best", value: "2" },
        ],
        callout: "Two baskets full, still valid.",
      },
      {
        title: "Step 2: Third type (3) enters at R = 2 -> shrink L",
        explanation:
          "counts becomes {1:1, 2:1, 3:1} (size 3 > 2). Drop fruits[0] = 1, delete key 1, and advance L to 1.",
        array: {
          label: "fruits",
          cells: [1, 2, 3, 2, 2],
          window: [1, 2],
          highlights: [2],
          pointers: [
            { index: 1, label: "L" },
            { index: 2, label: "R" },
          ],
        },
        state: [
          { label: "counts", value: "{2:1, 3:1}" },
          { label: "best", value: "2" },
        ],
        callout: "Shrinking restored exactly 2 distinct fruit types.",
      },
      {
        title: "Step 3: Expand R across remaining 2s",
        explanation:
          "R visits index 3 (type 2) and index 4 (type 2). Both fit in {2, 3}. Window [1..4] has length 4.",
        array: {
          label: "fruits",
          cells: [1, 2, 3, 2, 2],
          window: [1, 4],
          highlights: [1, 2, 3, 4],
          pointers: [
            { index: 1, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "counts", value: "{2:3, 3:1}" },
          { label: "Return", value: "4" },
        ],
        callout: "Longest subarray with <= 2 distinct types has length 4.",
      },
    ],
  },

  // 930. Binary Subarrays With Sum
  930: {
    leetcodeId: 930,
    description:
      "Given a binary array nums (containing only 0s and 1s) and an integer goal, return the number of non-empty contiguous subarrays with a sum equal to goal.",
    examples: [
      {
        input: "nums = [1,0,1,0,1], goal = 2",
        output: "4",
        explanation:
          "The 4 subarrays with sum 2 are [1,0,1], [1,0,1,0], [0,1,0,1], and [1,0,1].",
      },
      {
        input: "nums = [0,0,0,0,0], goal = 0",
        output: "15",
        explanation: "Every non-empty subarray has sum 0; there are 5*6/2 = 15 of them.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 3 * 10^4",
      "nums[i] is either 0 or 1.",
      "0 <= goal <= nums.length",
    ],
    analogy: {
      title: "Counting Road Segments With Exactly K Milestones",
      story:
        "You drive along a highway passing mile markers (1s) and empty stretches (0s), noting your odometer's cumulative marker count at every stop. If you have seen P markers so far and want a trip segment with exactly goal markers, you just check your notebook for how many earlier stops had count P - goal.",
      mapping: [
        { concept: "prefix += num", realWorld: "Total markers passed from the start of the highway" },
        { concept: "freq[prefix - goal]", realWorld: "Number of earlier stops that create a valid segment ending here" },
        { concept: "atMost(goal) - atMost(goal - 1)", realWorld: "Alternative O(1)-space trick subtracting two sliding windows" },
      ],
    },
    simpleSolution: {
      title: "Nested Loop Over All Subarrays",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For every starting index i, accumulate the running sum as j advances and increment ans whenever the sum equals goal.",
      code: `def numSubarraysWithSum(nums: list[int], goal: int) -> int:
    ans = 0
    n = len(nums)
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += nums[j]
            if total == goal:
                ans += 1
            elif total > goal:
                break
    return ans`,
    },
    optimalSolution: {
      title: "Prefix Sum Frequency Map (or Two-Pass Sliding Window)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Because all numbers are non-negative, the number of subarrays with sum == goal equals atMost(goal) - atMost(goal - 1), where atMost(k) is a standard O(n) sliding window with O(1) space.",
      code: `def numSubarraysWithSum(nums: list[int], goal: int) -> int:
    def at_most(k: int) -> int:
        if k < 0:
            return 0
        left = total = count = 0
        for right, x in enumerate(nums):
            total += x
            while total > k:
                total -= nums[left]
                left += 1
            count += right - left + 1
        return count

    return at_most(goal) - at_most(goal - 1)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute running prefix sums",
        explanation:
          "For nums = [1, 0, 1, 0, 1] and goal = 2, prefix sums (starting with 0) are [0, 1, 1, 2, 2, 3].",
        array: {
          label: "Prefix sums",
          cells: [0, 1, 1, 2, 2, 3],
          highlights: [0],
          pointers: [{ index: 0, label: "init" }],
        },
        state: [
          { label: "goal", value: "2" },
          { label: "freq", value: "{0: 1}" },
          { label: "ans", value: "0" },
        ],
        callout: "Initialize freq[0] = 1 to count subarrays starting at index 0.",
      },
      {
        title: "Step 2: Reach prefix = 2 at indices 2 and 3",
        explanation:
          "At index 2 (prefix=2), prefix-goal = 0 appears 1 time -> ans += 1. At index 3 (prefix=2), freq[0] = 1 -> ans += 1 (total 2).",
        array: {
          label: "nums",
          cells: [1, 0, 1, 0, 1],
          window: [0, 3],
          highlights: [2, 3],
          pointers: [{ index: 3, label: "i=3" }],
        },
        state: [
          { label: "prefix", value: "2" },
          { label: "freq", value: "{0:1, 1:2, 2:2}" },
          { label: "ans", value: "2" },
        ],
        callout: "Trailing 0 at index 3 creates a second valid subarray [1,0,1,0].",
      },
      {
        title: "Step 3: Reach prefix = 3 at index 4",
        explanation:
          "prefix - goal = 3 - 2 = 1. Since prefix 1 appeared twice earlier, add freq[1] = 2 -> ans = 4.",
        array: {
          label: "nums",
          cells: [1, 0, 1, 0, 1],
          window: [1, 4],
          highlights: [4],
          pointers: [{ index: 4, label: "i=4" }],
        },
        state: [
          { label: "prefix", value: "3" },
          { label: "freq[1]", value: "2" },
          { label: "Return", value: "4" },
        ],
        callout: "All 4 valid subarrays counted in a single O(n) pass.",
      },
    ],
  },

  // 947. Most Stones Removed with Same Row or Column
  947: {
    leetcodeId: 947,
    description:
      "On a 2D plane, n stones are placed at integer coordinates stones[i] = [xi, yi] (at most one stone per coordinate). A stone can be removed if it shares either the same row or the same column as another stone that has not been removed. Return the largest possible number of stones that can be removed.",
    examples: [
      {
        input: "stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]",
        output: "5",
        explanation:
          "All 6 stones form 1 connected component via shared rows/columns, so 6 - 1 = 5 stones can be removed.",
      },
      {
        input: "stones = [[0,0],[0,2],[1,1],[2,0],[2,2]]",
        output: "3",
        explanation:
          "The 4 corner stones form 1 component (3 removable) and [1,1] is isolated (0 removable); total = 5 - 2 = 3.",
      },
    ],
    constraints: [
      "1 <= stones.length <= 1000",
      "0 <= xi, yi <= 10^4",
      "No two stones are at the same coordinate.",
    ],
    analogy: {
      title: "Collapsing Islands of Connected Dominoes",
      story:
        "Imagine stones on a chessboard where any two stones in the same row or column are linked by a laser beam. Within any connected cluster of stones, you can always peel stones off from the edges of a spanning tree until only 1 final anchor stone remains. Thus, every cluster leaves behind exactly 1 stone.",
      mapping: [
        { concept: "Union(row, ~col)", realWorld: "Connecting a stone's row-node and column-node with a laser link" },
        { concept: "Connected components C", realWorld: "Independent clusters that cannot reach each other" },
        { concept: "Answer = n - C", realWorld: "Total stones minus the 1 surviving stone per cluster" },
      ],
    },
    simpleSolution: {
      title: "Build Adjacency Graph + DFS Components",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Two stones are connected if they share a row or column. Run DFS to count connected components C, then return n - C.",
      code: `def removeStones(stones: list[list[int]]) -> int:
    n = len(stones)
    visited = [False] * n

    def dfs(i: int) -> None:
        visited[i] = True
        for j in range(n):
            if not visited[j] and (stones[i][0] == stones[j][0] or stones[i][1] == stones[j][1]):
                dfs(j)

    components = 0
    for i in range(n):
        if not visited[i]:
            components += 1
            dfs(i)
    return n - components`,
    },
    optimalSolution: {
      title: "Union-Find Over Row & Column Coordinates",
      language: "python",
      timeComplexity: "O(n * alpha(n))",
      spaceComplexity: "O(n)",
      intuition:
        "Treat each row r and each column (~c, using bitwise NOT to separate columns from rows) as DSU nodes. Union r with ~c for every stone; the number of distinct roots among active rows/cols is the component count C.",
      code: `def removeStones(stones: list[list[int]]) -> int:
    parent = {}

    def find(x: int) -> int:
        if x not in parent:
            parent[x] = x
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a: int, b: int) -> None:
        parent[find(a)] = find(b)

    for r, c in stones:
        union(r, ~c)

    roots = {find(r) for r, _ in stones}
    return len(stones) - len(roots)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Place 5 stones on a 3x3 grid",
        explanation:
          "Stones at (0,0), (0,2), (1,1), (2,0), (2,2). Stones sharing a row or column can reach each other.",
        grid: {
          label: "Stone coordinates",
          rows: [
            ["S", ".", "S"],
            [".", "S", "."],
            ["S", ".", "S"],
          ],
          highlights: [
            [0, 0],
            [0, 2],
            [2, 0],
            [2, 2],
          ],
          legend: [
            { symbol: "S", meaning: "Stone" },
            { symbol: ".", meaning: "Empty" },
          ],
        },
        state: [
          { label: "n", value: "5 stones" },
          { label: "Goal", value: "Count components C" },
        ],
        callout: "Corner stones share rows/cols; center stone (1,1) is alone.",
      },
      {
        title: "Step 2: Union row and column nodes",
        explanation:
          "Corner stones union r0-~c0, r0-~c2, r2-~c0, r2-~c2 into 1 component. Center stone unions r1-~c1 into a 2nd component.",
        graph: {
          label: "Row/Col DSU components",
          nodes: [
            { id: "r0", label: "r0", x: 50, y: 40, highlight: true },
            { id: "c0", label: "~c0", x: 160, y: 40, highlight: true },
            { id: "r2", label: "r2", x: 160, y: 120, highlight: true },
            { id: "c2", label: "~c2", x: 50, y: 120, highlight: true },
            { id: "r1", label: "r1", x: 280, y: 40 },
            { id: "c1", label: "~c1", x: 280, y: 120 },
          ],
          edges: [
            { from: "r0", to: "c0" },
            { from: "r0", to: "c2" },
            { from: "r2", to: "c0" },
            { from: "r2", to: "c2" },
            { from: "r1", to: "c1" },
          ],
        },
        state: [
          { label: "Component 1", value: "{(0,0),(0,2),(2,0),(2,2)}" },
          { label: "Component 2", value: "{(1,1)}" },
        ],
        callout: "2 distinct roots found across all stones.",
      },
      {
        title: "Step 3: Compute removable stones = n - C",
        explanation:
          "Each component must leave 1 stone behind. Total removable = 5 - 2 = 3.",
        grid: {
          label: "1 survivor per component",
          rows: [
            ["x", ".", "x"],
            [".", "K", "."],
            ["x", ".", "K"],
          ],
          highlights: [
            [1, 1],
            [2, 2],
          ],
          legend: [
            { symbol: "x", meaning: "Removed (3)" },
            { symbol: "K", meaning: "Kept (2)" },
          ],
        },
        state: [
          { label: "Components C", value: "2" },
          { label: "Return", value: "5 - 2 = 3" },
        ],
        callout: "O(n * alpha(n)) time using row/column Union-Find.",
      },
    ],
  },

  // 968. Binary Tree Cameras
  968: {
    leetcodeId: 968,
    description:
      "You are given the root of a binary tree. You can install cameras on tree nodes, where each camera monitors its parent, itself, and its immediate children. Return the minimum number of cameras needed to monitor all nodes of the tree.",
    examples: [
      {
        input: "root = [0,0,null,0,0]",
        output: "1",
        explanation: "One camera placed on the left child of the root covers all 4 nodes.",
      },
      {
        input: "root = [0,0,null,0,null,0,null,null,0]",
        output: "2",
        explanation: "At least 2 cameras are needed to cover the 5-node chain.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 1000].",
      "Node.val == 0",
    ],
    analogy: {
      title: "Placing Streetlamps From Dead-Ends Upward",
      story:
        "You are installing security lamps along a branching hallway network. Putting a lamp at a dead-end leaf only lights the leaf and its parent, whereas putting that same lamp one step higher at the parent lights the leaf, the parent, the sibling, AND the grandparent! So you always push lamps upward from the leaves, placing one only when a child is left in the dark.",
      mapping: [
        { concept: "State 0 (Uncovered)", realWorld: "A dark room asking its parent to install a lamp" },
        { concept: "State 1 (Has Camera)", realWorld: "A room with a lamp, lighting itself, children, and parent" },
        { concept: "State 2 (Covered)", realWorld: "A lit room (or null boundary) needing no help from above" },
      ],
    },
    simpleSolution: {
      title: "Tree DP With 3 States Per Node",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "For each subtree, compute 3 costs: (0) node has camera, (1) node covered by child, (2) node uncovered (parent must cover). Combine left and right child tuples bottom-up.",
      code: `def minCameraCover(root) -> int:
    INF = 10**9

    def dfs(node):
        if not node:
            return (INF, 0, 0)  # (has_cam, covered, uncovered)
        l_cam, l_cov, l_unc = dfs(node.left)
        r_cam, r_cov, r_unc = dfs(node.right)

        has_cam = 1 + min(l_cam, l_cov, l_unc) + min(r_cam, r_cov, r_unc)
        covered = min(l_cam + min(r_cam, r_cov), r_cam + min(l_cam, l_cov))
        uncovered = l_cov + r_cov
        return (has_cam, covered, uncovered)

    cam, cov, _ = dfs(root)
    return min(cam, cov)`,
    },
    optimalSolution: {
      title: "Greedy Post-Order DFS (3 States)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Run post-order DFS returning 0 (needs camera), 1 (has camera), or 2 (covered). Place a camera at a node if either child returns 0; return 2 if either child has a camera (1); otherwise return 0. Finally, add 1 if the root itself returns 0.",
      code: `def minCameraCover(root) -> int:
    cameras = 0

    def dfs(node) -> int:
        nonlocal cameras
        if not node:
            return 2  # null nodes are already covered
        left = dfs(node.left)
        right = dfs(node.right)
        if left == 0 or right == 0:
            cameras += 1
            return 1  # place camera here
        if left == 1 or right == 1:
            return 2  # covered by a child's camera
        return 0  # uncovered; ask parent for help

    if dfs(root) == 0:
        cameras += 1
    return cameras`,
    },
    diagramSteps: [
      {
        title: "Step 1: Leaves return 0 (uncovered)",
        explanation:
          "Never place cameras on leaves greedily. Both leaf nodes C and D return 0, asking their parent B to cover them.",
        graph: {
          label: "Bottom-up states",
          nodes: [
            { id: "A", label: "A", x: 160, y: 30 },
            { id: "B", label: "B", x: 100, y: 95 },
            { id: "C", label: "C:0", x: 50, y: 160, highlight: true },
            { id: "D", label: "D:0", x: 150, y: 160, highlight: true },
          ],
          edges: [
            { from: "A", to: "B" },
            { from: "B", to: "C" },
            { from: "B", to: "D" },
          ],
        },
        state: [
          { label: "C, D", value: "return 0 (need cover)" },
          { label: "cameras", value: "0" },
        ],
        callout: "Deferring cameras from leaves to parents strictly dominates.",
      },
      {
        title: "Step 2: Parent B sees 0 -> installs camera (returns 1)",
        explanation:
          "Because B has an uncovered child, B places a camera (cameras = 1) and returns 1 to its parent A.",
        graph: {
          label: "Camera placed at B",
          nodes: [
            { id: "A", label: "A", x: 160, y: 30 },
            { id: "B", label: "B:CAM", x: 100, y: 95, highlight: true },
            { id: "C", label: "C:ok", x: 50, y: 160 },
            { id: "D", label: "D:ok", x: 150, y: 160 },
          ],
          edges: [
            { from: "A", to: "B" },
            { from: "B", to: "C" },
            { from: "B", to: "D" },
          ],
        },
        state: [
          { label: "B", value: "installs camera -> returns 1" },
          { label: "cameras", value: "1" },
        ],
        callout: "One camera at B covers C, D, B, and A simultaneously.",
      },
      {
        title: "Step 3: Root A sees child state 1 -> covered (returns 2)",
        explanation:
          "Root A receives left = 1 and right = 2 (null), so A is already covered and returns 2. Total cameras = 1.",
        graph: {
          label: "All nodes monitored",
          nodes: [
            { id: "A", label: "A:2", x: 160, y: 30, highlight: true },
            { id: "B", label: "B:CAM", x: 100, y: 95, highlight: true },
            { id: "C", label: "C:ok", x: 50, y: 160 },
            { id: "D", label: "D:ok", x: 150, y: 160 },
          ],
          edges: [
            { from: "A", to: "B" },
            { from: "B", to: "C" },
            { from: "B", to: "D" },
          ],
        },
        state: [
          { label: "dfs(root)", value: "2 (covered)" },
          { label: "Return", value: "1" },
        ],
        callout: "Single O(n) post-order pass finds the exact minimum.",
      },
    ],
  },

  // 973. K Closest Points to Origin
  973: {
    leetcodeId: 973,
    description:
      "Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane and an integer k, return the k closest points to the origin (0, 0) by Euclidean distance. The answer may be returned in any order.",
    examples: [
      {
        input: "points = [[1,3],[-2,2]], k = 1",
        output: "[[-2,2]]",
        explanation:
          "Squared distances are 1^2+3^2 = 10 and (-2)^2+2^2 = 8. [-2,2] is closer.",
      },
      {
        input: "points = [[3,3],[5,-1],[-2,4]], k = 2",
        output: "[[3,3],[-2,4]]",
        explanation:
          "Squared distances are 18, 26, and 20; the 2 closest are [3,3] and [-2,4].",
      },
    ],
    constraints: [
      "1 <= k <= points.length <= 10^4",
      "-10^4 <= xi, yi <= 10^4",
    ],
    analogy: {
      title: "Keeping a VIP Shortlist of the K Nearest Coffee Shops",
      story:
        "You want the k nearest coffee shops without sorting all 10,000 cafes in the city. You keep a shortlist of size k with the farthest shop on the shortlist pinned at the top. Whenever you inspect a new cafe that is closer than the pinned farthest one, you evict the farthest and insert the new cafe.",
      mapping: [
        { concept: "x*x + y*y", realWorld: "Comparing squared distances avoids costly square roots" },
        { concept: "Max-heap of size k", realWorld: "Shortlist with the farthest candidate always on top" },
        { concept: "Push (-dist, x, y), pop if len > k", realWorld: "Evicting the worst candidate whenever shortlist exceeds k" },
      ],
    },
    simpleSolution: {
      title: "Sort All Points by Squared Distance",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort the entire points list by x^2 + y^2 and slice the first k points.",
      code: `def kClosest(points: list[list[int]], k: int) -> list[list[int]]:
    points.sort(key=lambda p: p[0] * p[0] + p[1] * p[1])
    return points[:k]`,
    },
    optimalSolution: {
      title: "Size-K Max-Heap (Negated Squared Distance)",
      language: "python",
      timeComplexity: "O(n log k)",
      spaceComplexity: "O(k)",
      intuition:
        "Maintain a max-heap (using negated distances in Python's min-heap) of at most k points. Each point only costs O(log k) to push/evict, which beats full sorting when k << n.",
      code: `import heapq

def kClosest(points: list[list[int]], k: int) -> list[list[int]]:
    heap = []  # (-dist_sq, x, y)
    for x, y in points:
        dist = -(x * x + y * y)
        if len(heap) < k:
            heapq.heappush(heap, (dist, x, y))
        elif dist > heap[0][0]:
            heapq.heapreplace(heap, (dist, x, y))
    return [[x, y] for _, x, y in heap]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Fill size-k heap with first k = 2 points",
        explanation:
          "Input [[3,3], [5,-1], [-2,4]], k = 2. Push (-18, 3, 3) and (-26, 5, -1). Heap root is -26 (farthest).",
        array: {
          label: "Max-heap (negated dist^2)",
          cells: ["-26:[5,-1]", "-18:[3,3]"],
          highlights: [0],
          pointers: [{ index: 0, label: "root (farthest)" }],
        },
        state: [
          { label: "len(heap)", value: "2 == k" },
          { label: "Worst in heap", value: "dist^2 = 26" },
        ],
        callout: "Python's min-heap with negative keys puts the largest distance at index 0.",
      },
      {
        title: "Step 2: Compare [-2, 4] (dist^2 = 20) against root",
        explanation:
          "-20 > -26 (i.e., 20 < 26), so [-2, 4] is closer than [5, -1]. Replace root with (-20, -2, 4).",
        array: {
          label: "Max-heap after heapreplace",
          cells: ["-20:[-2,4]", "-18:[3,3]"],
          highlights: [0],
          pointers: [{ index: 0, label: "new root" }],
        },
        state: [
          { label: "Evicted", value: "[5, -1] (dist^2 = 26)" },
          { label: "Inserted", value: "[-2, 4] (dist^2 = 20)" },
        ],
        callout: "heapreplace pops and pushes in a single O(log k) sift.",
      },
      {
        title: "Step 3: Extract the k remaining points",
        explanation:
          "All points processed. Extract coordinates from the heap: [[-2, 4], [3, 3]].",
        array: {
          label: "Result points",
          cells: ["[-2,4]", "[3,3]"],
          highlights: [0, 1],
        },
        state: [
          { label: "Time", value: "O(n log k)" },
          { label: "Return", value: "[[-2,4], [3,3]]" },
        ],
        callout: "Never sorted the whole array; kept only k candidates in memory.",
      },
    ],
  },

  // 974. Subarray Sums Divisible by K
  974: {
    leetcodeId: 974,
    description:
      "Given an integer array nums and an integer k, return the number of non-empty contiguous subarrays whose sum is divisible by k.",
    examples: [
      {
        input: "nums = [4,5,0,-2,-3,1], k = 5",
        output: "7",
        explanation:
          "There are 7 subarrays with sum divisible by 5: [4,5,0,-2,-3,1], [5], [5,0], [5,0,-2,-3], [0], [0,-2,-3], [-2,-3].",
      },
      {
        input: "nums = [5], k = 9",
        output: "0",
        explanation: "The only subarray [5] is not divisible by 9.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 3 * 10^4",
      "-10^4 <= nums[i] <= 10^4",
      "2 <= k <= 10^4",
    ],
    analogy: {
      title: "Clock Hands Landing on the Same Hour Twice",
      story:
        "Picture a k-hour clock where each number in the array rotates the hand forward or backward. Whenever the clock hand lands on the exact same hour it visited earlier, the net rotation between those two moments MUST be a full multiple of k hours! So you just count how many times each clock position has already been visited.",
      mapping: [
        { concept: "rem = prefix % k", realWorld: "Current hour on the k-hour clock (normalized to 0..k-1)" },
        { concept: "ans += count[rem]", realWorld: "Pairing today's clock position with every prior visit to that hour" },
        { concept: "count[0] = 1 initially", realWorld: "Starting the clock at 0 before the first element" },
      ],
    },
    simpleSolution: {
      title: "Check Every Subarray Sum",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Enumerate all pairs (i, j), maintain the running sum from i to j, and increment ans whenever total % k == 0.",
      code: `def subarraysDivByK(nums: list[int], k: int) -> int:
    ans = 0
    n = len(nums)
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += nums[j]
            if total % k == 0:
                ans += 1
    return ans`,
    },
    optimalSolution: {
      title: "Prefix Sum Modulo Frequency Array",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      intuition:
        "Subarray [i+1..j] is divisible by k iff prefix[j] % k == prefix[i] % k. In Python, x % k is always in [0, k-1] even for negative x. Track frequencies of each remainder in an array of size k.",
      code: `def subarraysDivByK(nums: list[int], k: int) -> int:
    freq = [0] * k
    freq[0] = 1
    prefix = 0
    ans = 0
    for x in nums:
        prefix = (prefix + x) % k
        ans += freq[prefix]
        freq[prefix] += 1
    return ans`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize freq[0] = 1",
        explanation:
          "For nums = [4, 5, 0, -2, -3, 1], k = 5. Start with prefix = 0 and freq = [1, 0, 0, 0, 0].",
        array: {
          label: "nums",
          cells: [4, 5, 0, -2, -3, 1],
          highlights: [0],
          pointers: [{ index: 0, label: "i=0" }],
        },
        state: [
          { label: "rem after 4", value: "4 % 5 = 4" },
          { label: "ans", value: "0 + freq[4](0) = 0" },
          { label: "freq[4]", value: "1" },
        ],
        callout: "First remainder 4 has no prior match yet.",
      },
      {
        title: "Step 2: Repeated remainder 4 accumulates matches",
        explanation:
          "After 5 -> rem 4 (ans += 1, freq[4]=2). After 0 -> rem 4 (ans += 2, freq[4]=3). After -2 -> rem 2. After -3 -> rem 4 (ans += 3, freq[4]=4).",
        array: {
          label: "nums",
          cells: [4, 5, 0, -2, -3, 1],
          window: [0, 4],
          highlights: [1, 2, 4],
          pointers: [{ index: 4, label: "i=4" }],
        },
        state: [
          { label: "rem", value: "4" },
          { label: "freq[4]", value: "4" },
          { label: "ans", value: "1 + 2 + 3 = 6" },
        ],
        callout: "Every pair of matching remainders forms a valid subarray.",
      },
      {
        title: "Step 3: Last element +1 brings remainder to 0",
        explanation:
          "(4 + 1) % 5 = 0. freq[0] is 1 (from the initial empty prefix), so ans += 1 -> total 7.",
        array: {
          label: "nums",
          cells: [4, 5, 0, -2, -3, 1],
          window: [0, 5],
          highlights: [5],
          pointers: [{ index: 5, label: "i=5" }],
        },
        state: [
          { label: "rem", value: "0" },
          { label: "freq[0]", value: "1 -> 2" },
          { label: "Return", value: "7" },
        ],
        callout: "O(n) time and O(k) space with a fixed-size remainder array.",
      },
    ],
  },

  // 987. Vertical Order Traversal of a Binary Tree
  987: {
    leetcodeId: 987,
    description:
      "Given the root of a binary tree, calculate its vertical order traversal. The root is at (row=0, col=0); for any node at (row, col), its left child is at (row+1, col-1) and right child is at (row+1, col+1). Group nodes by column from leftmost to rightmost; within each column, sort by row top-to-bottom, and break ties at the same (row, col) by node value ascending.",
    examples: [
      {
        input: "root = [3,9,20,null,null,15,7]",
        output: "[[9],[3,15],[20],[7]]",
        explanation:
          "Columns are -1:[9], 0:[3,15], 1:[20], 2:[7].",
      },
      {
        input: "root = [1,2,3,4,5,6,7]",
        output: "[[4],[2],[1,5,6],[3],[7]]",
        explanation:
          "Nodes 5 and 6 share (row=2, col=0); sorted by value they appear as 5 then 6.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 1000].",
      "0 <= Node.val <= 1000",
    ],
    analogy: {
      title: "Sorting Framed Photos on a Grid Wall by Column",
      story:
        "Imagine hanging family tree photos on a tiled wall where each left branch steps one tile left and one row down, and each right branch steps one tile right and one row down. To read the wall column-by-column, you tag every photo with its (column, row, name) sticker, sort all stickers once, and group them by column.",
      mapping: [
        { concept: "(col, row, node.val)", realWorld: "Exact sorting key: left-to-right, top-to-bottom, then tie-break by value" },
        { concept: "BFS/DFS traversal", realWorld: "Walking the tree once to attach coordinate stickers to every node" },
        { concept: "Group by col", realWorld: "Collecting each vertical strip into its own output list" },
      ],
    },
    simpleSolution: {
      title: "DFS Collect All Tuples + Global Sort",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Traverse the tree recording (col, row, val) for every node. Sort the tuple list directly—Python's lexicographical tuple order matches the exact problem rules—then group by col.",
      code: `from collections import defaultdict

def verticalTraversal(root) -> list[list[int]]:
    nodes = []

    def dfs(node, row: int, col: int) -> None:
        if not node:
            return
        nodes.append((col, row, node.val))
        dfs(node.left, row + 1, col - 1)
        dfs(node.right, row + 1, col + 1)

    dfs(root, 0, 0)
    nodes.sort()
    cols = defaultdict(list)
    for col, _, val in nodes:
        cols[col].append(val)
    return list(cols.values())`,
    },
    optimalSolution: {
      title: "BFS Grouped by Column + Per-Column Sort",
      language: "python",
      timeComplexity: "O(n log(n / C))",
      spaceComplexity: "O(n)",
      intuition:
        "Use BFS with (node, row, col) while tracking min_col and max_col. Bucket (row, val) into cols[col], then sort only within each column and iterate col from min_col to max_col without sorting column keys.",
      code: `from collections import defaultdict, deque

def verticalTraversal(root) -> list[list[int]]:
    cols = defaultdict(list)
    q = deque([(root, 0, 0)])
    min_c = max_c = 0

    while q:
        node, r, c = q.popleft()
        cols[c].append((r, node.val))
        min_c = min(min_c, c)
        max_c = max(max_c, c)
        if node.left:
            q.append((node.left, r + 1, c - 1))
        if node.right:
            q.append((node.right, r + 1, c + 1))

    result = []
    for c in range(min_c, max_c + 1):
        cols[c].sort()
        result.append([val for _, val in cols[c]])
    return result`,
    },
    diagramSteps: [
      {
        title: "Step 1: Assign (row, col) coordinates via BFS",
        explanation:
          "Root 3 is at (0,0). Left child 9 is (1,-1); right child 20 is (1,1). Children of 20 are 15 at (2,0) and 7 at (2,2).",
        graph: {
          label: "Tree with (row, col)",
          nodes: [
            { id: "3", label: "3 (0,0)", x: 140, y: 25, highlight: true },
            { id: "9", label: "9 (1,-1)", x: 60, y: 85 },
            { id: "20", label: "20 (1,1)", x: 220, y: 85 },
            { id: "15", label: "15 (2,0)", x: 140, y: 150, highlight: true },
            { id: "7", label: "7 (2,2)", x: 300, y: 150 },
          ],
          edges: [
            { from: "3", to: "9" },
            { from: "3", to: "20" },
            { from: "20", to: "15" },
            { from: "20", to: "7" },
          ],
        },
        state: [
          { label: "min_c..max_c", value: "-1..2" },
          { label: "col 0", value: "[(0,3), (2,15)]" },
        ],
        callout: "Nodes 3 and 15 both land in column 0.",
      },
      {
        title: "Step 2: Sort each column by (row, val)",
        explanation:
          "Within every column bucket, sorting by (row, val) orders top-to-bottom and breaks same-cell ties by value.",
        array: {
          label: "Column buckets (-1 to 2)",
          cells: ["c-1: [9]", "c0: [3,15]", "c1: [20]", "c2: [7]"],
          highlights: [1],
        },
        state: [
          { label: "col -1", value: "[9]" },
          { label: "col 0", value: "[3, 15]" },
          { label: "col 1, 2", value: "[20], [7]" },
        ],
        callout: "Tracking min_c..max_c lets us emit columns in order without sorting keys.",
      },
      {
        title: "Step 3: Emit final vertical lists",
        explanation:
          "Strip row indices and return [[9], [3, 15], [20], [7]].",
        array: {
          label: "Output columns",
          cells: ["[9]", "[3,15]", "[20]", "[7]"],
          highlights: [0, 1, 2, 3],
        },
        state: [
          { label: "Return", value: "[[9],[3,15],[20],[7]]" },
        ],
        callout: "Clean per-column bucketing handles same-(row,col) ties automatically.",
      },
    ],
  },

  // 990. Satisfiability of Equality Equations
  990: {
    leetcodeId: 990,
    description:
      'You are given an array of strings equations representing relationships between lowercase variables, where each string has length 4 and takes one of two forms: "xi==yi" or "xi!=yi". Return true if it is possible to assign integers to variable names so as to satisfy all the given equations, or false otherwise.',
    examples: [
      {
        input: 'equations = ["a==b","b!=a"]',
        output: "false",
        explanation: "a == b and b != a directly contradict each other.",
      },
      {
        input: 'equations = ["b==a","a==b"]',
        output: "true",
        explanation: "Assigning a = 1 and b = 1 satisfies both equations.",
      },
    ],
    constraints: [
      "1 <= equations.length <= 500",
      "equations[i].length == 4",
      "equations[i][0] and equations[i][3] are lowercase English letters.",
      'equations[i][1] is "=" or "!", and equations[i][2] is "=".',
    ],
    analogy: {
      title: "Checking Guest Seating Alliances and Rivalries",
      story:
        "You are seating 26 guests (a–z). First, you read every 'must sit at the same table' (==) rule and merge those friends into shared tables. Only after all friendships are merged do you read the 'must NOT sit together' (!=) rules—if any two rivals ended up at the same table, the seating plan is impossible.",
      mapping: [
        { concept: "Pass 1: union(x, y) for ==", realWorld: "Merging friends who must share a table" },
        { concept: "Pass 2: find(x) == find(y) for !=", realWorld: "Checking whether any two rivals landed at the same table" },
        { concept: "26-element parent array", realWorld: "Table assignments for guests a through z" },
      ],
    },
    simpleSolution: {
      title: "Graph Coloring / DFS Components for Equalities",
      language: "python",
      timeComplexity: "O(n + 26)",
      spaceComplexity: "O(n + 26)",
      intuition:
        "Build an undirected graph from all '==' equations, assign each connected component a color ID via DFS, then verify no '!=' equation connects two variables of the same color.",
      code: `from collections import defaultdict

def equationsPossible(equations: list[str]) -> bool:
    graph = defaultdict(list)
    for eq in equations:
        if eq[1] == "=":
            graph[eq[0]].append(eq[3])
            graph[eq[3]].append(eq[0])

    color = {}
    cid = 0
    for ch in list(graph.keys()):
        if ch not in color:
            stack = [ch]
            color[ch] = cid
            while stack:
                u = stack.pop()
                for v in graph[u]:
                    if v not in color:
                        color[v] = cid
                        stack.append(v)
            cid += 1

    for eq in equations:
        if eq[1] == "!":
            a, b = eq[0], eq[3]
            if a == b or (a in color and b in color and color[a] == color[b]):
                return False
    return True`,
    },
    optimalSolution: {
      title: "Two-Pass Union-Find Over 26 Letters",
      language: "python",
      timeComplexity: "O(n * alpha(26))",
      spaceComplexity: "O(1)",
      intuition:
        "Process all '==' equations first to union variables into equivalence classes in a 26-element DSU. Then process all '!=' equations; if find(a) == find(b), return False.",
      code: `def equationsPossible(equations: list[str]) -> bool:
    parent = list(range(26))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for eq in equations:
        if eq[1] == "=":
            a, b = ord(eq[0]) - 97, ord(eq[3]) - 97
            parent[find(a)] = find(b)

    for eq in equations:
        if eq[1] == "!":
            a, b = ord(eq[0]) - 97, ord(eq[3]) - 97
            if find(a) == find(b):
                return False
    return True`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pass 1 — Union all '==' equations",
        explanation:
          'Given ["a==b", "b==c", "a!=c"], first union(a, b) and union(b, c) so {a, b, c} share one root.',
        graph: {
          label: "Equivalence class after Pass 1",
          nodes: [
            { id: "a", label: "a", x: 70, y: 80, highlight: true },
            { id: "b", label: "b", x: 170, y: 80, highlight: true },
            { id: "c", label: "c (root)", x: 270, y: 80, highlight: true },
          ],
          edges: [
            { from: "a", to: "b", label: "==" },
            { from: "b", to: "c", label: "==" },
          ],
        },
        state: [
          { label: "find(a)", value: "c" },
          { label: "find(c)", value: "c" },
        ],
        callout: "Always process all '==' rules before checking any '!=' rule.",
      },
      {
        title: "Step 2: Pass 2 — Check '!=' equations",
        explanation:
          'Check "a!=c": find(a) is c and find(c) is c. Same root -> contradiction detected!',
        graph: {
          label: "Conflict check: a != c",
          nodes: [
            { id: "a", label: "a", x: 70, y: 80, highlight: true },
            { id: "b", label: "b", x: 170, y: 80 },
            { id: "c", label: "c", x: 270, y: 80, highlight: true },
          ],
          edges: [
            { from: "a", to: "b", label: "==" },
            { from: "b", to: "c", label: "==" },
            { from: "a", to: "c", label: "!= FAIL" },
          ],
        },
        state: [
          { label: "Check", value: "find(a) == find(c)" },
          { label: "Return", value: "False" },
        ],
        callout: "Contradiction caught immediately in O(1) space.",
      },
      {
        title: "Step 3: Edge case — self-inequality 'a!=a'",
        explanation:
          "Because every letter starts as its own root, find(a) == find(a) is automatically True and returns False.",
        array: {
          label: "Initial parent[0..2]",
          cells: ["a->a", "b->b", "c->c"],
          highlights: [0],
        },
        state: [
          { label: 'Input "a!=a"', value: "find(a) == find(a)" },
          { label: "Return", value: "False" },
        ],
        callout: "No special-case code needed for self-inequalities.",
      },
    ],
  },

  // 1011. Capacity To Ship Packages Within D Days
  1011: {
    leetcodeId: 1011,
    description:
      "A conveyor belt has packages with weights[i] that must be shipped in order within days days. Each day, we load the ship with consecutive packages up to its maximum weight capacity. Return the least weight capacity of the ship that will result in all packages being shipped within days days.",
    examples: [
      {
        input: "weights = [1,2,3,4,5,6,7,8,9,10], days = 5",
        output: "15",
        explanation:
          "Capacity 15 ships in 5 days: [1..5], [6,7], [8], [9], [10]. Capacity 14 requires 6 days.",
      },
      {
        input: "weights = [3,2,2,4,1,4], days = 3",
        output: "6",
        explanation: "Day 1: [3,2], Day 2: [2,4], Day 3: [1,4] -> 3 days with capacity 6.",
      },
    ],
    constraints: [
      "1 <= days <= weights.length <= 5 * 10^4",
      "1 <= weights[i] <= 500",
    ],
    analogy: {
      title: "Choosing the Smallest Moving Truck for D Trips",
      story:
        "You must move a fixed sequence of boxes in D trips without reordering them. The truck must be at least as large as the heaviest single box, and never needs to exceed the total weight of all boxes combined. Since a bigger truck never needs MORE trips, you binary search the truck size between max(weights) and sum(weights).",
      mapping: [
        { concept: "Search range [max(w), sum(w)]", realWorld: "Smallest possible truck (1 box) to largest needed (all boxes)" },
        { concept: "Greedy daily loading check", realWorld: "Packing boxes in order until the next box would overload the truck" },
        { concept: "days_needed <= days", realWorld: "Verifying the truck finishes all boxes within D trips" },
      ],
    },
    simpleSolution: {
      title: "Linearly Test Capacities From max(weights)",
      language: "python",
      timeComplexity: "O(n * sum(weights))",
      spaceComplexity: "O(1)",
      intuition:
        "Start at cap = max(weights) and increment by 1 until greedily packing packages in order takes at most days days.",
      code: `def shipWithinDays(weights: list[int], days: int) -> int:
    cap = max(weights)
    while True:
        used_days, curr = 1, 0
        for w in weights:
            if curr + w > cap:
                used_days += 1
                curr = 0
            curr += w
        if used_days <= days:
            return cap
        cap += 1`,
    },
    optimalSolution: {
      title: "Binary Search on Ship Capacity",
      language: "python",
      timeComplexity: "O(n log(sum(weights)))",
      spaceComplexity: "O(1)",
      intuition:
        "Feasibility is monotonic in capacity. Binary search [max(weights), sum(weights)] using a linear greedy simulation to count how many days a candidate capacity needs.",
      code: `def shipWithinDays(weights: list[int], days: int) -> int:
    def can_ship(cap: int) -> bool:
        used_days, curr = 1, 0
        for w in weights:
            if curr + w > cap:
                used_days += 1
                curr = 0
            curr += w
        return used_days <= days

    left, right = max(weights), sum(weights)
    while left < right:
        mid = (left + right) // 2
        if can_ship(mid):
            right = mid
        else:
            left = mid + 1
    return left`,
    },
    diagramSteps: [
      {
        title: "Step 1: Set bounds [max=4, sum=16]",
        explanation:
          "For weights = [3, 2, 2, 4, 1, 4], days = 3. Bounds are [4, 16]. Test mid = 10.",
        array: {
          label: "weights",
          cells: [3, 2, 2, 4, 1, 4],
          window: [0, 2],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "mid", value: "10" },
          { label: "Trips at cap=10", value: "[3,2,2], [4,1,4] -> 2 <= 3" },
          { label: "Update", value: "right = 10" },
        ],
        callout: "Capacity 10 easily fits in 2 days, so try smaller.",
      },
      {
        title: "Step 2: Narrow to [4..10], test mid = 7 then 5",
        explanation:
          "cap = 7 takes 3 days ([3,2,2], [4,1], [4]) -> right = 7. Next mid = 5 takes 4 days ([3,2], [2], [4,1], [4]) > 3 -> left = 6.",
        array: {
          label: "weights (testing cap = 5 -> 4 days)",
          cells: [3, 2, 2, 4, 1, 4],
          highlights: [2, 3],
        },
        state: [
          { label: "cap = 7", value: "3 days (OK)" },
          { label: "cap = 5", value: "4 days (Too small)" },
          { label: "Range", value: "[6, 7]" },
        ],
        callout: "cap = 5 overflows into a 4th day, eliminating 4..5.",
      },
      {
        title: "Step 3: Test mid = 6 -> feasible, return 6",
        explanation:
          "cap = 6 packs [3,2] (5), [2,4] (6), [1,4] (5) = 3 days <= 3. right = 6 == left -> return 6.",
        array: {
          label: "weights (3 days at cap = 6)",
          cells: ["3+2", "2+4", "1+4"],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "Loads", value: "5, 6, 5 (all <= 6)" },
          { label: "Return", value: "6" },
        ],
        callout: "Exact minimum capacity found in O(n log(sum)) time.",
      },
    ],
  },

  // 1020. Number of Enclaves
  1020: {
    leetcodeId: 1020,
    description:
      "You are given an m x n binary matrix grid where 0 represents sea and 1 represents land. A move consists of walking from one land cell to another 4-directionally adjacent land cell or walking off the boundary of the grid. Return the number of land cells in grid for which we cannot walk off the boundary in any number of moves.",
    examples: [
      {
        input: "grid = [[0,0,0,0],[1,0,1,0],[0,1,1,0],[0,0,0,0]]",
        output: "3",
        explanation:
          "The three 1s in the interior cannot reach the border; the single 1 at (1,0) is on the border.",
      },
      {
        input: "grid = [[0,1,1,0],[0,0,1,0],[0,0,1,0],[0,0,0,0]]",
        output: "0",
        explanation: "All 1s are connected to the top-border land cells and can walk off.",
      },
    ],
    constraints: [
      "m == grid.length, n == grid[i].length",
      "1 <= m, n <= 500",
      "grid[i][j] is either 0 or 1.",
    ],
    analogy: {
      title: "Flooding Coastal Land From the Ocean Rim",
      story:
        "Instead of testing every inland tile to see if a path reaches the coast, reverse the perspective: let ocean water pour in from every land tile sitting on the outer border of the map, submerging all connected land. Whatever dry land remains afterward is guaranteed to be completely landlocked.",
      mapping: [
        { concept: "Seed BFS/DFS from border 1s", realWorld: "Water entering from every coastal land cell" },
        { concept: "Flip reachable 1 -> 0", realWorld: "Submerging all land that can escape to the boundary" },
        { concept: "Count remaining 1s", realWorld: "Tallying the landlocked enclave tiles" },
      ],
    },
    simpleSolution: {
      title: "DFS Each Land Component & Track Boundary Touch",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "For every unvisited land cell, explore its entire connected component, counting its size and tracking whether any cell lies on the grid boundary; add size to the answer only if it never touched the border.",
      code: `def numEnclaves(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    ans = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                stack = [(r, c)]
                grid[r][c] = 0
                size = 0
                touches_border = False
                while stack:
                    cr, cc = stack.pop()
                    size += 1
                    if cr in (0, rows - 1) or cc in (0, cols - 1):
                        touches_border = True
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                            grid[nr][nc] = 0
                            stack.append((nr, nc))
                if not touches_border:
                    ans += size
    return ans`,
    },
    optimalSolution: {
      title: "Multi-Source Border Flood Fill (BFS)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Enqueue all land cells on the 4 borders and flood-fill them to 0. Every cell that remains 1 is an enclave, so simply return the sum of the grid.",
      code: `from collections import deque

def numEnclaves(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    q = deque()

    for r in range(rows):
        for c in range(cols):
            if (r in (0, rows - 1) or c in (0, cols - 1)) and grid[r][c] == 1:
                grid[r][c] = 0
                q.append((r, c))

    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 0
                q.append((nr, nc))

    return sum(sum(row) for row in grid)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Identify border land cells",
        explanation:
          "Scan the perimeter. Only cell (1,0) is land on the boundary. Mark it 0 and enqueue it.",
        grid: {
          label: "Initial grid",
          rows: [
            [0, 0, 0, 0],
            [1, 0, 1, 0],
            [0, 1, 1, 0],
            [0, 0, 0, 0],
          ],
          active: [1, 0],
          highlights: [[1, 0]],
        },
        state: [
          { label: "Queue", value: "[(1,0)]" },
          { label: "Border 1s", value: "1" },
        ],
        callout: "Only border 1s can initiate an escape.",
      },
      {
        title: "Step 2: Flood-fill from border seeds",
        explanation:
          "Pop (1,0). None of its 4 neighbors are land, so the BFS finishes immediately with (1,0) cleared to 0.",
        grid: {
          label: "After border flood-fill",
          rows: [
            [0, 0, 0, 0],
            [0, 0, 1, 0],
            [0, 1, 1, 0],
            [0, 0, 0, 0],
          ],
          highlights: [
            [1, 2],
            [2, 1],
            [2, 2],
          ],
        },
        state: [
          { label: "Queue", value: "[]" },
          { label: "Remaining 1s", value: "(1,2), (2,1), (2,2)" },
        ],
        callout: "Interior land was never reached by the border wave.",
      },
      {
        title: "Step 3: Sum remaining 1s",
        explanation:
          "Every remaining 1 is guaranteed to be trapped. Total enclaves = 3.",
        grid: {
          label: "Final enclave count = 3",
          rows: [
            [0, 0, 0, 0],
            [0, 0, "E", 0],
            [0, "E", "E", 0],
            [0, 0, 0, 0],
          ],
          highlights: [
            [1, 2],
            [2, 1],
            [2, 2],
          ],
        },
        state: [
          { label: "Return", value: "3" },
        ],
        callout: "Working inward from borders avoids redundant per-cell searches.",
      },
    ],
  },

  // 1046. Last Stone Weight
  1046: {
    leetcodeId: 1046,
    description:
      "You are given an array of integers stones where stones[i] is the weight of the ith stone. On each turn, we choose the two heaviest stones x <= y and smash them together: if x == y, both are destroyed; if x != y, x is destroyed and y becomes y - x. Return the weight of the last remaining stone, or 0 if no stones remain.",
    examples: [
      {
        input: "stones = [2,7,4,1,8,1]",
        output: "1",
        explanation:
          "Smash 8 & 7 -> 1; smash 4 & 2 -> 2; smash 2 & 1 -> 1; smash 1 & 1 -> 0; remaining stone is 1.",
      },
      {
        input: "stones = [1]",
        output: "1",
        explanation: "Only one stone exists, so return 1 immediately.",
      },
    ],
    constraints: [
      "1 <= stones.length <= 30",
      "1 <= stones[i] <= 1000",
    ],
    analogy: {
      title: "Tournament Bracket Always Pairing the Two Heaviest Contenders",
      story:
        "Picture a wrestling pit where the two heaviest champions always fight next, and the winner stays in the pit with their remaining stamina (weight difference). Instead of re-weighing and re-sorting everyone after each match, a max-heap keeps the top two contenders right at the surface in O(log n) time.",
      mapping: [
        { concept: "Negated min-heap (-w)", realWorld: "Simulating a max-heap in Python's heapq" },
        { concept: "Two heappop calls", realWorld: "Pulling out the two heaviest stones y and x" },
        { concept: "heappush(y - x) if y != x", realWorld: "Returning the surviving chipped stone to the pile" },
      ],
    },
    simpleSolution: {
      title: "Re-Sort Array Each Round",
      language: "python",
      timeComplexity: "O(n^2 log n)",
      spaceComplexity: "O(1)",
      intuition:
        "While at least 2 stones remain, sort the list, pop the two largest stones, and append their difference if non-zero.",
      code: `def lastStoneWeight(stones: list[int]) -> int:
    while len(stones) > 1:
        stones.sort()
        y = stones.pop()
        x = stones.pop()
        if y != x:
            stones.append(y - x)
    return stones[0] if stones else 0`,
    },
    optimalSolution: {
      title: "Max-Heap Simulation (Negated heapq)",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Heapify negated weights in O(n). Repeatedly pop the two smallest negative values (largest stones) and push -(y - x) whenever they differ.",
      code: `import heapq

def lastStoneWeight(stones: list[int]) -> int:
    heap = [-s for s in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        y = -heapq.heappop(heap)
        x = -heapq.heappop(heap)
        if y != x:
            heapq.heappush(heap, -(y - x))
    return -heap[0] if heap else 0`,
    },
    diagramSteps: [
      {
        title: "Step 1: Build max-heap from [2,7,4,1,8,1]",
        explanation:
          "Heapify negated values so the largest stones (8 and 7) sit at the top.",
        array: {
          label: "Max-heap (shown positive)",
          cells: [8, 7, 4, 1, 2, 1],
          highlights: [0, 1],
          pointers: [{ index: 0, label: "top" }],
        },
        state: [
          { label: "Pop 2", value: "y = 8, x = 7" },
          { label: "Push", value: "8 - 7 = 1" },
        ],
        callout: "heapify builds the initial heap in O(n) time.",
      },
      {
        title: "Step 2: Smash 4 & 2 -> 2, then 2 & 1 -> 1",
        explanation:
          "Next two heaviest are 4 and 2 -> push 2. Then 2 and 1 -> push 1. Heap now holds [1, 1, 1].",
        array: {
          label: "Heap after rounds 2 & 3",
          cells: [1, 1, 1],
          highlights: [0, 1],
        },
        state: [
          { label: "Pop 2", value: "y = 1, x = 1" },
          { label: "Push", value: "none (equal)" },
        ],
        callout: "Equal stones annihilate each other cleanly.",
      },
      {
        title: "Step 3: One stone remains -> return 1",
        explanation:
          "Only [1] is left in the heap; loop terminates and returns 1.",
        array: {
          label: "Final heap",
          cells: [1],
          highlights: [0],
        },
        state: [
          { label: "len(heap)", value: "1" },
          { label: "Return", value: "1" },
        ],
        callout: "At most n rounds, each O(log n) -> O(n log n) total.",
      },
    ],
  },

  // 1049. Last Stone Weight II
  1049: {
    leetcodeId: 1049,
    description:
      "You are given an array of integers stones where stones[i] is the weight of the ith stone. On each turn you may choose ANY two stones and smash them together (leaving |y - x| if unequal). Return the smallest possible weight of the left stone (or 0 if none remain).",
    examples: [
      {
        input: "stones = [2,7,4,1,8,1]",
        output: "1",
        explanation:
          "Partition into {2,4,1,1} (sum 8) and {7,8} (sum 15) -> or {2,7,1,1}=11 and {4,8}=12 -> difference 12 - 11 = 1.",
      },
      {
        input: "stones = [31,26,33,21,40]",
        output: "5",
        explanation:
          "Best two-group split is {31,26,21}=78 and {33,40}=73 -> |78 - 73| = 5.",
      },
    ],
    constraints: [
      "1 <= stones.length <= 30",
      "1 <= stones[i] <= 100",
    ],
    analogy: {
      title: "Balancing Two Pans of a Scale as Evenly as Possible",
      story:
        "Every time you smash two stones, one gets a '+' sign and the other gets a '-' sign in the final leftover weight. That means choosing the optimal smashing order is mathematically identical to splitting all stones into two piles on a balance scale to minimize |Pile A - Pile B|—which just means filling one pan as close to total/2 as possible (0/1 Knapsack)!",
      mapping: [
        { concept: "target = sum(stones) // 2", realWorld: "Ideal weight for the lighter pan of the balance scale" },
        { concept: "dp[s] = achievable subset sum s", realWorld: "Checking which pan weights can be built from the stones" },
        { concept: "total - 2 * best_s", realWorld: "Final imbalance |Pile B - Pile A| left after all smashes" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Memoized Subset Sum",
      language: "python",
      timeComplexity: "O(n * sum)",
      spaceComplexity: "O(n * sum)",
      intuition:
        "For each stone, either add it to the '+' group or the '-' group, memoizing (index, current_sum) to minimize |current_sum|.",
      code: `from functools import lru_cache

def lastStoneWeightII(stones: list[int]) -> int:
    total = sum(stones)
    target = total // 2

    @lru_cache(None)
    def best_sum(i: int, cur: int) -> int:
        if i == len(stones):
            return cur
        res = best_sum(i + 1, cur)
        if cur + stones[i] <= target:
            res = max(res, best_sum(i + 1, cur + stones[i]))
        return res

    s = best_sum(0, 0)
    return total - 2 * s`,
    },
    optimalSolution: {
      title: "1D 0/1 Knapsack DP (Reverse Iteration)",
      language: "python",
      timeComplexity: "O(n * sum / 2)",
      spaceComplexity: "O(sum / 2)",
      intuition:
        "Use a boolean DP array dp[0..target] where target = sum(stones) // 2. Iterate each stone and update s from target down to stone so each stone is used at most once. Return total - 2 * max_achievable_s.",
      code: `def lastStoneWeightII(stones: list[int]) -> int:
    total = sum(stones)
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True

    for w in stones:
        for s in range(target, w - 1, -1):
            if dp[s - w]:
                dp[s] = True

    for s in range(target, -1, -1):
        if dp[s]:
            return total - 2 * s
    return 0`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute target = total // 2",
        explanation:
          "For stones = [2, 7, 4, 1], total = 14, so target = 7. Initialize dp[0..7] with only dp[0] = T.",
        array: {
          label: "dp[0..7] (achievable subset sums)",
          cells: ["T", "F", "F", "F", "F", "F", "F", "F"],
          highlights: [0],
        },
        state: [
          { label: "total", value: "14" },
          { label: "target", value: "7" },
        ],
        callout: "If we can reach sum 7, the remaining stones also sum to 7 -> diff 0.",
      },
      {
        title: "Step 2: Process stones 2 and 7 (reverse loop)",
        explanation:
          "After w = 2: dp[2] = T. After w = 7: dp[7] = T (using dp[0]). Reverse order ensures each stone is used once.",
        array: {
          label: "dp[0..7] after w = 2, 7",
          cells: ["T", "F", "T", "F", "F", "F", "F", "T"],
          highlights: [2, 7],
        },
        state: [
          { label: "Processed", value: "[2, 7]" },
          { label: "Best <= 7", value: "7" },
        ],
        callout: "dp[7] is already True (pile {7} vs pile {2,4,1} = 7).",
      },
      {
        title: "Step 3: Return total - 2 * best_s",
        explanation:
          "Highest True index in dp is s = 7. Minimum leftover weight = 14 - 2 * 7 = 0.",
        array: {
          label: "Final dp[0..7]",
          cells: ["T", "T", "T", "T", "T", "T", "T", "T"],
          highlights: [7],
          pointers: [{ index: 7, label: "best_s" }],
        },
        state: [
          { label: "best_s", value: "7" },
          { label: "Return", value: "14 - 14 = 0" },
        ],
        callout: "Reduces stone-smashing to classic 0/1 Knapsack in O(n * target).",
      },
    ],
  },

  // 1091. Shortest Path in Binary Matrix
  1091: {
    leetcodeId: 1091,
    description:
      "Given an n x n binary matrix grid, return the length of the shortest clear path from the top-left cell (0, 0) to the bottom-right cell (n - 1, n - 1). A clear path only visits cells with value 0 and moves 8-directionally (horizontally, vertically, or diagonally). Return -1 if no such path exists.",
    examples: [
      {
        input: "grid = [[0,1],[1,0]]",
        output: "2",
        explanation: "Move diagonally from (0,0) to (1,1): path visits 2 cells.",
      },
      {
        input: "grid = [[0,0,0],[1,1,0],[1,1,0]]",
        output: "4",
        explanation: "Path (0,0) -> (0,1) -> (1,2) -> (2,2) visits 4 cells.",
      },
    ],
    constraints: [
      "n == grid.length == grid[i].length",
      "1 <= n <= 100",
      "grid[i][j] is 0 or 1.",
    ],
    analogy: {
      title: "Ripples Expanding Across an 8-Way Chessboard Maze",
      story:
        "A king on a chessboard wants to reach the opposite corner in the fewest moves, stepping only on open squares (0s). Because every step has equal cost (1 move), expanding outward ring-by-ring with BFS guarantees that the very first wave to touch the bottom-right corner carries the shortest possible distance.",
      mapping: [
        { concept: "8 direction offsets", realWorld: "King's moves (4 orthogonal + 4 diagonal)" },
        { concept: "BFS queue (r, c, dist)", realWorld: "Exploring all squares at distance d before any at d + 1" },
        { concept: "Mark grid[nr][nc] = 1 on push", realWorld: "Closing a square once reached so no longer path revisits it" },
      ],
    },
    simpleSolution: {
      title: "BFS With Separate Visited Set",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Run 8-directional BFS from (0, 0) using a visited set to avoid mutating the input matrix.",
      code: `from collections import deque

def shortestPathBinaryMatrix(grid: list[list[int]]) -> int:
    n = len(grid)
    if grid[0][0] != 0 or grid[n - 1][n - 1] != 0:
        return -1
    q = deque([(0, 0, 1)])
    visited = {(0, 0)}
    dirs = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]

    while q:
        r, c, dist = q.popleft()
        if r == n - 1 and c == n - 1:
            return dist
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0 and (nr, nc) not in visited:
                visited.add((nr, nc))
                q.append((nr, nc, dist + 1))
    return -1`,
    },
    optimalSolution: {
      title: "In-Place 8-Directional BFS (Zero Extra Visited Set)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Guard that both start and end are 0, then mark visited cells directly in grid[nr][nc] = 1 upon enqueueing for fast, low-overhead BFS.",
      code: `from collections import deque

def shortestPathBinaryMatrix(grid: list[list[int]]) -> int:
    n = len(grid)
    if grid[0][0] == 1 or grid[n - 1][n - 1] == 1:
        return -1
    grid[0][0] = 1
    q = deque([(0, 0, 1)])
    dirs = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]

    while q:
        r, c, dist = q.popleft()
        if r == n - 1 and c == n - 1:
            return dist
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0:
                grid[nr][nc] = 1
                q.append((nr, nc, dist + 1))
    return -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start BFS at (0,0) with dist = 1",
        explanation:
          "Both (0,0) and (2,2) are 0. Enqueue (0,0,1) and mark (0,0) visited.",
        grid: {
          label: "Grid (dist = 1)",
          rows: [
            ["1*", 0, 0],
            ["#", "#", 0],
            ["#", "#", 0],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
          legend: [
            { symbol: "#", meaning: "Blocked (1)" },
            { symbol: "0", meaning: "Open" },
          ],
        },
        state: [
          { label: "Queue", value: "[(0,0,1)]" },
        ],
        callout: "Distance counts cells visited, so start has dist = 1.",
      },
      {
        title: "Step 2: Expand waves 2 and 3 diagonally",
        explanation:
          "(0,0) reaches (0,1) at dist 2. (0,1) reaches (0,2) and diagonally (1,2) at dist 3.",
        grid: {
          label: "Waves 2 and 3",
          rows: [
            [1, 2, 3],
            ["#", "#", 3],
            ["#", "#", 0],
          ],
          highlights: [
            [0, 1],
            [0, 2],
            [1, 2],
          ],
        },
        state: [
          { label: "Queue", value: "[(0,2,3), (1,2,3)]" },
        ],
        callout: "Diagonal step (0,1) -> (1,2) cuts a full move off the path.",
      },
      {
        title: "Step 3: Reach (2,2) at dist = 4",
        explanation:
          "(1,2) steps down to target (2,2) with dist = 4. Return 4 immediately.",
        grid: {
          label: "Target reached (dist = 4)",
          rows: [
            [1, 2, 3],
            ["#", "#", 3],
            ["#", "#", "4*"],
          ],
          active: [2, 2],
          highlights: [
            [0, 0],
            [0, 1],
            [1, 2],
            [2, 2],
          ],
        },
        state: [
          { label: "Target", value: "(2,2)" },
          { label: "Return", value: "4" },
        ],
        callout: "First arrival in unweighted BFS is guaranteed shortest.",
      },
    ],
  },

  // 1094. Car Pooling
  1094: {
    leetcodeId: 1094,
    description:
      "There is a car with capacity empty seats that only drives east. You are given trips where trips[i] = [numPassengers, from, to] indicates that the ith trip picks up numPassengers at location from and drops them off at location to (0 <= from < to <= 1000). Return true if it is possible to pick up and drop off all passengers without exceeding capacity at any point.",
    examples: [
      {
        input: "trips = [[2,1,5],[3,3,7]], capacity = 4",
        output: "false",
        explanation:
          "Between locations 3 and 5, 2 + 3 = 5 passengers are in the car, exceeding capacity 4.",
      },
      {
        input: "trips = [[2,1,5],[3,3,7]], capacity = 5",
        output: "true",
        explanation: "Peak load is 5 passengers between 3 and 5, which fits capacity 5.",
      },
    ],
    constraints: [
      "1 <= trips.length <= 1000",
      "1 <= numPassengers <= 100",
      "0 <= from < to <= 1000",
      "1 <= capacity <= 10^5",
    ],
    analogy: {
      title: "Tracking Bus Headcount Only at Boarding and Exit Stops",
      story:
        "Instead of updating a passenger count for every single mile marker between pickup and drop-off, the bus driver only scribbles '+k' at the boarding stop and '-k' at the exit stop. Driving east and summing those deltas gives the exact headcount at every stop in one sweep.",
      mapping: [
        { concept: "diff[from] += n", realWorld: "Passengers boarding at location 'from'" },
        { concept: "diff[to] -= n", realWorld: "Passengers exiting at location 'to'" },
        { concept: "Running prefix sum <= capacity", realWorld: "Checking headcount never exceeds available seats" },
      ],
    },
    simpleSolution: {
      title: "Increment Occupancy for Every Mile in Each Trip",
      language: "python",
      timeComplexity: "O(n * L)",
      spaceComplexity: "O(L)",
      intuition:
        "For each trip [num, start, end], add num to every integer position in range(start, end) and check whether any position exceeds capacity.",
      code: `def carPooling(trips: list[list[int]], capacity: int) -> bool:
    load = [0] * 1001
    for num, start, end in trips:
        for loc in range(start, end):
            load[loc] += num
            if load[loc] > capacity:
                return False
    return True`,
    },
    optimalSolution: {
      title: "Difference Array (O(n + L) Sweep)",
      language: "python",
      timeComplexity: "O(n + L)",
      spaceComplexity: "O(L)",
      intuition:
        "Record only +num at start and -num at end in a difference array of size 1001. Take a running prefix sum from 0 to 1000; if it ever exceeds capacity, return False.",
      code: `def carPooling(trips: list[list[int]], capacity: int) -> bool:
    diff = [0] * 1001
    for num, start, end in trips:
        diff[start] += num
        diff[end] -= num

    curr = 0
    for delta in diff:
        curr += delta
        if curr > capacity:
            return False
    return True`,
    },
    diagramSteps: [
      {
        title: "Step 1: Mark +num at start and -num at end",
        explanation:
          "For trips = [[2,1,5], [3,3,7]] and capacity = 4, record +2 at 1, -2 at 5, +3 at 3, -3 at 7.",
        array: {
          label: "diff[0..7]",
          cells: [0, "+2", 0, "+3", 0, "-2", 0, "-3"],
          highlights: [1, 3, 5, 7],
        },
        state: [
          { label: "capacity", value: "4" },
          { label: "Updates", value: "O(1) per trip" },
        ],
        callout: "Each range update touches only 2 endpoints.",
      },
      {
        title: "Step 2: Sweep prefix sum left to right",
        explanation:
          "At stop 1: curr = 2 <= 4. At stop 3: curr = 2 + 3 = 5 > 4 -> overload detected!",
        array: {
          label: "Running passenger count [0..7]",
          cells: [0, 2, 2, 5, 5, 3, 3, 0],
          highlights: [3],
          pointers: [{ index: 3, label: "5 > 4!" }],
        },
        state: [
          { label: "stop", value: "3" },
          { label: "curr", value: "5 > 4" },
          { label: "Return", value: "False" },
        ],
        callout: "Early exit as soon as prefix sum exceeds capacity.",
      },
      {
        title: "Step 3: Same-stop drop-off & pickup handled naturally",
        explanation:
          "If a trip ends at 5 (-2) and another starts at 5 (+2), diff[5] = 0 so drop-offs free seats before capacity is checked.",
        array: {
          label: "Combined delta at stop 5",
          cells: ["diff[5]", "=", "-2 + 2", "=", 0],
          highlights: [4],
        },
        state: [
          { label: "Time", value: "O(n + 1001)" },
          { label: "Space", value: "O(1001)" },
        ],
        callout: "Difference array handles overlapping and back-to-back stops cleanly.",
      },
    ],
  },

  // 1102. Path With Maximum Minimum Value
  1102: {
    leetcodeId: 1102,
    description:
      "Given an m x n integer matrix grid, return the maximum score of a path starting at (0, 0) and ending at (m - 1, n - 1) moving 4-directionally. The score of a path is the minimum value in that path.",
    examples: [
      {
        input: "grid = [[5,4,5],[1,2,6],[7,4,6]]",
        output: "4",
        explanation:
          "Path 5 -> 4 -> 5 -> 6 -> 6 has minimum value 4, which is the highest possible.",
      },
      {
        input: "grid = [[2,2,1,2,2,2],[1,2,2,2,1,2]]",
        output: "2",
        explanation: "There is a path using only cells with value 2.",
      },
    ],
    constraints: [
      "m == grid.length, n == grid[i].length",
      "1 <= m, n <= 100",
      "0 <= grid[i][j] <= 10^9",
    ],
    analogy: {
      title: "Hiking the Highest-Floor Ridge Between Two Peaks",
      story:
        "You want to hike from the northwest peak to the southeast peak while staying as high above sea level as possible—your score is the lowest valley you are forced to dip into. Using a max-heap (Dijkstra-style), you always step into the highest-elevation unvisited frontier cell next, guaranteeing the first time you reach the destination you never dipped lower than necessary.",
      mapping: [
        { concept: "Max-heap (-val, r, c)", realWorld: "Always advancing through the highest-altitude frontier cell" },
        { concept: "score = min(score, grid[r][c])", realWorld: "Tracking the lowest elevation dipped into so far" },
        { concept: "Stop at (m-1, n-1)", realWorld: "First arrival at destination locks in the maximum possible floor" },
      ],
    },
    simpleSolution: {
      title: "Binary Search on Threshold + BFS Reachability",
      language: "python",
      timeComplexity: "O(m * n * log(maxVal))",
      spaceComplexity: "O(m * n)",
      intuition:
        "Binary search the minimum allowed cell value mid in [0, min(start, end)]. For each mid, run BFS using only cells >= mid to check if (m-1, n-1) is reachable.",
      code: `from collections import deque

def maximumMinimumPath(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def can_reach(limit: int) -> bool:
        q = deque([(0, 0)])
        seen = {(0, 0)}
        while q:
            r, c = q.popleft()
            if r == rows - 1 and c == cols - 1:
                return True
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen and grid[nr][nc] >= limit:
                    seen.add((nr, nc))
                    q.append((nr, nc))
        return False

    lo, hi = 0, min(grid[0][0], grid[-1][-1])
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if can_reach(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`,
    },
    optimalSolution: {
      title: "Greedy Max-Heap Expansion (Modified Dijkstra)",
      language: "python",
      timeComplexity: "O(m * n * log(m * n))",
      spaceComplexity: "O(m * n)",
      intuition:
        "Start at (0,0) with a max-heap storing (-cell_val, r, c). Always pop the largest available frontier cell and update ans = min(ans, val). The first time (m-1, n-1) is popped, ans is the maximum possible path minimum.",
      code: `import heapq

def maximumMinimumPath(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    heap = [(-grid[0][0], 0, 0)]
    seen = {(0, 0)}
    ans = grid[0][0]

    while heap:
        val, r, c = heapq.heappop(heap)
        ans = min(ans, -val)
        if r == rows - 1 and c == cols - 1:
            return ans
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen:
                seen.add((nr, nc))
                heapq.heappush(heap, (-grid[nr][nc], nr, nc))
    return ans`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pop (0,0) = 5, push neighbors 4 and 1",
        explanation:
          "Start at (0,0) with ans = 5. Push (0,1)=4 and (1,0)=1 into the max-heap.",
        grid: {
          label: "Grid (start at 5)",
          rows: [
            [5, 4, 5],
            [1, 2, 6],
            [7, 4, 6],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
        },
        state: [
          { label: "ans", value: "5" },
          { label: "Max-heap", value: "[4:(0,1), 1:(1,0)]" },
        ],
        callout: "Always expand the highest-value frontier cell next.",
      },
      {
        title: "Step 2: Expand 4 -> 5 -> 6 along top-right ridge",
        explanation:
          "Pop 4 -> ans = min(5,4) = 4, push (0,2)=5 and (1,1)=2. Next pop 5, then (1,2)=6 (ans stays 4).",
        grid: {
          label: "Greedy high-value frontier",
          rows: [
            [5, 4, 5],
            [1, 2, 6],
            [7, 4, 6],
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
          { label: "ans", value: "4" },
          { label: "Next best", value: "6:(2,2)" },
        ],
        callout: "Low cells (1 and 2) sit untouched in the heap.",
      },
      {
        title: "Step 3: Pop target (2,2) = 6 -> return 4",
        explanation:
          "(2,2) is popped with value 6; ans = min(4, 6) = 4. Return 4.",
        grid: {
          label: "Optimal path (min = 4)",
          rows: [
            [5, 4, 5],
            [1, 2, 6],
            [7, 4, "6*"],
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
          { label: "Path", value: "5 -> 4 -> 5 -> 6 -> 6" },
          { label: "Return", value: "4" },
        ],
        callout: "Greedy max-heap guarantees no higher-floor path exists.",
      },
    ],
  },

  // 1109. Corporate Flight Bookings
  1109: {
    leetcodeId: 1109,
    description:
      "There are n flights labeled from 1 to n. You are given an array bookings where bookings[i] = [first, last, seats] represents a booking for flights first through last (inclusive) with seats seats reserved for each flight in the range. Return an array answer of length n where answer[i] is the total number of seats reserved for flight i + 1.",
    examples: [
      {
        input: "bookings = [[1,2,10],[2,3,20],[2,5,25]], n = 5",
        output: "[10,55,45,25,25]",
        explanation:
          "Flight 1: 10; Flight 2: 10+20+25=55; Flight 3: 20+25=45; Flights 4 & 5: 25 each.",
      },
      {
        input: "bookings = [[1,2,10],[2,2,15]], n = 2",
        output: "[10,25]",
        explanation: "Flight 1 gets 10 seats; Flight 2 gets 10 + 15 = 25 seats.",
      },
    ],
    constraints: [
      "1 <= n <= 2 * 10^4",
      "1 <= bookings.length <= 2 * 10^4",
      "1 <= first <= last <= n",
      "1 <= seats <= 10^4",
    ],
    analogy: {
      title: "Posting Group Reservation Notices Only at Start & End Gates",
      story:
        "Imagine managing n consecutive daily flights. Rather than writing '+25 seats' into the ledger for every single day from Day 2 to Day 5, you post a '+25 starts here' sticky note on Day 2 and a '-25 ends here' note on Day 6. At the end, one quick pass summing the notes produces every flight's exact seat count.",
      mapping: [
        { concept: "ans[first - 1] += seats", realWorld: "Turning on the seat block at the first flight (0-indexed)" },
        { concept: "if last < n: ans[last] -= seats", realWorld: "Turning off the seat block right after the last flight" },
        { concept: "In-place prefix sum", realWorld: "Accumulating active reservations across flights 1..n" },
      ],
    },
    simpleSolution: {
      title: "Simulate Every Booking Across Its Full Range",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(n)",
      intuition:
        "For each booking [first, last, seats], loop from first - 1 to last - 1 and add seats to each flight.",
      code: `def corpFlightBookings(bookings: list[list[int]], n: int) -> list[int]:
    ans = [0] * n
    for first, last, seats in bookings:
        for f in range(first - 1, last):
            ans[f] += seats
    return ans`,
    },
    optimalSolution: {
      title: "Difference Array + In-Place Prefix Sum",
      language: "python",
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(n)",
      intuition:
        "Use ans itself as the difference array: add seats at index first - 1 and subtract seats at index last (if last < n). Then compute the running prefix sum in place.",
      code: `def corpFlightBookings(bookings: list[list[int]], n: int) -> list[int]:
    ans = [0] * n
    for first, last, seats in bookings:
        ans[first - 1] += seats
        if last < n:
            ans[last] -= seats

    for i in range(1, n):
        ans[i] += ans[i - 1]
    return ans`,
    },
    diagramSteps: [
      {
        title: "Step 1: Apply [1,2,10] and [2,3,20] to diff array",
        explanation:
          "For n = 5: [1,2,10] adds +10 at idx 0, -10 at idx 2. [2,3,20] adds +20 at idx 1, -20 at idx 3.",
        array: {
          label: "diff[0..4] after first 2 bookings",
          cells: ["+10", "+20", "-10", "-20", 0],
          highlights: [0, 1, 2, 3],
        },
        state: [
          { label: "Booking 1", value: "idx 0 (+10), idx 2 (-10)" },
          { label: "Booking 2", value: "idx 1 (+20), idx 3 (-20)" },
        ],
        callout: "1-indexed [first, last] maps to +seats at first-1, -seats at last.",
      },
      {
        title: "Step 2: Apply [2,5,25] (last == n, no subtraction)",
        explanation:
          "Add +25 at idx 1. Since last = 5 == n, the range runs through the end so no negative mark is needed.",
        array: {
          label: "diff[0..4] after all 3 bookings",
          cells: [10, 45, -10, -20, 0],
          highlights: [1],
        },
        state: [
          { label: "Booking 3", value: "idx 1 (+25)" },
          { label: "Cost so far", value: "O(m)" },
        ],
        callout: "Checking if last < n prevents out-of-bounds writes.",
      },
      {
        title: "Step 3: Prefix sum in place -> final seat counts",
        explanation:
          "Accumulate left to right: 10, 10+45=55, 55-10=45, 45-20=25, 25+0=25.",
        array: {
          label: "ans[0..4] (Flights 1..5)",
          cells: [10, 55, 45, 25, 25],
          highlights: [0, 1, 2, 3, 4],
        },
        state: [
          { label: "Return", value: "[10, 55, 45, 25, 25]" },
        ],
        callout: "Reduced O(m * n) range updates to O(m + n) with zero extra arrays.",
      },
    ],
  },

  // 1135. Connecting Cities With Minimum Cost
  1135: {
    leetcodeId: 1135,
    description:
      "There are n cities labeled from 1 to n. You are given connections where connections[i] = [xi, yi, costi] represents the cost of building a bidirectional road between city xi and city yi. Return the minimum cost to connect all n cities such that there is at least one path between every pair of cities, or -1 if impossible.",
    examples: [
      {
        input: "n = 3, connections = [[1,2,5],[1,3,6],[2,3,1]]",
        output: "6",
        explanation:
          "Pick roads (2,3) cost 1 and (1,2) cost 5 to connect all 3 cities for total cost 6.",
      },
      {
        input: "n = 4, connections = [[1,2,3],[3,4,4]]",
        output: "-1",
        explanation: "Cities {1,2} and {3,4} cannot be connected into a single component.",
      },
    ],
    constraints: [
      "1 <= n <= 10^4",
      "1 <= connections.length <= 10^4",
      "1 <= xi, yi <= n, xi != yi",
      "0 <= costi <= 10^5",
    ],
    analogy: {
      title: "Building the Cheapest Highway Network Without Redundant Loops",
      story:
        "You have a catalog of proposed highways sorted from cheapest to most expensive. You approve each highway one by one as long as it connects two previously disconnected regions; if two cities can already reach each other, you skip the highway as a redundant loop. Once you approve n - 1 highways, every city is connected at minimum total cost.",
      mapping: [
        { concept: "Sort edges by cost ascending", realWorld: "Reviewing highway bids from cheapest to priciest" },
        { concept: "Union-Find check find(u) != find(v)", realWorld: "Approving a road only if it merges two separate regions" },
        { concept: "edges_used == n - 1", realWorld: "Knowing all n cities form one complete spanning tree" },
      ],
    },
    simpleSolution: {
      title: "Prim's Algorithm With Min-Heap",
      language: "python",
      timeComplexity: "O(E log V)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Start at city 1 and grow a visited tree by always popping the cheapest edge leading to an unvisited city from a min-heap.",
      code: `import heapq
from collections import defaultdict

def minimumCost(n: int, connections: list[list[int]]) -> int:
    adj = defaultdict(list)
    for u, v, w in connections:
        adj[u].append((w, v))
        adj[v].append((w, u))

    visited = set()
    heap = [(0, 1)]
    total = 0

    while heap and len(visited) < n:
        w, u = heapq.heappop(heap)
        if u in visited:
            continue
        visited.add(u)
        total += w
        for nw, v in adj[u]:
            if v not in visited:
                heapq.heappush(heap, (nw, v))

    return total if len(visited) == n else -1`,
    },
    optimalSolution: {
      title: "Kruskal's MST With Union-Find (Path Compression + Size)",
      language: "python",
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(V)",
      intuition:
        "Sort connections by cost and greedily union endpoints that lie in different components. Stop as soon as n - 1 edges are added; if fewer than n - 1 edges succeed, the graph is disconnected (-1).",
      code: `def minimumCost(n: int, connections: list[list[int]]) -> int:
    parent = list(range(n + 1))
    rank = [0] * (n + 1)

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a: int, b: int) -> bool:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        if rank[ra] < rank[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        if rank[ra] == rank[rb]:
            rank[ra] += 1
        return True

    connections.sort(key=lambda e: e[2])
    total = edges = 0
    for u, v, cost in connections:
        if union(u, v):
            total += cost
            edges += 1
            if edges == n - 1:
                return total
    return total if n == 1 else -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort all edges by cost",
        explanation:
          "Edges sorted: (2,3,1), (1,2,5), (1,3,6). Start with 3 isolated cities: {1}, {2}, {3}.",
        graph: {
          label: "Initial cities (0 roads)",
          nodes: [
            { id: "1", label: "1", x: 160, y: 30 },
            { id: "2", label: "2", x: 80, y: 130 },
            { id: "3", label: "3", x: 240, y: 130 },
          ],
          edges: [
            { from: "2", to: "3", label: "1" },
            { from: "1", to: "2", label: "5" },
            { from: "1", to: "3", label: "6" },
          ],
        },
        state: [
          { label: "Sorted", value: "(2,3,1), (1,2,5), (1,3,6)" },
          { label: "edges", value: "0 / 2" },
        ],
        callout: "Kruskal always inspects the cheapest remaining edge first.",
      },
      {
        title: "Step 2: Take (2,3) cost 1, then (1,2) cost 5",
        explanation:
          "Union(2,3) succeeds -> total = 1, edges = 1. Union(1,2) succeeds -> total = 6, edges = 2 == n - 1!",
        graph: {
          label: "MST complete (2 edges)",
          nodes: [
            { id: "1", label: "1", x: 160, y: 30, highlight: true },
            { id: "2", label: "2", x: 80, y: 130, highlight: true },
            { id: "3", label: "3", x: 240, y: 130, highlight: true },
          ],
          edges: [
            { from: "2", to: "3", label: "1 (PICK)" },
            { from: "1", to: "2", label: "5 (PICK)" },
          ],
        },
        state: [
          { label: "edges", value: "2 == n - 1" },
          { label: "total", value: "1 + 5 = 6" },
        ],
        callout: "Early exit as soon as n - 1 edges connect all cities.",
      },
      {
        title: "Step 3: Edge (1,3) cost 6 is skipped (cycle)",
        explanation:
          "Cities 1 and 3 are already in the same component; adding (1,3) would form a redundant cycle. Return 6.",
        graph: {
          label: "Final MST cost = 6",
          nodes: [
            { id: "1", label: "1", x: 160, y: 30, highlight: true },
            { id: "2", label: "2", x: 80, y: 130, highlight: true },
            { id: "3", label: "3", x: 240, y: 130, highlight: true },
          ],
          edges: [
            { from: "2", to: "3", label: "1" },
            { from: "1", to: "2", label: "5" },
          ],
        },
        state: [
          { label: "Skipped", value: "(1,3,6) -> cycle" },
          { label: "Return", value: "6" },
        ],
        callout: "Kruskal's MST runs in O(E log E) with O(V) DSU space.",
      },
    ],
  },
};
