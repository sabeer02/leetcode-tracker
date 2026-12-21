import type { ProblemGuide } from "./types";

export const BATCH_09_GUIDES: Record<number, ProblemGuide> = {
  // 1. Kth Largest Element in a Stream (#703)
  703: {
    leetcodeId: 703,
    description:
      "Design a class that tracks the kth largest integer in a live stream of numbers. Initialize it with an integer k and an initial list nums, and implement add(val) to insert a new score and return the updated kth largest value.",
    examples: [
      {
        input: "k = 3, nums = [4, 5, 8, 2]; calls: add(3), add(5), add(10)",
        output: "4, 5, 5",
        explanation:
          "After adding 3, top 3 are [4, 5, 8] -> 4. After adding 5, top 3 are [5, 5, 8] -> 5. After adding 10, top 3 are [5, 8, 10] -> 5.",
      },
      {
        input: "k = 2, nums = [7]; calls: add(3), add(9)",
        output: "3, 7",
        explanation:
          "With [3, 7], the 2nd largest is 3. After adding 9 -> [3, 7, 9], the 2nd largest becomes 7.",
      },
    ],
    constraints: [
      "1 <= k <= 10^4",
      "0 <= nums.length <= 10^4",
      "-10^4 <= nums[i], val <= 10^4",
      "At most 10^4 calls will be made to add, and at least k elements exist when querying.",
    ],
    analogy: {
      title: "VIP Leaderboard With Only k Seats",
      story:
        "Picture a velvet-rope arcade leaderboard that only displays the top k high scores. You do not care about anyone below k-th place. The person sitting in the lowest VIP seat (the smallest of the top k) is the gatekeeper: any newcomer who beats the gatekeeper takes their spot and bumps the old gatekeeper out.",
      mapping: [
        { concept: "Min-heap of size k", realWorld: "The VIP leaderboard holding only the top k scores" },
        { concept: "heap[0] (heap root)", realWorld: "The k-th place gatekeeper score at the cutoff" },
        { concept: "heappushpop when size > k", realWorld: "Bumping out the lowest VIP whenever a stronger score arrives" },
      ],
    },
    simpleSolution: {
      title: "Simple Re-Sort on Every Insert",
      language: "python",
      timeComplexity: "O(n log n) per add",
      spaceComplexity: "O(n)",
      intuition:
        "Store every incoming number in a list, sort the list after each add call, and index the kth element from the end.",
      code: `class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.k = k
        self.nums = list(nums)

    def add(self, val: int) -> int:
        self.nums.append(val)
        self.nums.sort()
        return self.nums[-self.k]`,
    },
    optimalSolution: {
      title: "Optimal Size-k Min-Heap",
      language: "python",
      timeComplexity: "O(n log k) init, O(log k) per add",
      spaceComplexity: "O(k)",
      intuition:
        "Keep a min-heap capped at size k so it always stores the k largest values seen so far. The root heap[0] is the smallest among those k values, which is exactly the kth largest overall.",
      code: `import heapq

class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.k = k
        self.heap = list(nums)
        heapq.heapify(self.heap)
        while len(self.heap) > k:
            heapq.heappop(self.heap)

    def add(self, val: int) -> int:
        if len(self.heap) < self.k:
            heapq.heappush(self.heap, val)
        elif val > self.heap[0]:
            heapq.heapreplace(self.heap, val)
        return self.heap[0]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize and trim to size k = 3",
        explanation:
          "Heapify [4, 5, 8, 2] into a min-heap, then pop 2 so only the 3 largest values remain.",
        array: {
          label: "Min-heap (size k = 3)",
          cells: [4, 5, 8],
          highlights: [0],
          pointers: [{ index: 0, label: "root" }],
        },
        state: [
          { label: "Popped", value: "2" },
          { label: "kth largest", value: "heap[0] = 4" },
        ],
        callout: "Root 4 is the smallest of the top 3 -> 3rd largest overall.",
      },
      {
        title: "Step 2: add(3) — smaller than root",
        explanation:
          "Incoming value 3 is <= heap[0] (4), so it cannot enter the top 3. Return root 4 immediately.",
        array: {
          label: "Min-heap unchanged",
          cells: [4, 5, 8],
          highlights: [0],
          pointers: [{ index: 0, label: "root = 4" }],
        },
        state: [
          { label: "Incoming", value: "3 (ignored)" },
          { label: "Return", value: "4" },
        ],
        callout: "O(1) fast path when the new value cannot beat heap[0].",
      },
      {
        title: "Step 3: add(5) — replaces root",
        explanation:
          "5 > 4, so heapreplace pops 4, pushes 5, and restores the min-heap property. New root is 5.",
        array: {
          label: "Min-heap after add(5)",
          cells: [5, 5, 8],
          highlights: [0, 1],
          pointers: [{ index: 0, label: "new root" }],
        },
        state: [
          { label: "Evicted", value: "4" },
          { label: "Return", value: "5" },
        ],
        callout: "Each eviction costs O(log k) instead of sorting the whole stream.",
      },
    ],
  },

  // 2. Binary Search (#704)
  704: {
    leetcodeId: 704,
    description:
      "Given an array of distinct integers sorted in ascending order and a target value, return the index of target if it exists in the array; otherwise return -1. Your algorithm must run in logarithmic time.",
    examples: [
      {
        input: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
        output: "4",
        explanation: "Value 9 is located at index 4.",
      },
      {
        input: "nums = [-1, 0, 3, 5, 9, 12], target = 2",
        output: "-1",
        explanation: "Value 2 does not appear anywhere in the sorted array.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^4 < nums[i], target < 10^4",
      "All values in nums are unique and sorted in ascending order.",
    ],
    analogy: {
      title: "Opening a Printed Dictionary in Half",
      story:
        "When looking up a word in a thick alphabetical dictionary, you never read page 1, page 2, page 3. You crack it open right in the middle: if your word comes later alphabetically, you toss the entire left half aside and split the remaining right half again.",
      mapping: [
        { concept: "Search range [lo, hi]", realWorld: "The remaining stack of pages that could hold the word" },
        { concept: "mid = lo + (hi - lo) // 2", realWorld: "Flipping directly to the middle page of the stack" },
        { concept: "Shrink lo or hi", realWorld: "Discarding half the pages in one glance" },
      ],
    },
    simpleSolution: {
      title: "Simple Linear Scan",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Walk through every element from left to right and return the index when target is matched.",
      code: `def search(nums: list[int], target: int) -> int:
    for i, val in enumerate(nums):
        if val == target:
            return i
    return -1`,
    },
    optimalSolution: {
      title: "Optimal Iterative Binary Search",
      language: "python",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      intuition:
        "Maintain an inclusive window [lo, hi]. Compare nums[mid] with target and discard the half that cannot contain target on every iteration.",
      code: `def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Inspect middle of full array",
        explanation:
          "target = 9. Range [0, 5] has mid = 2 (nums[2] = 3). Since 3 < 9, discard indices 0..2.",
        array: {
          label: "nums, target = 9",
          cells: [-1, 0, 3, 5, 9, 12],
          window: [0, 5],
          highlights: [2],
          pointers: [
            { index: 0, label: "lo" },
            { index: 2, label: "mid" },
            { index: 5, label: "hi" },
          ],
        },
        state: [
          { label: "nums[mid]", value: "3 < 9" },
          { label: "Next lo", value: "mid + 1 = 3" },
        ],
        callout: "Half the search space eliminated in one comparison.",
      },
      {
        title: "Step 2: Probe right half [3, 5]",
        explanation:
          "mid = (3 + 5) // 2 = 4. nums[4] = 9 matches target exactly!",
        array: {
          label: "Range narrowed to [3, 5]",
          cells: [-1, 0, 3, 5, 9, 12],
          window: [3, 5],
          highlights: [4],
          pointers: [
            { index: 3, label: "lo" },
            { index: 4, label: "mid" },
            { index: 5, label: "hi" },
          ],
        },
        state: [
          { label: "nums[mid]", value: "9 == 9" },
          { label: "Return", value: "4" },
        ],
        callout: "Found in 2 probes instead of scanning 5 elements.",
      },
      {
        title: "Step 3: Termination guarantee",
        explanation:
          "If target were absent (e.g. 2), lo would cross hi (lo > hi) after at most floor(log2 n) + 1 steps and return -1.",
        array: {
          label: "Done",
          cells: [-1, 0, 3, 5, 9, 12],
          highlights: [4],
          pointers: [{ index: 4, label: "ans=4" }],
        },
        state: [
          { label: "Time", value: "O(log n)" },
          { label: "Space", value: "O(1)" },
        ],
        callout: "Strict lo = mid + 1 and hi = mid - 1 prevent infinite loops.",
      },
    ],
  },

  // 3. Longest Word in Dictionary (#720)
  720: {
    leetcodeId: 720,
    description:
      "Given a list of lowercase words, find the longest word that can be built one character at a time by other words present in the list. If multiple valid words tie for the longest length, return the lexicographically smallest one; if none qualify, return an empty string.",
    examples: [
      {
        input: 'words = ["w", "wo", "wor", "worl", "world"]',
        output: '"world"',
        explanation:
          'Every prefix "w", "wo", "wor", "worl" exists in the list, so "world" is buildable.',
      },
      {
        input: 'words = ["a", "banana", "app", "appl", "ap", "apply", "apple"]',
        output: '"apple"',
        explanation:
          'Both "apple" and "apply" can be built one letter at a time; "apple" wins lexicographically.',
      },
    ],
    constraints: [
      "1 <= words.length <= 1000",
      "1 <= words[i].length <= 30",
      "words[i] consists of lowercase English letters.",
    ],
    analogy: {
      title: "Climbing a Ladder Where Every Rung Must Exist",
      story:
        "Imagine climbing a branching word ladder starting from the ground floor. You can only step onto a higher rung if the rung directly beneath it is physically bolted in place. Any branch missing a rung stops you dead in your tracks.",
      mapping: [
        { concept: "Trie nodes", realWorld: "Rungs along branching alphabetical ladders" },
        { concept: "is_end flag on a node", realWorld: "A rung that is actually bolted in place (exists in words)" },
        { concept: "DFS / BFS only through is_end nodes", realWorld: "Climbing upward only where every preceding rung exists" },
      ],
    },
    simpleSolution: {
      title: "Simple Prefix Set Verification",
      language: "python",
      timeComplexity: "O(sum(L^2)) where L is word length",
      spaceComplexity: "O(sum(L))",
      intuition:
        "Put all words in a hash set. For each word, check whether every non-empty prefix word[:k] is also in the set, keeping the longest and lexicographically smallest winner.",
      code: `def longestWord(words: list[str]) -> str:
    word_set = set(words)
    best = ""
    for w in words:
        if len(w) > len(best) or (len(w) == len(best) and w < best):
            if all(w[:k] in word_set for k in range(1, len(w))):
                best = w
    return best`,
    },
    optimalSolution: {
      title: "Optimal Trie + DFS Over Valid End Nodes",
      language: "python",
      timeComplexity: "O(sum(L))",
      spaceComplexity: "O(sum(L))",
      intuition:
        "Insert all words into a Trie. Traverse from the root only into children that mark the end of a valid word. Visiting children in alphabetical order ensures the first word found at any maximum depth is lexicographically smallest.",
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.word = ""

def longestWord(words: list[str]) -> str:
    root = TrieNode()
    for w in words:
        node = root
        for ch in w:
            node = node.children.setdefault(ch, TrieNode())
        node.word = w

    best = ""
    stack = [root]
    while stack:
        node = stack.pop()
        if len(node.word) > len(best) or (
            len(node.word) == len(best) and node.word < best
        ):
            best = node.word
        for child in node.children.values():
            if child.word:
                stack.append(child)
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Build Trie from words",
        explanation:
          'Insert ["a", "ap", "app", "apple", "apply", "banana"]. Mark nodes that complete a dictionary word.',
        graph: {
          label: "Trie (starred = valid word)",
          nodes: [
            { id: "r", label: "root", x: 180, y: 20 },
            { id: "a", label: "a*", x: 100, y: 80, highlight: true },
            { id: "b", label: "b", x: 260, y: 80 },
            { id: "ap", label: "ap*", x: 100, y: 140, highlight: true },
            { id: "app", label: "app*", x: 100, y: 200 },
          ],
          edges: [
            { from: "r", to: "a", directed: true },
            { from: "r", to: "b", directed: true },
            { from: "a", to: "ap", directed: true },
            { from: "ap", to: "app", directed: true },
          ],
        },
        state: [
          { label: "Branch b", value: "Pruned (no word 'b')" },
          { label: "Branch a", value: "Active" },
        ],
        callout: '"banana" is pruned immediately at depth 1 because "b" is missing.',
      },
      {
        title: "Step 2: Expand through valid prefixes",
        explanation:
          'Walk root -> "a" -> "ap" -> "app" -> "appl". Every node on this chain has node.word set.',
        graph: {
          label: "Expanding valid chain",
          nodes: [
            { id: "app", label: "app*", x: 180, y: 30, highlight: true },
            { id: "appl", label: "appl*", x: 180, y: 100, highlight: true },
            { id: "apple", label: "apple*", x: 110, y: 180 },
            { id: "apply", label: "apply*", x: 250, y: 180 },
          ],
          edges: [
            { from: "app", to: "appl", directed: true },
            { from: "appl", to: "apple", directed: true },
            { from: "appl", to: "apply", directed: true },
          ],
        },
        state: [
          { label: "Current best", value: '"appl" (len 4)' },
          { label: "Next", value: '["apple", "apply"]' },
        ],
        callout: "Only children with non-empty word are pushed onto the stack.",
      },
      {
        title: "Step 3: Resolve tie lexicographically",
        explanation:
          'Both "apple" and "apply" reach length 5. Since "apple" < "apply", "apple" is kept as the answer.',
        graph: {
          label: "Final winner",
          nodes: [
            { id: "appl", label: "appl*", x: 180, y: 40 },
            { id: "apple", label: "apple*", x: 110, y: 130, highlight: true },
            { id: "apply", label: "apply*", x: 250, y: 130 },
          ],
          edges: [
            { from: "appl", to: "apple", directed: true },
            { from: "appl", to: "apply", directed: true },
          ],
        },
        state: [
          { label: "Candidates", value: '"apple", "apply"' },
          { label: "Return", value: '"apple"' },
        ],
        callout: "Every Trie node is visited at most once -> O(sum of word lengths).",
      },
    ],
  },

  // 4. Accounts Merge (#721)
  721: {
    leetcodeId: 721,
    description:
      "Given a list of accounts where each entry starts with a person's name followed by one or more email addresses, merge any accounts that share at least one common email (even transitively). Return each merged account with the name first and its deduplicated emails sorted alphabetically.",
    examples: [
      {
        input:
          'accounts = [["John","a@m.com","b@m.com"],["John","b@m.com","c@m.com"],["Mary","m@m.com"]]',
        output: '[["John","a@m.com","b@m.com","c@m.com"],["Mary","m@m.com"]]',
        explanation:
          'The two John accounts share "b@m.com", so they merge into one sorted list. Mary stays separate.',
      },
      {
        input:
          'accounts = [["Alex","x@m.com"],["Alex","y@m.com"]]',
        output: '[["Alex","x@m.com"],["Alex","y@m.com"]]',
        explanation:
          "Sharing a name alone does not merge accounts — they must share an email.",
      },
    ],
    constraints: [
      "1 <= accounts.length <= 1000",
      "2 <= accounts[i].length <= 10",
      "1 <= accounts[i][j].length <= 30",
    ],
    analogy: {
      title: "Merging Contact Cards With Shared Phone Numbers",
      story:
        "Suppose your address book has messy duplicate cards. Two cards with the same name might belong to different people, but if two cards list the exact same email address, they definitely belong to the same person. You staple linked cards into one group per real person, then alphabetize all emails in each stack.",
      mapping: [
        { concept: "Account index", realWorld: "An individual contact card" },
        { concept: "email_to_id map", realWorld: "Index telling which card already owns an email" },
        { concept: "Union-Find (DSU)", realWorld: "Stapling cards together whenever an email collides" },
      ],
    },
    simpleSolution: {
      title: "Simple Email Graph + DFS",
      language: "python",
      timeComplexity: "O(N log N) where N is total emails",
      spaceComplexity: "O(N)",
      intuition:
        "Build an undirected graph connecting each account's first email to all other emails in that account. Run DFS from every unvisited email to collect connected components and sort each component.",
      code: `from collections import defaultdict

def accountsMerge(accounts: list[list[str]]) -> list[list[str]]:
    graph = defaultdict(list)
    owner = {}
    for acc in accounts:
        name, first = acc[0], acc[1]
        owner[first] = name
        for email in acc[2:]:
            graph[first].append(email)
            graph[email].append(first)
            owner[email] = name

    seen, res = set(), []
    for email in owner:
        if email not in seen:
            stack, comp = [email], []
            seen.add(email)
            while stack:
                cur = stack.pop()
                comp.append(cur)
                for nxt in graph[cur]:
                    if nxt not in seen:
                        seen.add(nxt)
                        stack.append(nxt)
            res.append([owner[email]] + sorted(comp))
    return res`,
    },
    optimalSolution: {
      title: "Optimal Union-Find Over Account Indices",
      language: "python",
      timeComplexity: "O(N log N) (DSU is near O(N), sorting dominates)",
      spaceComplexity: "O(N)",
      intuition:
        "Union account indices whenever an email has already been seen in an earlier account. Then group every unique email under its account root and sort each group.",
      code: `from collections import defaultdict

def accountsMerge(accounts: list[list[str]]) -> list[list[str]]:
    parent = list(range(len(accounts)))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a: int, b: int) -> None:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[rb] = ra

    email_owner = {}
    for idx, acc in enumerate(accounts):
        for email in acc[1:]:
            if email in email_owner:
                union(idx, email_owner[email])
            else:
                email_owner[email] = idx

    groups = defaultdict(list)
    for email, idx in email_owner.items():
        groups[find(idx)].append(email)

    return [
        [accounts[root][0]] + sorted(emails)
        for root, emails in groups.items()
    ]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Register Account 0 emails",
        explanation:
          'Account 0 ("John") owns a@m and b@m. Both map to account 0.',
        graph: {
          label: "DSU Roots",
          nodes: [
            { id: "0", label: "Acc 0 (John)", x: 80, y: 80, highlight: true },
            { id: "1", label: "Acc 1 (John)", x: 200, y: 80 },
            { id: "2", label: "Acc 2 (Mary)", x: 320, y: 80 },
          ],
          edges: [],
        },
        state: [
          { label: "email_owner", value: "{a@m: 0, b@m: 0}" },
          { label: "parent", value: "[0, 1, 2]" },
        ],
        callout: "Each account starts as its own disjoint set.",
      },
      {
        title: "Step 2: Collision on b@m merges Account 1 into 0",
        explanation:
          'Account 1 also lists b@m (owned by 0). Call union(1, 0) so parent[0] = 1 (or parent[1] = 0). Record c@m -> 1.',
        graph: {
          label: "After union(1, 0)",
          nodes: [
            { id: "0", label: "Acc 0 (John)", x: 80, y: 80, highlight: true },
            { id: "1", label: "Acc 1 (John)", x: 200, y: 80, highlight: true },
            { id: "2", label: "Acc 2 (Mary)", x: 320, y: 80 },
          ],
          edges: [{ from: "1", to: "0", label: "shared b@m", directed: true }],
        },
        state: [
          { label: "email_owner", value: "{a@m: 0, b@m: 0, c@m: 1}" },
          { label: "parent", value: "[0, 0, 2]" },
        ],
        callout: "Transitive links are handled automatically by DSU find().",
      },
      {
        title: "Step 3: Group by root and sort emails",
        explanation:
          "find(0) and find(1) both return root 0, collecting {a@m, b@m, c@m}. Account 2 stays separate with {m@m}.",
        graph: {
          label: "Final Components",
          nodes: [
            { id: "0", label: "John: a,b,c", x: 110, y: 80, highlight: true },
            { id: "2", label: "Mary: m", x: 290, y: 80, highlight: true },
          ],
          edges: [],
        },
        state: [
          { label: "Group 0", value: '["John", "a@m", "b@m", "c@m"]' },
          { label: "Group 2", value: '["Mary", "m@m"]' },
        ],
        callout: "Sorting each merged group produces the final canonical output.",
      },
    ],
  },

  // 5. Find Pivot Index (#724)
  724: {
    leetcodeId: 724,
    description:
      "Given an integer array nums, return the leftmost pivot index where the sum of all elements strictly to its left equals the sum of all elements strictly to its right. Return -1 if no such index exists.",
    examples: [
      {
        input: "nums = [1, 7, 3, 6, 5, 6]",
        output: "3",
        explanation:
          "Left of index 3 is 1 + 7 + 3 = 11; right of index 3 is 5 + 6 = 11.",
      },
      {
        input: "nums = [2, 1, -1]",
        output: "0",
        explanation:
          "Left of index 0 has sum 0; right of index 0 is 1 + (-1) = 0.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "-1000 <= nums[i] <= 1000",
    ],
    analogy: {
      title: "Finding the Balance Point on a Seesaw",
      story:
        "Imagine weights placed along a plank of known total weight. As you slide the fulcrum one notch to the right, you already know the weight on the left side — so the right side is simply total weight minus left weight minus the weight sitting right on top of the fulcrum.",
      mapping: [
        { concept: "total = sum(nums)", realWorld: "Total weight of every block on the plank" },
        { concept: "left_sum", realWorld: "Weight accumulated to the left of the fulcrum" },
        { concept: "total - left_sum - nums[i]", realWorld: "Weight remaining on the right side of the fulcrum" },
      ],
    },
    simpleSolution: {
      title: "Simple Recompute Left & Right Sums",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "For each candidate index i, sum all elements before i and all elements after i and compare them.",
      code: `def pivotIndex(nums: list[int]) -> int:
    for i in range(len(nums)):
        if sum(nums[:i]) == sum(nums[i + 1:]):
            return i
    return -1`,
    },
    optimalSolution: {
      title: "Optimal Running Prefix Sum",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Compute total once. Scan left to right maintaining left_sum; index i is a pivot whenever left_sum == total - left_sum - nums[i].",
      code: `def pivotIndex(nums: list[int]) -> int:
    total = sum(nums)
    left_sum = 0
    for i, x in enumerate(nums):
        if left_sum == total - left_sum - x:
            return i
        left_sum += x
    return -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute total = 28, start at i = 0",
        explanation:
          "At i = 0 (val = 1): left_sum = 0, right_sum = 28 - 0 - 1 = 27. Not equal, so add 1 to left_sum.",
        array: {
          label: "nums (total = 28)",
          cells: [1, 7, 3, 6, 5, 6],
          highlights: [0],
          pointers: [{ index: 0, label: "i" }],
        },
        state: [
          { label: "left_sum", value: "0" },
          { label: "right_sum", value: "27" },
        ],
        callout: "No prefix array needed — one scalar left_sum suffices.",
      },
      {
        title: "Step 2: Advance to i = 2",
        explanation:
          "After passing 1 and 7, left_sum = 8. At i = 2 (val = 3), right_sum = 28 - 8 - 3 = 17. Still unbalanced.",
        array: {
          label: "nums (total = 28)",
          cells: [1, 7, 3, 6, 5, 6],
          window: [0, 1],
          highlights: [2],
          pointers: [{ index: 2, label: "i" }],
        },
        state: [
          { label: "left_sum", value: "8" },
          { label: "right_sum", value: "17" },
        ],
        callout: "Update left_sum = 8 + 3 = 11 before moving to index 3.",
      },
      {
        title: "Step 3: Balance achieved at i = 3",
        explanation:
          "At i = 3 (val = 6): left_sum = 11, right_sum = 28 - 11 - 6 = 11. Match! Return 3.",
        array: {
          label: "Pivot found at index 3",
          cells: [1, 7, 3, 6, 5, 6],
          highlights: [3],
          pointers: [{ index: 3, label: "pivot" }],
        },
        state: [
          { label: "left_sum", value: "11" },
          { label: "right_sum", value: "11" },
          { label: "Return", value: "3" },
        ],
        callout: "Scanning left-to-right guarantees we return the leftmost pivot.",
      },
    ],
  },

  // 6. Flood Fill (#733)
  733: {
    leetcodeId: 733,
    description:
      "Given an m x n pixel grid image, a starting coordinate (sr, sc), and a replacement color, recolor the starting pixel and every 4-directionally connected pixel that shares the same original color. Return the updated image.",
    examples: [
      {
        input: "image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2",
        output: "[[2,2,2],[2,2,0],[2,0,1]]",
        explanation:
          "All 1s connected 4-directionally to (1,1) become 2; the corner (2,2) is only diagonally adjacent, so it stays 1.",
      },
      {
        input: "image = [[0,0,0],[0,0,0]], sr = 0, sc = 0, color = 0",
        output: "[[0,0,0],[0,0,0]]",
        explanation:
          "The starting pixel already has color 0, so no changes are needed.",
      },
    ],
    constraints: [
      "1 <= m, n <= 50",
      "0 <= image[i][j], color < 2^16",
      "0 <= sr < m, 0 <= sc < n",
    ],
    analogy: {
      title: "The Paint-Bucket Tool in an Image Editor",
      story:
        "Clicking the paint bucket on a canvas pours fresh paint onto that pixel, and the wet paint flows across every neighboring pixel of the exact same original shade, stopping whenever it hits a different color or the edge of the canvas.",
      mapping: [
        { concept: "orig = image[sr][sc]", realWorld: "The shade of the region you clicked" },
        { concept: "orig == color guard", realWorld: "Doing nothing if the bucket holds the same color already there" },
        { concept: "4-neighbor BFS/DFS", realWorld: "Paint flowing up, down, left, and right" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive DFS",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n) call stack",
      intuition:
        "If the original color already equals the new color, return immediately. Otherwise recursively recolor (r, c) and explore its 4 neighbors that still hold the original color.",
      code: `def floodFill(image: list[list[int]], sr: int, sc: int, color: int) -> list[list[int]]:
    orig = image[sr][sc]
    if orig == color:
        return image
    rows, cols = len(image), len(image[0])

    def dfs(r: int, c: int) -> None:
        if not (0 <= r < rows and 0 <= c < cols) or image[r][c] != orig:
            return
        image[r][c] = color
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)

    dfs(sr, sc)
    return image`,
    },
    optimalSolution: {
      title: "Optimal Iterative BFS (No Recursion Limit Risk)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Use a queue starting at (sr, sc). Recolor pixels as soon as they are pushed so no pixel is ever enqueued twice.",
      code: `from collections import deque

def floodFill(image: list[list[int]], sr: int, sc: int, color: int) -> list[list[int]]:
    orig = image[sr][sc]
    if orig == color:
        return image
    rows, cols = len(image), len(image[0])
    image[sr][sc] = color
    q = deque([(sr, sc)])

    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and image[nr][nc] == orig:
                image[nr][nc] = color
                q.append((nr, nc))
    return image`,
    },
    diagramSteps: [
      {
        title: "Step 1: Paint starting pixel (1,1)",
        explanation:
          "orig = 1, new color = 2. Recolor (1,1) to 2 and push it into the BFS queue.",
        grid: {
          label: "Initial paint at (1,1)",
          rows: [
            [1, 1, 1],
            [1, 2, 0],
            [1, 0, 1],
          ],
          active: [1, 1],
          highlights: [[1, 1]],
        },
        state: [
          { label: "orig -> color", value: "1 -> 2" },
          { label: "Queue", value: "[(1,1)]" },
        ],
        callout: "Always check orig == color first to avoid an infinite loop.",
      },
      {
        title: "Step 2: Expand 4-neighbors of (1,1)",
        explanation:
          "Neighbors (0,1) and (1,0) have value 1, so recolor both to 2 and enqueue. (1,2) and (2,1) are 0 -> skipped.",
        grid: {
          label: "Wave 1",
          rows: [
            [1, 2, 1],
            [2, 2, 0],
            [1, 0, 1],
          ],
          highlights: [
            [0, 1],
            [1, 0],
          ],
        },
        state: [
          { label: "Queue", value: "[(0,1), (1,0)]" },
          { label: "Skipped", value: "(1,2)=0, (2,1)=0" },
        ],
        callout: "Recoloring on enqueue acts as the visited set in-place.",
      },
      {
        title: "Step 3: Finish remaining connected 1s",
        explanation:
          "Paint (0,0), (0,2), and (2,0). Corner (2,2) is isolated by zeros and remains 1.",
        grid: {
          label: "Final image",
          rows: [
            [2, 2, 2],
            [2, 2, 0],
            [2, 0, 1],
          ],
          highlights: [
            [0, 0],
            [0, 2],
            [2, 0],
          ],
        },
        state: [
          { label: "Queue", value: "[]" },
          { label: "Untouched", value: "(2,2)=1 (diagonal only)" },
        ],
        callout: "Every pixel is visited at most once -> O(m * n).",
      },
    ],
  },

  // 7. Daily Temperatures (#739)
  739: {
    leetcodeId: 739,
    description:
      "Given an array of daily temperatures, return an array answer where answer[i] is the number of days you must wait after day i to experience a strictly warmer temperature. If no warmer future day exists, set answer[i] = 0.",
    examples: [
      {
        input: "temperatures = [73, 74, 75, 71, 69, 72, 76, 73]",
        output: "[1, 1, 4, 2, 1, 1, 0, 0]",
        explanation:
          "Day 2 (75) waits 4 days until day 6 (76). Days 6 and 7 never see a warmer day.",
      },
      {
        input: "temperatures = [30, 40, 50, 60]",
        output: "[1, 1, 1, 0]",
        explanation:
          "Each day except the last is immediately followed by a warmer day.",
      },
    ],
    constraints: [
      "1 <= temperatures.length <= 10^5",
      "30 <= temperatures[i] <= 100",
    ],
    analogy: {
      title: "Waiting List of Unresolved Cold Days",
      story:
        "Each day that does not yet know its next warmer day gets written on a sticky note and placed on top of a stack. Because any warmer day resolves all colder notes beneath it, the stack always stays in decreasing temperature order from bottom to top.",
      mapping: [
        { concept: "Monotonic decreasing stack", realWorld: "Stack of sticky notes waiting for a warmer day" },
        { concept: "While temp > temps[stack[-1]]", realWorld: "Today is warmer, so peel off and resolve every colder note" },
        { concept: "i - prev_idx", realWorld: "Exact number of days that note had to wait" },
      ],
    },
    simpleSolution: {
      title: "Simple Nested Forward Scan",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1) extra",
      intuition:
        "For each day i, scan forward day by day until finding the first day j with temperatures[j] > temperatures[i].",
      code: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    ans = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if temperatures[j] > temperatures[i]:
                ans[i] = j - i
                break
    return ans`,
    },
    optimalSolution: {
      title: "Optimal Monotonic Decreasing Stack",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Push day indices onto a stack while temperatures decrease. Whenever a warmer day arrives, pop all cooler indices from the stack and record their wait time i - idx.",
      code: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
    ans = [0] * len(temperatures)
    stack = []  # indices with decreasing temperatures

    for i, temp in enumerate(temperatures):
        while stack and temp > temperatures[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)

    return ans`,
    },
    diagramSteps: [
      {
        title: "Step 1: Push decreasing run [75, 71, 69]",
        explanation:
          "Days 0 and 1 resolve immediately. Then 75, 71, 69 form a decreasing sequence, so indices [2, 3, 4] wait on the stack.",
        array: {
          label: "temperatures",
          cells: [73, 74, 75, 71, 69, 72, 76],
          highlights: [2, 3, 4],
          pointers: [{ index: 4, label: "i=4 (69)" }],
        },
        state: [
          { label: "Stack (idx:temp)", value: "[2:75, 3:71, 4:69]" },
          { label: "ans", value: "[1, 1, 0, 0, 0, 0, 0]" },
        ],
        callout: "Stack stays strictly non-increasing from bottom to top.",
      },
      {
        title: "Step 2: Day 5 (72) pops 69 and 71",
        explanation:
          "72 > 69 -> ans[4] = 5 - 4 = 1. 72 > 71 -> ans[3] = 5 - 3 = 2. Stop at 75 because 72 <= 75, then push 5.",
        array: {
          label: "temperatures",
          cells: [73, 74, 75, 71, 69, 72, 76],
          highlights: [3, 4, 5],
          pointers: [{ index: 5, label: "i=5 (72)" }],
        },
        state: [
          { label: "Stack", value: "[2:75, 5:72]" },
          { label: "ans", value: "[1, 1, 0, 2, 1, 0, 0]" },
        ],
        callout: "One warmer day can resolve multiple waiting days at once.",
      },
      {
        title: "Step 3: Day 6 (76) clears the stack",
        explanation:
          "76 > 72 -> ans[5] = 1. 76 > 75 -> ans[2] = 6 - 2 = 4. Push 6; loop ends with ans[6] = 0.",
        array: {
          label: "Final answers resolved",
          cells: [73, 74, 75, 71, 69, 72, 76],
          highlights: [2, 5, 6],
          pointers: [{ index: 6, label: "i=6 (76)" }],
        },
        state: [
          { label: "Stack", value: "[6:76]" },
          { label: "ans", value: "[1, 1, 4, 2, 1, 1, 0]" },
        ],
        callout: "Each index is pushed once and popped at most once -> O(n).",
      },
    ],
  },

  // 8. Network Delay Time (#743)
  743: {
    leetcodeId: 743,
    description:
      "You have n network nodes labeled 1 to n and directed weighted edges times[i] = (u, v, w) indicating a signal takes w time to travel from u to v. Starting from node k, return the minimum time for every node to receive the signal, or -1 if any node is unreachable.",
    examples: [
      {
        input: "times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2",
        output: "2",
        explanation:
          "Nodes 1 and 3 receive the signal at t = 1; node 4 receives it via 2 -> 3 -> 4 at t = 2.",
      },
      {
        input: "times = [[1,2,1]], n = 2, k = 2",
        output: "-1",
        explanation:
          "Node 2 has no outgoing edges, so node 1 never receives the signal.",
      },
    ],
    constraints: [
      "1 <= k <= n <= 100",
      "1 <= times.length <= 6000",
      "0 <= w <= 100, all (u, v) pairs are unique.",
    ],
    analogy: {
      title: "Spreading a Rumor Across Cities With Travel Times",
      story:
        "You send messengers from headquarters k along one-way highways with different driving times. Always process whichever city receives a messenger earliest next — once the fastest messenger reaches a city, no later arrival can ever beat that arrival time.",
      mapping: [
        { concept: "Min-heap (time, node)", realWorld: "Dispatch board ordered by earliest messenger arrival" },
        { concept: "dist[node] finalized on pop", realWorld: "Locking in a city's earliest arrival time" },
        { concept: "max(dist.values())", realWorld: "When the very last city finally hears the news" },
      ],
    },
    simpleSolution: {
      title: "Simple Bellman-Ford Relaxation",
      language: "python",
      timeComplexity: "O(n * E)",
      spaceComplexity: "O(n)",
      intuition:
        "Initialize dist[k] = 0 and all others to infinity. Relax every directed edge n - 1 times so shortest paths propagate hop by hop.",
      code: `def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    INF = float("inf")
    dist = [INF] * (n + 1)
    dist[k] = 0

    for _ in range(n - 1):
        updated = False
        for u, v, w in times:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            break

    ans = max(dist[1:])
    return -1 if ans == INF else int(ans)`,
    },
    optimalSolution: {
      title: "Optimal Dijkstra's Algorithm With Min-Heap",
      language: "python",
      timeComplexity: "O((n + E) log n)",
      spaceComplexity: "O(n + E)",
      intuition:
        "Because all edge weights are non-negative, Dijkstra greedily pops the closest unsettled node from a min-heap and relaxes its outgoing edges.",
      code: `import heapq
from collections import defaultdict

def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))

    heap = [(0, k)]
    dist = {}
    while heap:
        d, u = heapq.heappop(heap)
        if u in dist:
            continue
        dist[u] = d
        for v, w in graph[u]:
            if v not in dist:
                heapq.heappush(heap, (d + w, v))

    return max(dist.values()) if len(dist) == n else -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pop source node 2 at t = 0",
        explanation:
          "Finalize dist[2] = 0 and push neighbors (1, node 1) and (1, node 3) into the min-heap.",
        graph: {
          label: "Signal starts at k = 2",
          nodes: [
            { id: "1", label: "1 (inf)", x: 80, y: 120 },
            { id: "2", label: "2 (0)", x: 180, y: 40, highlight: true },
            { id: "3", label: "3 (inf)", x: 280, y: 120 },
            { id: "4", label: "4 (inf)", x: 280, y: 210 },
          ],
          edges: [
            { from: "2", to: "1", label: "1", directed: true },
            { from: "2", to: "3", label: "1", directed: true },
            { from: "3", to: "4", label: "1", directed: true },
          ],
        },
        state: [
          { label: "dist", value: "{2: 0}" },
          { label: "Heap", value: "[(1, 1), (1, 3)]" },
        ],
        callout: "Non-negative weights guarantee the popped time is final.",
      },
      {
        title: "Step 2: Pop nodes 1 and 3 at t = 1",
        explanation:
          "Set dist[1] = 1 and dist[3] = 1. Relaxing edge 3 -> 4 pushes (2, node 4) into the heap.",
        graph: {
          label: "Wave at t = 1",
          nodes: [
            { id: "1", label: "1 (1)", x: 80, y: 120, highlight: true },
            { id: "2", label: "2 (0)", x: 180, y: 40 },
            { id: "3", label: "3 (1)", x: 280, y: 120, highlight: true },
            { id: "4", label: "4 (inf)", x: 280, y: 210 },
          ],
          edges: [
            { from: "2", to: "1", label: "1", directed: true },
            { from: "2", to: "3", label: "1", directed: true },
            { from: "3", to: "4", label: "1", directed: true },
          ],
        },
        state: [
          { label: "dist", value: "{2: 0, 1: 1, 3: 1}" },
          { label: "Heap", value: "[(2, 4)]" },
        ],
        callout: "Stale heap entries are skipped via `if u in dist: continue`.",
      },
      {
        title: "Step 3: Pop node 4 at t = 2",
        explanation:
          "All 4 nodes are settled. The maximum arrival time is max(0, 1, 1, 2) = 2.",
        graph: {
          label: "All nodes reached",
          nodes: [
            { id: "1", label: "1 (1)", x: 80, y: 120 },
            { id: "2", label: "2 (0)", x: 180, y: 40 },
            { id: "3", label: "3 (1)", x: 280, y: 120 },
            { id: "4", label: "4 (2)", x: 280, y: 210, highlight: true },
          ],
          edges: [
            { from: "2", to: "1", label: "1", directed: true },
            { from: "2", to: "3", label: "1", directed: true },
            { from: "3", to: "4", label: "1", directed: true },
          ],
        },
        state: [
          { label: "Reached", value: "4 / 4" },
          { label: "Return", value: "2" },
        ],
        callout: "If len(dist) < n, at least one node is unreachable -> return -1.",
      },
    ],
  },

  // 9. Min Cost Climbing Stairs (#746)
  746: {
    leetcodeId: 746,
    description:
      "You are given an integer array cost where cost[i] is the toll to step off stair i. After paying cost[i], you may climb either 1 or 2 steps. You may begin at index 0 or index 1. Return the minimum total cost to reach the top floor just past the last stair.",
    examples: [
      {
        input: "cost = [10, 15, 20]",
        output: "15",
        explanation:
          "Start on stair 1, pay 15, and jump 2 steps straight to the top.",
      },
      {
        input: "cost = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]",
        output: "6",
        explanation:
          "Stepping on the 1-cost stairs lets you skip every 100-cost stair for a total of 6.",
      },
    ],
    constraints: [
      "2 <= cost.length <= 1000",
      "0 <= cost[i] <= 999",
    ],
    analogy: {
      title: "Toll Stepping Stones Across a Creek",
      story:
        "You can leap either 1 or 2 stones at a time across a creek, and each stone charges a small toll to stand on it. To find the cheapest way to reach stone i, you only need to compare the cheapest total to reach stone i-1 versus stone i-2.",
      mapping: [
        { concept: "dp[i]", realWorld: "Minimum total toll paid to land on stone i" },
        { concept: "min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])", realWorld: "Choosing the cheaper of a 1-step or 2-step leap" },
        { concept: "prev2, prev1 variables", realWorld: "Remembering only the last two stones behind you" },
      ],
    },
    simpleSolution: {
      title: "Simple Top-Down Memoized Recursion",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Define solve(i) as the minimum cost to reach step i. Base cases solve(0) = solve(1) = 0, and solve(i) = min(solve(i-1)+cost[i-1], solve(i-2)+cost[i-2]).",
      code: `from functools import lru_cache

def minCostClimbingStairs(cost: list[int]) -> int:
    @lru_cache(maxsize=None)
    def dp(i: int) -> int:
        if i <= 1:
            return 0
        return min(dp(i - 1) + cost[i - 1], dp(i - 2) + cost[i - 2])

    return dp(len(cost))`,
    },
    optimalSolution: {
      title: "Optimal Bottom-Up DP With O(1) Space",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Since reaching step i depends only on steps i-1 and i-2, roll two variables prev2 and prev1 forward from step 2 up to n.",
      code: `def minCostClimbingStairs(cost: list[int]) -> int:
    prev2, prev1 = 0, 0
    for i in range(2, len(cost) + 1):
        curr = min(prev1 + cost[i - 1], prev2 + cost[i - 2])
        prev2, prev1 = prev1, curr
    return prev1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Base states at stairs 0 and 1",
        explanation:
          "You can start on stair 0 or stair 1 for free, so dp[0] = 0 and dp[1] = 0.",
        array: {
          label: "cost = [10, 15, 20] -> dp[0..3]",
          cells: [0, 0, "?", "?"],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "prev2" },
            { index: 1, label: "prev1" },
          ],
        },
        state: [
          { label: "prev2 (dp[0])", value: "0" },
          { label: "prev1 (dp[1])", value: "0" },
        ],
        callout: "The goal is index n = 3 (the top floor past stair 2).",
      },
      {
        title: "Step 2: Compute dp[2]",
        explanation:
          "Reach stair 2 from stair 0 (0 + 10 = 10) or stair 1 (0 + 15 = 15). Best is 10.",
        array: {
          label: "dp[0..3]",
          cells: [0, 0, 10, "?"],
          highlights: [2],
          pointers: [
            { index: 1, label: "prev2" },
            { index: 2, label: "prev1" },
          ],
        },
        state: [
          { label: "dp[2]", value: "min(0+15, 0+10) = 10" },
          { label: "Roll", value: "prev2=0, prev1=10" },
        ],
        callout: "Only the two preceding dp values are needed.",
      },
      {
        title: "Step 3: Compute dp[3] (top floor)",
        explanation:
          "Reach top from stair 1 (0 + 15 = 15) or stair 2 (10 + 20 = 30). Minimum is 15.",
        array: {
          label: "Final dp[0..3]",
          cells: [0, 0, 10, 15],
          highlights: [3],
          pointers: [{ index: 3, label: "ans=15" }],
        },
        state: [
          { label: "dp[3]", value: "min(10+20, 0+15) = 15" },
          { label: "Return", value: "15" },
        ],
        callout: "O(n) time and O(1) auxiliary space.",
      },
    ],
  },

  // 10. Open the Lock (#752)
  752: {
    leetcodeId: 752,
    description:
      "A 4-wheel circular combination lock starts at '0000'. Each wheel holds digits '0'-'9' and wraps around between '9' and '0'. One move rotates a single wheel by +1 or -1. Given a list of forbidden deadends and a target code, return the minimum moves to reach target without hitting any deadend, or -1 if impossible.",
    examples: [
      {
        input: 'deadends = ["0201","0101","0102","1212","2002"], target = "0202"',
        output: "6",
        explanation:
          '"0000" -> "1000" -> "1100" -> "1200" -> "1201" -> "1202" -> "0202" avoids all deadends in 6 moves.',
      },
      {
        input: 'deadends = ["8888"], target = "0009"',
        output: "1",
        explanation:
          'Rotate the last wheel backward once from "0000" to "0009".',
      },
    ],
    constraints: [
      "1 <= deadends.length <= 500",
      "deadends[i].length == 4, target.length == 4",
      "target is guaranteed not to be in deadends.",
    ],
    analogy: {
      title: "Shortest Maze Route Through a 4D Cube of Dial Codes",
      story:
        "Every 4-digit combination is a room with 8 doors (turning any of the 4 dials one click forward or backward). Deadends are locked trapdoors you cannot enter. Because every door costs 1 click, BFS radiates outward ring by ring to guarantee the fewest clicks.",
      mapping: [
        { concept: "4-digit string state", realWorld: "A room in the 10,000-room combination maze" },
        { concept: "8 single-wheel neighbors", realWorld: "8 adjacent rooms reachable in one dial click" },
        { concept: "deadends merged into visited", realWorld: "Walling off trapdoor rooms before starting BFS" },
      ],
    },
    simpleSolution: {
      title: "Simple Standard Single-Source BFS",
      language: "python",
      timeComplexity: "O(10^4 * 8) = O(1) bounded state space",
      spaceComplexity: "O(10^4)",
      intuition:
        "Treat deadends as pre-visited states. Run level-order BFS from '0000', generating the 8 single-click neighbors of each popped code until target is reached.",
      code: `from collections import deque

def openLock(deadends: list[str], target: str) -> int:
    visited = set(deadends)
    if "0000" in visited:
        return -1
    q = deque([("0000", 0)])
    visited.add("0000")

    while q:
        code, steps = q.popleft()
        if code == target:
            return steps
        for i in range(4):
            d = int(code[i])
            for delta in (-1, 1):
                nxt = code[:i] + str((d + delta) % 10) + code[i + 1:]
                if nxt not in visited:
                    visited.add(nxt)
                    q.append((nxt, steps + 1))
    return -1`,
    },
    optimalSolution: {
      title: "Optimal Bidirectional BFS",
      language: "python",
      timeComplexity: "O(b^(d/2)) explored states (much faster in practice)",
      spaceComplexity: "O(10^4)",
      intuition:
        "Expand simultaneously from '0000' and target, always expanding the smaller frontier set. The moment the two frontiers intersect, we have found the shortest path.",
      code: `def openLock(deadends: list[str], target: str) -> int:
    dead = set(deadends)
    if "0000" in dead:
        return -1
    if target == "0000":
        return 0

    front, back = {"0000"}, {target}
    visited = set(dead) | front | back
    steps = 0

    while front and back:
        if len(front) > len(back):
            front, back = back, front
        nxt_front = set()
        steps += 1
        for code in front:
            for i in range(4):
                d = int(code[i])
                for delta in (-1, 1):
                    cand = code[:i] + str((d + delta) % 10) + code[i + 1:]
                    if cand in back:
                        return steps
                    if cand not in visited:
                        visited.add(cand)
                        nxt_front.add(cand)
        front = nxt_front
    return -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize both frontiers",
        explanation:
          'target = "0002", dead = {"0001"}. Front starts at {"0000"}, back starts at {"0002"}.',
        graph: {
          label: "Step 0: Two frontiers",
          nodes: [
            { id: "0000", label: "0000 (F)", x: 70, y: 100, highlight: true },
            { id: "0001", label: "0001 [X]", x: 180, y: 40 },
            { id: "0010", label: "0010", x: 180, y: 160 },
            { id: "0002", label: "0002 (B)", x: 300, y: 100, highlight: true },
          ],
          edges: [
            { from: "0000", to: "0001" },
            { from: "0000", to: "0010" },
            { from: "0001", to: "0002" },
          ],
        },
        state: [
          { label: "front", value: '{"0000"}' },
          { label: "back", value: '{"0002"}' },
          { label: "steps", value: "0" },
        ],
        callout: "Deadend 0001 is blocked, so the direct 2-step path cannot be used.",
      },
      {
        title: "Step 2: Expand front by 1 click",
        explanation:
          '"0000" expands to valid neighbors including "0010", "0090", "0009", etc. ("0001" is skipped).',
        graph: {
          label: "Step 1: Front expands",
          nodes: [
            { id: "0000", label: "0000", x: 60, y: 100 },
            { id: "0010", label: "0010 (F)", x: 150, y: 100, highlight: true },
            { id: "0012", label: "0012", x: 240, y: 100 },
            { id: "0002", label: "0002 (B)", x: 330, y: 100, highlight: true },
          ],
          edges: [
            { from: "0000", to: "0010" },
            { from: "0010", to: "0012", label: "2 clicks" },
            { from: "0012", to: "0002" },
          ],
        },
        state: [
          { label: "steps", value: "1" },
          { label: "Action", value: "Next expand smaller set (back)" },
        ],
        callout: "Always expanding the smaller frontier slashes the search tree.",
      },
      {
        title: "Step 3: Frontiers meet in the middle",
        explanation:
          'Back expands to "0012", then front reaches "0011" -> "0012" at step 4, meeting back!',
        graph: {
          label: "Frontiers intersect at 0012",
          nodes: [
            { id: "0000", label: "0000", x: 50, y: 100 },
            { id: "0010", label: "0010", x: 130, y: 100 },
            { id: "0011", label: "0011", x: 210, y: 100 },
            { id: "0012", label: "0012*", x: 290, y: 100, highlight: true },
            { id: "0002", label: "0002", x: 365, y: 100 },
          ],
          edges: [
            { from: "0000", to: "0010" },
            { from: "0010", to: "0011" },
            { from: "0011", to: "0012" },
            { from: "0012", to: "0002" },
          ],
        },
        state: [
          { label: "Meet node", value: '"0012"' },
          { label: "Return", value: "4" },
        ],
        callout: "Bidirectional BFS cuts explored states dramatically vs. 1-way BFS.",
      },
    ],
  },

  // 11. Partition Labels (#763)
  763: {
    leetcodeId: 763,
    description:
      "Given a lowercase string s, split it into as many contiguous pieces as possible so that every letter appears in at most one piece. Return a list containing the lengths of these pieces in order.",
    examples: [
      {
        input: 's = "ababcbacadefegdehijhklij"',
        output: "[9, 7, 8]",
        explanation:
          'The split is "ababcbaca" (9), "defegde" (7), "hijhklij" (8); no letter crosses a boundary.',
      },
      {
        input: 's = "eccbbbbdec"',
        output: "[10]",
        explanation:
          'Because "e" and "c" span almost the entire string, all 10 characters must stay in one piece.',
      },
    ],
    constraints: [
      "1 <= s.length <= 500",
      "s consists of lowercase English letters.",
    ],
    analogy: {
      title: "Packing Movie Casts Into Non-Overlapping Shoot Blocks",
      story:
        "Each letter is an actor scheduled on a timeline. If an actor appears in scene 0 and again in scene 8, your current shooting block cannot wrap before scene 8. As you walk scene by scene, you stretch the wrap-up deadline to include every actor's final appearance; the instant you reach the deadline, you cut!",
      mapping: [
        { concept: "last[ch]", realWorld: "The final scene where actor ch appears" },
        { concept: "end = max(end, last[ch])", realWorld: "Pushing the block's wrap-up deadline out as needed" },
        { concept: "i == end", realWorld: "Every actor in this block is finished — safe to cut!" },
      ],
    },
    simpleSolution: {
      title: "Simple Interval Building + Merge",
      language: "python",
      timeComplexity: "O(n + 26 log 26) = O(n)",
      spaceComplexity: "O(26) = O(1)",
      intuition:
        "Record each letter's [first, last] occurrence interval, sort intervals by start, merge overlapping intervals, and return their lengths.",
      code: `def partitionLabels(s: str) -> list[int]:
    bounds = {}
    for i, ch in enumerate(s):
        if ch not in bounds:
            bounds[ch] = [i, i]
        else:
            bounds[ch][1] = i

    intervals = sorted(bounds.values())
    merged = []
    for start, end in intervals:
        if not merged or start > merged[-1][1]:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)

    return [end - start + 1 for start, end in merged]`,
    },
    optimalSolution: {
      title: "Optimal Single-Pass Greedy With Last-Index Map",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1) (at most 26 letters)",
      intuition:
        "Precompute the last index of each letter. Walk through s tracking the furthest required end of the current partition; whenever i == end, close the partition and start a new one.",
      code: `def partitionLabels(s: str) -> list[int]:
    last = {ch: i for i, ch in enumerate(s)}
    res = []
    start = end = 0

    for i, ch in enumerate(s):
        end = max(end, last[ch])
        if i == end:
            res.append(end - start + 1)
            start = i + 1

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute last occurrence of each character",
        explanation:
          'For s = "abacdd", last = {a: 2, b: 1, c: 3, d: 5}. Start at i = 0 ("a"): end = max(0, 2) = 2.',
        array: {
          label: 's = "abacdd"',
          cells: ["a", "b", "a", "c", "d", "d"],
          window: [0, 2],
          highlights: [0],
          pointers: [
            { index: 0, label: "i,start" },
            { index: 2, label: "end" },
          ],
        },
        state: [
          { label: "last", value: "{a:2, b:1, c:3, d:5}" },
          { label: "end", value: "2" },
        ],
        callout: "Partition must extend at least to index 2 to include all 'a's.",
      },
      {
        title: "Step 2: Reach i == end at index 2 -> cut!",
        explanation:
          'At i = 1 ("b"), last[b] = 1 <= 2. At i = 2 ("a"), i == end (2)! Append length 3 and set start = 3.',
        array: {
          label: 'Cut 1: "aba" (len 3)',
          cells: ["a", "b", "a", "c", "d", "d"],
          window: [0, 2],
          highlights: [2],
          pointers: [
            { index: 0, label: "start" },
            { index: 2, label: "i==end" },
          ],
        },
        state: [
          { label: "res", value: "[3]" },
          { label: "Next start", value: "3" },
        ],
        callout: "Cutting as early as possible maximizes total number of partitions.",
      },
      {
        title: "Step 3: Finish remaining partitions",
        explanation:
          'At i = 3 ("c"), end = 3 -> cut (len 1). At i = 4..5 ("dd"), end = 5 -> cut at 5 (len 2). Return [3, 1, 2].',
        array: {
          label: 'Cuts: "aba" | "c" | "dd"',
          cells: ["a", "b", "a", "c", "d", "d"],
          window: [4, 5],
          highlights: [3, 5],
          pointers: [
            { index: 4, label: "start" },
            { index: 5, label: "i==end" },
          ],
        },
        state: [
          { label: "res", value: "[3, 1, 2]" },
          { label: "Return", value: "[3, 1, 2]" },
        ],
        callout: "Two linear scans, zero sorting -> O(n) time, O(1) space.",
      },
    ],
  },

  // 12. Minimize Max Distance to Gas Station (#774)
  774: {
    leetcodeId: 774,
    description:
      "Given a sorted array stations of gas station positions along a highway and an integer k representing additional stations you may build anywhere (including non-integer positions), return the smallest possible value of the maximum gap between adjacent stations. Answers within 10^-6 of the true value are accepted.",
    examples: [
      {
        input: "stations = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], k = 9",
        output: "0.50000",
        explanation:
          "Place 1 new station in the middle of each of the 9 unit gaps, cutting the max gap from 1.0 to 0.5.",
      },
      {
        input: "stations = [23, 24, 36, 39, 46, 56, 57, 65, 84, 98], k = 1",
        output: "14.00000",
        explanation:
          "Splitting the largest gap (84 - 65 = 19) into two halves of 9.5 leaves the gap (98 - 84 = 14) as the new maximum.",
      },
    ],
    constraints: [
      "10 <= stations.length <= 2000",
      "0 <= stations[i] <= 10^8 (strictly increasing)",
      "1 <= k <= 10^6",
    ],
    analogy: {
      title: "Testing a Speed-Limit Threshold on Highway Gaps",
      story:
        "Instead of figuring out one-by-one where to drop a million new gas stations, ask a simpler yes/no question: 'If no gap is allowed to exceed D miles, how many extra stations do I need to chop up every oversized gap?' Because smaller D always requires more stations, you can binary search D to the exact precision needed.",
      mapping: [
        { concept: "Candidate gap mid", realWorld: "Maximum allowed distance between neighboring stations" },
        { concept: "int((gap - 1e-12) // mid) or math.ceil(gap/mid)-1", realWorld: "Minimum extra stations needed to keep that gap <= mid" },
        { concept: "Binary search on [0, max_gap]", realWorld: "Zooming in on the tightest feasible distance D" },
      ],
    },
    simpleSolution: {
      title: "Simple Max-Heap Greedy Splitting",
      language: "python",
      timeComplexity: "O(k log n) (too slow when k = 10^6)",
      spaceComplexity: "O(n)",
      intuition:
        "Push every original gap into a max-heap along with its current piece count. Repeat k times: pop the largest current sub-gap and increment its piece count by 1.",
      code: `import heapq

def minmaxGasDist(stations: list[int], k: int) -> float:
    # Store (-current_gap, original_gap, parts)
    heap = [(-(stations[i + 1] - stations[i]), stations[i + 1] - stations[i], 1)
            for i in range(len(stations) - 1)]
    heapq.heapify(heap)

    for _ in range(k):
        _, orig, parts = heapq.heappop(heap)
        parts += 1
        heapq.heappush(heap, (-orig / parts, orig, parts))

    return -heap[0][0]`,
    },
    optimalSolution: {
      title: "Optimal Binary Search on Floating-Point Answer",
      language: "python",
      timeComplexity: "O(n log(max_gap / 1e-6))",
      spaceComplexity: "O(1)",
      intuition:
        "Binary search D in [0, max_gap]. For a given D, each gap g needs floor(g / D) new stations (or ceil(g / D) - 1) so every sub-gap is <= D. If the total needed <= k, shrink hi = mid; else raise lo = mid.",
      code: `def minmaxGasDist(stations: list[int], k: int) -> float:
    gaps = [stations[i + 1] - stations[i] for i in range(len(stations) - 1)]
    lo, hi = 0.0, float(max(gaps))

    def feasible(d: float) -> bool:
        needed = 0
        for g in gaps:
            needed += int(g / d)
            if needed > k:
                return False
        return True

    while hi - lo > 1e-6:
        mid = (lo + hi) / 2.0
        if feasible(mid):
            hi = mid
        else:
            lo = mid
    return hi`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute gaps and search range",
        explanation:
          "Example: stations = [0, 10, 14], k = 2. Gaps = [10, 4]. Search D in [0.0, 10.0].",
        array: {
          label: "Original gaps (k = 2)",
          cells: [10, 4],
          highlights: [0],
          pointers: [{ index: 0, label: "max=10" }],
        },
        state: [
          { label: "[lo, hi]", value: "[0.0, 10.0]" },
          { label: "mid", value: "5.0" },
        ],
        callout: "Checking feasibility takes only one O(n) pass over gaps.",
      },
      {
        title: "Step 2: Test mid = 5.0",
        explanation:
          "Gap 10 needs 1 station (5+5), gap 4 needs 0. Total needed = 1 <= k (2) -> feasible! Shrink hi = 5.0.",
        array: {
          label: "Stations needed at D = 5.0",
          cells: ["10 -> 1", "4 -> 0"],
          highlights: [0, 1],
        },
        state: [
          { label: "needed", value: "1 <= 2 (Yes)" },
          { label: "New [lo, hi]", value: "[0.0, 5.0]" },
        ],
        callout: "Monotonicity: if D works, any D' > D also works.",
      },
      {
        title: "Step 3: Narrow to D = 4.0",
        explanation:
          "At mid = 2.5, needed = 3 + 1 = 4 > 2 (No -> lo = 2.5). At mid = 3.75, needed = 2 + 1 = 3 > 2 (No). Converges to 4.0!",
        array: {
          label: "Converged answer D = 4.0",
          cells: ["10 -> 2 (3.33)", "4 -> 0 (4.0)"],
          highlights: [1],
        },
        state: [
          { label: "needed", value: "2 <= 2 (Yes)" },
          { label: "Return", value: "4.00000" },
        ],
        callout: "Loop runs ~45 iterations for 1e-6 precision -> O(n log(max/eps)).",
      },
    ],
  },

  // 13. Swim in Rising Water (#778)
  778: {
    leetcodeId: 778,
    description:
      "You are given an n x n grid where grid[r][c] is the elevation of cell (r, c) (a permutation of 0..n^2-1). At time t, water covers all cells with elevation <= t, and you can swim instantly between any 4-directionally adjacent submerged cells. Return the minimum time t to swim from (0, 0) to (n - 1, n - 1).",
    examples: [
      {
        input: "grid = [[0, 2], [1, 3]]",
        output: "3",
        explanation:
          "Destination (1, 1) has elevation 3, so you must wait until t = 3.",
      },
      {
        input: "grid = [[0, 1, 2], [5, 4, 3], [6, 7, 8]]",
        output: "8",
        explanation:
          "Every valid path to (2, 2) must end on elevation 8.",
      },
    ],
    constraints: [
      "n == grid.length == grid[i].length",
      "1 <= n <= 50",
      "Each value in [0, n^2 - 1] appears exactly once.",
    ],
    analogy: {
      title: "Finding the Lowest Mountain Pass Between Two Valleys",
      story:
        "You want a route from top-left to bottom-right whose highest peak along the way is as low as possible. Always step into the lowest-elevation neighboring cell you haven't explored yet — the highest peak you ever had to cross before touching the finish line is your exact answer.",
      mapping: [
        { concept: "Min-heap (max_elev, r, c)", realWorld: "Always advancing across the lowest available pass next" },
        { concept: "max(t, grid[nr][nc])", realWorld: "Tracking the highest peak encountered along the path" },
        { concept: "First pop of (n-1, n-1)", realWorld: "Guaranteed optimal minimax elevation" },
      ],
    },
    simpleSolution: {
      title: "Simple Binary Search on Time + BFS",
      language: "python",
      timeComplexity: "O(n^2 log n)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Binary search the water level t in [max(start, end), n^2 - 1]. For each candidate t, run BFS/DFS to check if (0, 0) can reach (n-1, n-1) using only cells <= t.",
      code: `from collections import deque

def swimInWater(grid: list[list[int]]) -> int:
    n = len(grid)

    def can_reach(t: int) -> bool:
        if grid[0][0] > t:
            return False
        q = deque([(0, 0)])
        seen = {(0, 0)}
        while q:
            r, c = q.popleft()
            if r == n - 1 and c == n - 1:
                return True
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen and grid[nr][nc] <= t:
                    seen.add((nr, nc))
                    q.append((nr, nc))
        return False

    lo, hi = max(grid[0][0], grid[-1][-1]), n * n - 1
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
      timeComplexity: "O(n^2 log n)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Run Dijkstra where path cost is the maximum elevation along the path. Pop the cell with the smallest current water level, update max_time, and return as soon as (n-1, n-1) is popped.",
      code: `import heapq

def swimInWater(grid: list[list[int]]) -> int:
    n = len(grid)
    heap = [(grid[0][0], 0, 0)]
    seen = {(0, 0)}
    ans = 0

    while heap:
        elev, r, c = heapq.heappop(heap)
        ans = max(ans, elev)
        if r == n - 1 and c == n - 1:
            return ans
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                heapq.heappush(heap, (grid[nr][nc], nr, nc))
    return ans`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at (0,0) with elevation 0",
        explanation:
          "Pop (0, 0, 0). Push neighbors (0,1)=5 and (1,0)=1 into the min-heap.",
        grid: {
          label: "Elevations",
          rows: [
            [0, 5],
            [1, 3],
          ],
          active: [0, 0],
          highlights: [[0, 0]],
        },
        state: [
          { label: "ans", value: "0" },
          { label: "Heap", value: "[(1, 1, 0), (5, 0, 1)]" },
        ],
        callout: "Min-heap always prefers the lower-elevation neighbor.",
      },
      {
        title: "Step 2: Pop (1,0) with elevation 1",
        explanation:
          "Update ans = max(0, 1) = 1. Push unvisited neighbor (1,1) with elevation 3.",
        grid: {
          label: "Expanded to (1,0)",
          rows: [
            [0, 5],
            [1, 3],
          ],
          active: [1, 0],
          highlights: [
            [0, 0],
            [1, 0],
          ],
        },
        state: [
          { label: "ans", value: "1" },
          { label: "Heap", value: "[(3, 1, 1), (5, 0, 1)]" },
        ],
        callout: "(0,1)=5 stays waiting in the heap while lower cells are explored.",
      },
      {
        title: "Step 3: Pop destination (1,1) with elevation 3",
        explanation:
          "Update ans = max(1, 3) = 3. Reached (n-1, n-1) -> return 3 without ever touching cell 5!",
        grid: {
          label: "Reached target",
          rows: [
            [0, 5],
            [1, 3],
          ],
          active: [1, 1],
          highlights: [
            [0, 0],
            [1, 0],
            [1, 1],
          ],
        },
        state: [
          { label: "ans", value: "3" },
          { label: "Return", value: "3" },
        ],
        callout: "Equivalent to Prim's MST stopping the moment start connects to end.",
      },
    ],
  },

  // 14. Is Graph Bipartite? (#785)
  785: {
    leetcodeId: 785,
    description:
      "Given an undirected graph represented as an adjacency list where graph[u] lists all neighbors of node u, determine whether the nodes can be partitioned into two independent sets A and B such that every edge connects a node in A to a node in B.",
    examples: [
      {
        input: "graph = [[1, 3], [0, 2], [1, 3], [0, 2]]",
        output: "true",
        explanation:
          "Partition into {0, 2} and {1, 3}; every edge goes between the two sets.",
      },
      {
        input: "graph = [[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]]",
        output: "false",
        explanation:
          "Nodes 0, 1, and 2 form an odd cycle (triangle), making 2-coloring impossible.",
      },
    ],
    constraints: [
      "1 <= graph.length <= 100",
      "No self-loops or parallel edges; the graph may be disconnected.",
    ],
    analogy: {
      title: "Seating Rivals at Two Banquet Tables",
      story:
        "Every edge represents two guests who refuse to sit at the same table. Place the first guest at Table A, put all their rivals at Table B, put those rivals' rivals at Table A, and so on. If you ever discover two rivals forced onto the same table, a valid seating is impossible.",
      mapping: [
        { concept: "color[u] in {0, 1}", realWorld: "Assigning a guest to Table A (0) or Table B (1)" },
        { concept: "color[v] = 1 - color[u]", realWorld: "Placing every rival at the opposite table" },
        { concept: "color[v] == color[u]", realWorld: "Conflict! Two rivals ended up at the same table (odd cycle)" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive DFS 2-Coloring",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      intuition:
        "Loop over all nodes (handling disconnected components). For any uncolored node, assign color 0 and recursively assign the opposite color to neighbors, returning False on any same-color edge.",
      code: `def isBipartite(graph: list[list[int]]) -> bool:
    color = {}

    def dfs(u: int, c: int) -> bool:
        color[u] = c
        for v in graph[u]:
            if v in color:
                if color[v] == c:
                    return False
            elif not dfs(v, 1 - c):
                return False
        return True

    for i in range(len(graph)):
        if i not in color and not dfs(i, 0):
            return False
    return True`,
    },
    optimalSolution: {
      title: "Optimal Iterative BFS 2-Coloring",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      intuition:
        "Use a flat array color of size n initialized to -1. For each uncolored node, run BFS alternating 0 and 1 across levels; immediately return False if an edge joins two same-colored nodes.",
      code: `from collections import deque

def isBipartite(graph: list[list[int]]) -> bool:
    n = len(graph)
    color = [-1] * n

    for start in range(n):
        if color[start] != -1:
            continue
        color[start] = 0
        q = deque([start])
        while q:
            u = q.popleft()
            for v in graph[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    q.append(v)
                elif color[v] == color[u]:
                    return False
    return True`,
    },
    diagramSteps: [
      {
        title: "Step 1: Color node 0 as A (0)",
        explanation:
          "Start BFS at node 0 with color 0. Push 0 into the queue.",
        graph: {
          label: "4-cycle graph",
          nodes: [
            { id: "0", label: "0 [A]", x: 90, y: 40, highlight: true },
            { id: "1", label: "1 (?)", x: 250, y: 40 },
            { id: "2", label: "2 (?)", x: 250, y: 150 },
            { id: "3", label: "3 (?)", x: 90, y: 150 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "1", to: "2" },
            { from: "2", to: "3" },
            { from: "3", to: "0" },
          ],
        },
        state: [
          { label: "color", value: "[0, -1, -1, -1]" },
          { label: "Queue", value: "[0]" },
        ],
        callout: "Loop over all nodes 0..n-1 so disconnected components are checked too.",
      },
      {
        title: "Step 2: Color neighbors 1 and 3 as B (1)",
        explanation:
          "Pop 0. Both neighbors 1 and 3 are uncolored, so set color[1] = color[3] = 1 and enqueue them.",
        graph: {
          label: "Level 1 colored B",
          nodes: [
            { id: "0", label: "0 [A]", x: 90, y: 40 },
            { id: "1", label: "1 [B]", x: 250, y: 40, highlight: true },
            { id: "2", label: "2 (?)", x: 250, y: 150 },
            { id: "3", label: "3 [B]", x: 90, y: 150, highlight: true },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "1", to: "2" },
            { from: "2", to: "3" },
            { from: "3", to: "0" },
          ],
        },
        state: [
          { label: "color", value: "[0, 1, -1, 1]" },
          { label: "Queue", value: "[1, 3]" },
        ],
        callout: "If edge (1, 3) existed, color[1] == color[3] would immediately fail.",
      },
      {
        title: "Step 3: Color node 2 as A (0) and verify",
        explanation:
          "Pop 1 -> color[2] = 0. Pop 3 -> checks neighbor 2 (color 0 != 1, OK!). No conflicts -> return True.",
        graph: {
          label: "Valid 2-coloring",
          nodes: [
            { id: "0", label: "0 [A]", x: 90, y: 40 },
            { id: "1", label: "1 [B]", x: 250, y: 40 },
            { id: "2", label: "2 [A]", x: 250, y: 150, highlight: true },
            { id: "3", label: "3 [B]", x: 90, y: 150 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "1", to: "2" },
            { from: "2", to: "3" },
            { from: "3", to: "0" },
          ],
        },
        state: [
          { label: "color", value: "[0, 1, 0, 1]" },
          { label: "Return", value: "True" },
        ],
        callout: "A graph is bipartite if and only if it contains no odd-length cycle.",
      },
    ],
  },

  // 15. Cheapest Flights Within K Stops (#787)
  787: {
    leetcodeId: 787,
    description:
      "There are n cities connected by directed flights where flights[i] = [from, to, price]. Given a source city src, destination city dst, and an integer k, return the lowest total cost to travel from src to dst with at most k intermediate stops, or -1 if no such route exists.",
    examples: [
      {
        input: "n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1",
        output: "700",
        explanation:
          "With at most 1 stop, route 0 -> 1 -> 3 costs 700. Route 0 -> 1 -> 2 -> 3 costs 400 but uses 2 stops.",
      },
      {
        input: "n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 0",
        output: "500",
        explanation:
          "Zero stops allowed means only the direct flight 0 -> 2 (cost 500) is valid.",
      },
    ],
    constraints: [
      "1 <= n <= 100",
      "0 <= flights.length <= n * (n - 1) / 2",
      "1 <= price <= 10^4, 0 <= k < n",
    ],
    analogy: {
      title: "Booking Multi-Leg Flights Round by Round",
      story:
        "You have a strict layover limit of k stops (meaning at most k + 1 flight legs). On round 1, compute the cheapest 1-leg fare to every city. On round 2, using ONLY yesterday's snapshot of fares (so you don't accidentally chain two legs in one round), compute the cheapest 2-leg fares, repeating k + 1 times.",
      mapping: [
        { concept: "k + 1 Bellman-Ford rounds", realWorld: "Allowing at most k + 1 flight legs (k layovers)" },
        { concept: "nxt = prices[:] snapshot", realWorld: "Freezing previous round's fares so one round adds at most one leg" },
        { concept: "nxt[v] = min(nxt[v], prices[u] + w)", realWorld: "Checking if flying to u then taking leg u->v beats current best" },
      ],
    },
    simpleSolution: {
      title: "Simple Bellman-Ford Capped at k + 1 Rounds",
      language: "python",
      timeComplexity: "O(k * E)",
      spaceComplexity: "O(n)",
      intuition:
        "Run k + 1 relaxation rounds over all flights. Copy the distance array at the start of each round so each iteration extends paths by strictly one flight.",
      code: `def findCheapestPrice(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    INF = float("inf")
    prices = [INF] * n
    prices[src] = 0

    for _ in range(k + 1):
        nxt = prices[:]
        for u, v, w in flights:
            if prices[u] != INF and prices[u] + w < nxt[v]:
                nxt[v] = prices[u] + w
        prices = nxt

    return -1 if prices[dst] == INF else int(prices[dst])`,
    },
    optimalSolution: {
      title: "Optimal Level-by-Level BFS (SPFA With Stop Limit)",
      language: "python",
      timeComplexity: "O(k * E) worst case, faster via pruning",
      spaceComplexity: "O(n + E)",
      intuition:
        "Expand BFS level by level (each level = 1 flight leg, up to k + 1 levels). Maintain best[city] and only enqueue a neighbor when we strictly improve its known cost.",
      code: `from collections import defaultdict, deque

def findCheapestPrice(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    graph = defaultdict(list)
    for u, v, w in flights:
        graph[u].append((v, w))

    best = [float("inf")] * n
    best[src] = 0
    q = deque([(src, 0)])
    stops = 0

    while q and stops <= k:
        for _ in range(len(q)):
            u, cost = q.popleft()
            for v, w in graph[u]:
                if cost + w < best[v]:
                    best[v] = cost + w
                    q.append((v, best[v]))
        stops += 1

    return -1 if best[dst] == float("inf") else int(best[dst])`,
    },
    diagramSteps: [
      {
        title: "Step 1: Round 0 (0 flights taken)",
        explanation:
          "src = 0, dst = 3, k = 1 (max 2 legs). Initialize prices = [0, inf, inf, inf].",
        graph: {
          label: "Initial fares (k = 1)",
          nodes: [
            { id: "0", label: "0 ($0)", x: 60, y: 100, highlight: true },
            { id: "1", label: "1 (inf)", x: 160, y: 40 },
            { id: "2", label: "2 (inf)", x: 160, y: 160 },
            { id: "3", label: "3 (inf)", x: 290, y: 100 },
          ],
          edges: [
            { from: "0", to: "1", label: "100", directed: true },
            { from: "1", to: "2", label: "100", directed: true },
            { from: "1", to: "3", label: "600", directed: true },
            { from: "2", to: "3", label: "200", directed: true },
          ],
        },
        state: [
          { label: "prices", value: "[0, inf, inf, inf]" },
          { label: "Legs used", value: "0 / 2" },
        ],
        callout: "At most k stops means at most k + 1 edges.",
      },
      {
        title: "Step 2: Round 1 (1 flight leg)",
        explanation:
          "From city 0, relax 0 -> 1 ($100). Snapshot prevents relaxing 1 -> 2 or 1 -> 3 in the same round.",
        graph: {
          label: "After 1 leg",
          nodes: [
            { id: "0", label: "0 ($0)", x: 60, y: 100 },
            { id: "1", label: "1 ($100)", x: 160, y: 40, highlight: true },
            { id: "2", label: "2 (inf)", x: 160, y: 160 },
            { id: "3", label: "3 (inf)", x: 290, y: 100 },
          ],
          edges: [
            { from: "0", to: "1", label: "100", directed: true },
            { from: "1", to: "2", label: "100", directed: true },
            { from: "1", to: "3", label: "600", directed: true },
            { from: "2", to: "3", label: "200", directed: true },
          ],
        },
        state: [
          { label: "prices", value: "[0, 100, inf, inf]" },
          { label: "Legs used", value: "1 / 2" },
        ],
        callout: "Copying prices[:] guarantees strict 1-leg-per-round progression.",
      },
      {
        title: "Step 3: Round 2 (2 flight legs = 1 stop)",
        explanation:
          "From city 1 ($100), reach city 2 ($200) and city 3 ($700). Stop budget exhausted -> return 700.",
        graph: {
          label: "After 2 legs (k = 1 stop)",
          nodes: [
            { id: "0", label: "0 ($0)", x: 60, y: 100 },
            { id: "1", label: "1 ($100)", x: 160, y: 40 },
            { id: "2", label: "2 ($200)", x: 160, y: 160, highlight: true },
            { id: "3", label: "3 ($700)", x: 290, y: 100, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", label: "100", directed: true },
            { from: "1", to: "2", label: "100", directed: true },
            { from: "1", to: "3", label: "600", directed: true },
            { from: "2", to: "3", label: "200", directed: true },
          ],
        },
        state: [
          { label: "prices", value: "[0, 100, 200, 700]" },
          { label: "Return", value: "700" },
        ],
        callout: "The cheaper 0->1->2->3 ($400) needs 3 legs, so it is correctly excluded.",
      },
    ],
  },

  // 16. All Paths From Source to Target (#797)
  797: {
    leetcodeId: 797,
    description:
      "Given a directed acyclic graph (DAG) of n nodes labeled 0 to n - 1 as an adjacency list, return all possible directed paths from node 0 to node n - 1 in any order.",
    examples: [
      {
        input: "graph = [[1, 2], [3], [3], []]",
        output: "[[0, 1, 3], [0, 2, 3]]",
        explanation:
          "Two routes lead from 0 to 3: via node 1 or via node 2.",
      },
      {
        input: "graph = [[4, 3, 1], [3, 2, 4], [3], [4], []]",
        output: "[[0,4], [0,3,4], [0,1,3,4], [0,1,2,3,4], [0,1,4]]",
        explanation:
          "Every distinct chain from 0 to 4 is enumerated.",
      },
    ],
    constraints: [
      "2 <= n <= 15",
      "The input graph is guaranteed to be a DAG (no cycles).",
    ],
    analogy: {
      title: "Hiking Every Trail From Basecamp to the Summit",
      story:
        "All trails go strictly uphill (no loops). You carry a trail log of waypoints visited so far. At every fork, you walk down one branch, record the full route whenever you hit the summit, and erase the last waypoint when backtracking to try the next fork.",
      mapping: [
        { concept: "path list", realWorld: "Trail log recording waypoints from basecamp to current spot" },
        { concept: "path.append(nxt) / path.pop()", realWorld: "Walking down a fork and backtracking afterward" },
        { concept: "No visited set needed", realWorld: "Trails only go uphill (DAG), so you can never loop" },
      ],
    },
    simpleSolution: {
      title: "Simple BFS Storing Partial Paths",
      language: "python",
      timeComplexity: "O(2^n * n)",
      spaceComplexity: "O(2^n * n)",
      intuition:
        "Queue partial paths starting with [0]. Pop a path; if its last node is n - 1, add it to the results, otherwise enqueue a new extended copy for each outgoing neighbor.",
      code: `from collections import deque

def allPathsSourceTarget(graph: list[list[int]]) -> list[list[int]]:
    target = len(graph) - 1
    res = []
    q = deque([[0]])

    while q:
        path = q.popleft()
        if path[-1] == target:
            res.append(path)
        else:
            for nxt in graph[path[-1]]:
                q.append(path + [nxt])
    return res`,
    },
    optimalSolution: {
      title: "Optimal Backtracking DFS (Shared Path Buffer)",
      language: "python",
      timeComplexity: "O(2^n * n) output-sensitive",
      spaceComplexity: "O(n) auxiliary stack/path",
      intuition:
        "Reuse a single mutable path list during DFS, pushing on entry and popping on exit. Only copy path[:] when reaching node n - 1.",
      code: `def allPathsSourceTarget(graph: list[list[int]]) -> list[list[int]]:
    target = len(graph) - 1
    res = []
    path = [0]

    def dfs(u: int) -> None:
        if u == target:
            res.append(path[:])
            return
        for v in graph[u]:
            path.append(v)
            dfs(v)
            path.pop()

    dfs(0)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start DFS at node 0",
        explanation:
          "Initialize path = [0]. Node 0 has outgoing edges to 1 and 2; explore 1 first.",
        graph: {
          label: "DAG: 0 -> {1, 2} -> 3",
          nodes: [
            { id: "0", label: "0", x: 70, y: 100, highlight: true },
            { id: "1", label: "1", x: 180, y: 40 },
            { id: "2", label: "2", x: 180, y: 160 },
            { id: "3", label: "3 (dst)", x: 290, y: 100 },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "path", value: "[0]" },
          { label: "res", value: "[]" },
        ],
        callout: "DAG property guarantees we never revisit a node on the current path.",
      },
      {
        title: "Step 2: Reach target via 0 -> 1 -> 3",
        explanation:
          "Push 1, then push 3. u == target (3), so snapshot [0, 1, 3] into res, then pop 3 and pop 1.",
        graph: {
          label: "First complete path",
          nodes: [
            { id: "0", label: "0", x: 70, y: 100, highlight: true },
            { id: "1", label: "1", x: 180, y: 40, highlight: true },
            { id: "2", label: "2", x: 180, y: 160 },
            { id: "3", label: "3 (dst)", x: 290, y: 100, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "path", value: "[0, 1, 3] -> backtrack to [0]" },
          { label: "res", value: "[[0, 1, 3]]" },
        ],
        callout: "Always append a copy path[:], not a reference to the mutable list.",
      },
      {
        title: "Step 3: Explore second branch 0 -> 2 -> 3",
        explanation:
          "Push 2, then push 3 -> record [0, 2, 3]. Backtrack completely and return both paths.",
        graph: {
          label: "Second complete path",
          nodes: [
            { id: "0", label: "0", x: 70, y: 100, highlight: true },
            { id: "1", label: "1", x: 180, y: 40 },
            { id: "2", label: "2", x: 180, y: 160, highlight: true },
            { id: "3", label: "3 (dst)", x: 290, y: 100, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "2", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "res", value: "[[0, 1, 3], [0, 2, 3]]" },
          { label: "Aux space", value: "O(n)" },
        ],
        callout: "Backtracking uses only O(n) extra memory beyond the output itself.",
      },
    ],
  },

  // 17. Find Eventual Safe States (#802)
  802: {
    leetcodeId: 802,
    description:
      "Given a directed graph of n nodes where graph[i] lists the outgoing neighbors of node i, a terminal node has no outgoing edges, and a safe node is one where every path starting from it eventually ends at a terminal node (never entering a cycle). Return all safe nodes in ascending order.",
    examples: [
      {
        input: "graph = [[1,2],[2,3],[5],[0],[5],[],[]]",
        output: "[2, 4, 5, 6]",
        explanation:
          "Nodes 5 and 6 are terminal; nodes 2 and 4 only lead to 5. Nodes 0, 1, 3 can loop in cycle 0 -> 1 -> 3 -> 0.",
      },
      {
        input: "graph = [[1,2,3,4],[1,2],[3,4],[0,4],[]]",
        output: "[4]",
        explanation:
          "Only node 4 is safe; every other node can reach a cycle.",
      },
    ],
    constraints: [
      "1 <= n <= 10^4",
      "0 <= total edges <= 4 * 10^4",
      "graph[i] is sorted in strictly increasing order and may contain self-loops.",
    ],
    analogy: {
      title: "Peeling Safe Exits Backward From a One-Way City",
      story:
        "Intersections with zero outgoing roads are guaranteed dead-end exits (safe). Reverse every one-way street sign: any intersection whose outgoing roads ALL point to already-proven safe intersections becomes safe too. Peel them away layer by layer — anyone left over is trapped in or feeds into a roundabout (cycle).",
      mapping: [
        { concept: "outdegree[u] == 0", realWorld: "Dead-end terminal exits that cannot loop" },
        { concept: "Reversed graph + Kahn's BFS", realWorld: "Working backward from safe exits to peel off safe predecessors" },
        { concept: "3-color DFS (0=unseen, 1=visiting, 2=safe)", realWorld: "Detecting any cycle immediately on a gray node" },
      ],
    },
    simpleSolution: {
      title: "Simple Reverse-Graph Topological Sort (Kahn's BFS)",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      intuition:
        "Build the reversed adjacency list and record each node's outdegree. Start a queue with all terminal nodes (outdegree 0). Pop safe nodes and decrement predecessors' outdegrees; whenever a predecessor hits 0, it is also safe.",
      code: `from collections import deque

def eventualSafeNodes(graph: list[list[int]]) -> list[int]:
    n = len(graph)
    rev = [[] for _ in range(n)]
    outdeg = [0] * n

    for u, nbrs in enumerate(graph):
        outdeg[u] = len(nbrs)
        for v in nbrs:
            rev[v].append(u)

    q = deque([i for i in range(n) if outdeg[i] == 0])
    safe = [False] * n
    while q:
        u = q.popleft()
        safe[u] = True
        for prev in rev[u]:
            outdeg[prev] -= 1
            if outdeg[prev] == 0:
                q.append(prev)

    return [i for i in range(n) if safe[i]]`,
    },
    optimalSolution: {
      title: "Optimal 3-State DFS Cycle Detection (No Graph Reversal)",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      intuition:
        "Track state[u]: 0 = unvisited, 1 = currently on recursion stack (unsafe if revisited), 2 = proven safe. A node becomes state 2 only if all its outgoing neighbors are state 2.",
      code: `def eventualSafeNodes(graph: list[list[int]]) -> list[int]:
    n = len(graph)
    state = [0] * n  # 0=unvisited, 1=visiting, 2=safe

    def is_safe(u: int) -> bool:
        if state[u] != 0:
            return state[u] == 2
        state[u] = 1
        for v in graph[u]:
            if not is_safe(v):
                return False
        state[u] = 2
        return True

    return [i for i in range(n) if is_safe(i)]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Identify terminal nodes (outdeg = 0)",
        explanation:
          "Example: 0->1, 1->0 (cycle), 2->3, 3->[]. Node 3 has outdeg = 0 so it is immediately safe.",
        graph: {
          label: "Initial graph",
          nodes: [
            { id: "0", label: "0 (out=1)", x: 70, y: 60 },
            { id: "1", label: "1 (out=1)", x: 180, y: 60 },
            { id: "2", label: "2 (out=1)", x: 70, y: 160 },
            { id: "3", label: "3 (SAFE)", x: 180, y: 160, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "1", to: "0", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "Queue", value: "[3]" },
          { label: "safe", value: "{3}" },
        ],
        callout: "Every terminal node is trivially safe.",
      },
      {
        title: "Step 2: Propagate safety backward from node 3",
        explanation:
          "Pop 3. Decrement outdeg[2] from 1 -> 0. Node 2 has no remaining unsafe exits, so push 2 into the queue.",
        graph: {
          label: "Node 2 becomes safe",
          nodes: [
            { id: "0", label: "0 (out=1)", x: 70, y: 60 },
            { id: "1", label: "1 (out=1)", x: 180, y: 60 },
            { id: "2", label: "2 (SAFE)", x: 70, y: 160, highlight: true },
            { id: "3", label: "3 (SAFE)", x: 180, y: 160, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "1", to: "0", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "Queue", value: "[2]" },
          { label: "safe", value: "{2, 3}" },
        ],
        callout: "Only nodes whose ALL outgoing edges reach safe nodes drop to outdeg 0.",
      },
      {
        title: "Step 3: Cycle nodes never reach outdeg 0",
        explanation:
          "Queue empties. Nodes 0 and 1 still have outdeg = 1 (mutual cycle). Return sorted safe nodes [2, 3].",
        graph: {
          label: "Final classification",
          nodes: [
            { id: "0", label: "0 (cycle)", x: 70, y: 60 },
            { id: "1", label: "1 (cycle)", x: 180, y: 60 },
            { id: "2", label: "2 (SAFE)", x: 70, y: 160, highlight: true },
            { id: "3", label: "3 (SAFE)", x: 180, y: 160, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "1", to: "0", directed: true },
            { from: "2", to: "3", directed: true },
          ],
        },
        state: [
          { label: "Return", value: "[2, 3]" },
          { label: "Complexity", value: "O(V + E)" },
        ],
        callout: "Both Kahn's BFS and 3-color DFS run in linear O(V + E) time.",
      },
    ],
  },

  // 18. Keys and Rooms (#841)
  841: {
    leetcodeId: 841,
    description:
      "There are n locked rooms labeled 0 to n - 1, except room 0 which starts unlocked. Each rooms[i] lists the keys found inside room i. Starting from room 0, return true if you can eventually unlock and visit every single room, or false otherwise.",
    examples: [
      {
        input: "rooms = [[1], [2], [3], []]",
        output: "true",
        explanation:
          "Room 0 gives key 1 -> room 1 gives key 2 -> room 2 gives key 3. All 4 rooms are visited.",
      },
      {
        input: "rooms = [[1, 3], [3, 0, 1], [2], [0]]",
        output: "false",
        explanation:
          "Key 2 is locked inside room 2 itself, so room 2 can never be entered.",
      },
    ],
    constraints: [
      "2 <= n <= 1000",
      "0 <= total keys <= 3000",
      "All keys in rooms[i] are integers in [0, n - 1].",
    ],
    analogy: {
      title: "Unlocking Hotel Rooms With a Growing Keychain",
      story:
        "You stand in the unlocked lobby (room 0) and drop every key you find onto your keychain. Whenever you pick up a key to a room you haven't entered yet, you walk inside and collect its keys too. At the end, check whether your visited count matches the total number of rooms.",
      mapping: [
        { concept: "rooms[u]", realWorld: "Keys sitting on the table inside room u" },
        { concept: "visited set", realWorld: "Rooms you have already unlocked and explored" },
        { concept: "len(visited) == len(rooms)", realWorld: "Confirming no room remained locked forever" },
      ],
    },
    simpleSolution: {
      title: "Simple Recursive DFS Reachability",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      intuition:
        "Treat keys as directed edges. Run DFS from node 0 marking visited rooms, then check if all n rooms were visited.",
      code: `def canVisitAllRooms(rooms: list[list[int]]) -> bool:
    visited = set()

    def dfs(room: int) -> None:
        visited.add(room)
        for key in rooms[room]:
            if key not in visited:
                dfs(key)

    dfs(0)
    return len(visited) == len(rooms)`,
    },
    optimalSolution: {
      title: "Optimal Iterative Stack DFS With Boolean Array",
      language: "python",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      intuition:
        "Avoid recursion overhead using an explicit stack and a boolean visited array. Count unlocked rooms and compare with n.",
      code: `def canVisitAllRooms(rooms: list[list[int]]) -> bool:
    n = len(rooms)
    seen = [False] * n
    seen[0] = True
    stack = [0]
    count = 1

    while stack:
        room = stack.pop()
        for key in rooms[room]:
            if not seen[key]:
                seen[key] = True
                count += 1
                stack.append(key)

    return count == n`,
    },
    diagramSteps: [
      {
        title: "Step 1: Enter room 0",
        explanation:
          "rooms = [[1, 3], [3, 0], [2], [0]]. Mark room 0 seen, collect keys 1 and 3 onto the stack.",
        graph: {
          label: "Start at room 0",
          nodes: [
            { id: "0", label: "0 (open)", x: 80, y: 50, highlight: true },
            { id: "1", label: "1", x: 220, y: 50 },
            { id: "3", label: "3", x: 80, y: 150 },
            { id: "2", label: "2 (locked)", x: 220, y: 150 },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "3", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "3", to: "0", directed: true },
          ],
        },
        state: [
          { label: "stack", value: "[1, 3]" },
          { label: "count", value: "3 / 4" },
        ],
        callout: "Mark rooms seen when pushing onto the stack to avoid duplicates.",
      },
      {
        title: "Step 2: Explore rooms 3 and 1",
        explanation:
          "Pop 3 -> key 0 (already seen). Pop 1 -> keys 3, 0 (already seen). Stack becomes empty.",
        graph: {
          label: "Reachable component exhausted",
          nodes: [
            { id: "0", label: "0 (seen)", x: 80, y: 50, highlight: true },
            { id: "1", label: "1 (seen)", x: 220, y: 50, highlight: true },
            { id: "3", label: "3 (seen)", x: 80, y: 150, highlight: true },
            { id: "2", label: "2 (locked)", x: 220, y: 150 },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "3", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "3", to: "0", directed: true },
          ],
        },
        state: [
          { label: "stack", value: "[]" },
          { label: "seen", value: "[T, T, F, T]" },
        ],
        callout: "Room 2 only holds its own key and has no incoming edge from {0, 1, 3}.",
      },
      {
        title: "Step 3: Compare count with n",
        explanation:
          "Only 3 of 4 rooms were unlocked -> return False.",
        graph: {
          label: "Result: False (3 != 4)",
          nodes: [
            { id: "0", label: "0", x: 80, y: 50 },
            { id: "1", label: "1", x: 220, y: 50 },
            { id: "3", label: "3", x: 80, y: 150 },
            { id: "2", label: "2 (missed)", x: 220, y: 150, highlight: true },
          ],
          edges: [
            { from: "0", to: "1", directed: true },
            { from: "0", to: "3", directed: true },
          ],
        },
        state: [
          { label: "count == n", value: "3 == 4 -> False" },
          { label: "Complexity", value: "O(V + E)" },
        ],
        callout: "Simple graph reachability from a single source vertex 0.",
      },
    ],
  },

  // 19. Shortest Path Visiting All Nodes (#847)
  847: {
    leetcodeId: 847,
    description:
      "Given a connected undirected graph of n nodes (n <= 12), return the length (number of edges) of the shortest path that visits every node at least once. You may start and end at any node, and you are allowed to revisit nodes and reuse edges.",
    examples: [
      {
        input: "graph = [[1, 2, 3], [0], [0], [0]]",
        output: "4",
        explanation:
          "A star graph: start at leaf 1 -> 0 -> 2 -> 0 -> 3 visits all 4 nodes in 4 edges.",
      },
      {
        input: "graph = [[1], [0, 2, 4], [1, 3, 4], [2], [1, 2]]",
        output: "4",
        explanation:
          "Path 0 -> 1 -> 4 -> 2 -> 3 visits all 5 nodes in 4 edges.",
      },
    ],
    constraints: [
      "1 <= n <= 12",
      "The graph is undirected and connected.",
    ],
    analogy: {
      title: "Collecting All Passport Stamps Across a Small Archipelago",
      story:
        "Because revisiting an island is allowed (e.g. walking back through a hub to reach another leaf), your true state isn't just which island you're standing on — it's (current island, bitmask of stamps collected so far). Starting simultaneously from every island, BFS finds the shortest ferry count to fill the passport.",
      mapping: [
        { concept: "State (u, mask)", realWorld: "Standing at island u with stamp checklist mask" },
        { concept: "mask | (1 << v)", realWorld: "Stamping island v onto your passport on arrival" },
        { concept: "Multi-source BFS", realWorld: "Launching explorers from all islands at t = 0 so every edge = 1 step" },
      ],
    },
    simpleSolution: {
      title: "Simple Bitmask BFS Starting From Every Node Individually",
      language: "python",
      timeComplexity: "O(n^2 * 2^n)",
      spaceComplexity: "O(n * 2^n)",
      intuition:
        "Run a separate bitmask BFS from each possible starting node s in 0..n-1 and take the minimum steps needed to reach full mask (1 << n) - 1.",
      code: `from collections import deque

def shortestPathLength(graph: list[list[int]]) -> int:
    n = len(graph)
    if n == 1:
        return 0
    full = (1 << n) - 1
    best = float("inf")

    for start in range(n):
        q = deque([(start, 1 << start, 0)])
        seen = {(start, 1 << start)}
        while q:
            u, mask, dist = q.popleft()
            if dist >= best:
                break
            for v in graph[u]:
                nmask = mask | (1 << v)
                if nmask == full:
                    best = min(best, dist + 1)
                    q.clear()
                    break
                if (v, nmask) not in seen:
                    seen.add((v, nmask))
                    q.append((v, nmask, dist + 1))
    return int(best)`,
    },
    optimalSolution: {
      title: "Optimal Multi-Source Bitmask BFS",
      language: "python",
      timeComplexity: "O(n * 2^n)",
      spaceComplexity: "O(n * 2^n)",
      intuition:
        "Seed a single BFS queue with all (i, 1 << i) at distance 0 simultaneously. Because all transitions cost 1 edge, the very first state reaching mask == (1 << n) - 1 is guaranteed to be globally shortest.",
      code: `from collections import deque

def shortestPathLength(graph: list[list[int]]) -> int:
    n = len(graph)
    if n == 1:
        return 0
    full = (1 << n) - 1
    q = deque((i, 1 << i) for i in range(n))
    seen = {(i, 1 << i) for i in range(n)}
    steps = 0

    while q:
        steps += 1
        for _ in range(len(q)):
            u, mask = q.popleft()
            for v in graph[u]:
                nmask = mask | (1 << v)
                if nmask == full:
                    return steps
                if (v, nmask) not in seen:
                    seen.add((v, nmask))
                    q.append((v, nmask))
    return 0`,
    },
    diagramSteps: [
      {
        title: "Step 1: Seed all nodes at step 0",
        explanation:
          "Star graph 0-{1,2,3}, full = 1111 (binary). Push (0,0001), (1,0010), (2,0100), (3,1000) into queue.",
        graph: {
          label: "Step 0: Multi-source start",
          nodes: [
            { id: "0", label: "0 (0001)", x: 180, y: 100, highlight: true },
            { id: "1", label: "1 (0010)", x: 70, y: 40, highlight: true },
            { id: "2", label: "2 (0100)", x: 290, y: 40, highlight: true },
            { id: "3", label: "3 (1000)", x: 180, y: 190, highlight: true },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "0", to: "3" },
          ],
        },
        state: [
          { label: "steps", value: "0" },
          { label: "full mask", value: "1111 (15)" },
        ],
        callout: "n <= 12 is the classic signal for O(n * 2^n) bitmask state space.",
      },
      {
        title: "Step 2: Expand leaves into hub 0 (steps 1-2)",
        explanation:
          "From (1, 0010) -> step 1: (0, 0011) -> step 2: (2, 0111). Revisiting 0 is allowed because the mask grew!",
        graph: {
          label: "Path 1 -> 0 -> 2 (mask 0111)",
          nodes: [
            { id: "0", label: "0", x: 180, y: 100, highlight: true },
            { id: "1", label: "1", x: 70, y: 40, highlight: true },
            { id: "2", label: "2 (0111)", x: 290, y: 40, highlight: true },
            { id: "3", label: "3", x: 180, y: 190 },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "0", to: "3" },
          ],
        },
        state: [
          { label: "State", value: "(node=2, mask=0111)" },
          { label: "steps", value: "2" },
        ],
        callout: "(0, 0111) is distinct from (0, 0011), so revisiting hub 0 is permitted.",
      },
      {
        title: "Step 3: Return via hub 0 to leaf 3 (steps 3-4)",
        explanation:
          "Step 3: (2, 0111) -> (0, 0111). Step 4: (0, 0111) -> (3, 1111) == full -> return 4!",
        graph: {
          label: "Goal reached at step 4",
          nodes: [
            { id: "0", label: "0", x: 180, y: 100, highlight: true },
            { id: "1", label: "1", x: 70, y: 40 },
            { id: "2", label: "2", x: 290, y: 40 },
            { id: "3", label: "3 (1111)", x: 180, y: 190, highlight: true },
          ],
          edges: [
            { from: "0", to: "1" },
            { from: "0", to: "2" },
            { from: "0", to: "3" },
          ],
        },
        state: [
          { label: "Mask", value: "1111 == full" },
          { label: "Return", value: "4" },
        ],
        callout: "Each of the n * 2^n states enters the BFS queue at most once.",
      },
    ],
  },

  // 20. Shortest Subarray with Sum at Least K (#862)
  862: {
    leetcodeId: 862,
    description:
      "Given an integer array nums (which may contain negative numbers) and an integer k, return the length of the shortest non-empty contiguous subarray whose sum is at least k. If no such subarray exists, return -1.",
    examples: [
      {
        input: "nums = [2, -1, 2], k = 3",
        output: "3",
        explanation:
          "The full array [2, -1, 2] sums to 3 with length 3; no shorter subarray reaches 3.",
      },
      {
        input: "nums = [1, 2], k = 4",
        output: "-1",
        explanation:
          "Even the full array sums only to 3, which is less than 4.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^5 <= nums[i] <= 10^5",
      "1 <= k <= 10^9",
    ],
    analogy: {
      title: "Keeping Only Lower-Altitude Basecamps Along a Rolling Trail",
      story:
        "Because negative numbers can make your cumulative elevation dip, standard sliding window breaks. Instead, record cumulative prefix sums P[i]. If a later basecamp j has an even lower elevation than an earlier basecamp i, basecamp i is strictly useless — j is both closer to future summits AND gives a bigger climb! A monotonic increasing deque keeps only useful basecamps.",
      mapping: [
        { concept: "Prefix sum P[i]", realWorld: "Cumulative altitude after i steps" },
        { concept: "Pop front while P[j] - P[dq[0]] >= k", realWorld: "Climb reached k! Record length and discard dq[0] (future climbs from it would only be longer)" },
        { concept: "Pop back while P[j] <= P[dq[-1]]", realWorld: "Discarding earlier higher basecamps dominated by the newer lower one" },
      ],
    },
    simpleSolution: {
      title: "Simple Prefix Sum Nested Scan",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Build prefix sums P so sum(nums[i:j]) = P[j] - P[i]. Check all pairs (i, j) with j > i and track the smallest j - i where P[j] - P[i] >= k.",
      code: `def shortestSubarray(nums: list[int], k: int) -> int:
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x

    best = n + 1
    for i in range(n):
        for j in range(i + 1, n + 1):
            if prefix[j] - prefix[i] >= k:
                best = min(best, j - i)
                break
    return -1 if best == n + 1 else best`,
    },
    optimalSolution: {
      title: "Optimal Prefix Sum + Monotonic Increasing Deque",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain a deque of candidate start indices with strictly increasing prefix sums. For each right index j: (1) pop from the front while P[j] - P[dq[0]] >= k to tighten the best length, and (2) pop from the back while P[j] <= P[dq[-1]] to preserve monotonicity.",
      code: `from collections import deque

def shortestSubarray(nums: list[int], k: int) -> int:
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x

    dq = deque()
    best = n + 1

    for j, cur in enumerate(prefix):
        while dq and cur - prefix[dq[0]] >= k:
            best = min(best, j - dq.popleft())
        while dq and cur <= prefix[dq[-1]]:
            dq.pop()
        dq.append(j)

    return -1 if best == n + 1 else best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Build prefix sums for [2, -1, 2], k = 3",
        explanation:
          "prefix = [0, 2, 1, 3]. Push index 0 (P=0) and index 1 (P=2). Deque holds [0, 1] with increasing values [0, 2].",
        array: {
          label: "prefix sums P[0..3]",
          cells: [0, 2, 1, 3],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "j=1" }],
        },
        state: [
          { label: "deque (idx:P)", value: "[0:0, 1:2]" },
          { label: "best", value: "inf" },
        ],
        callout: "P[1] - P[0] = 2 < 3, so no valid subarray yet.",
      },
      {
        title: "Step 2: Dip at j = 2 (P = 1) pops dominated back",
        explanation:
          "P[2] = 1 <= P[1] = 2, so index 1 is popped from the back! Any future j that works with 1 works even better (shorter and larger sum) with 2.",
        array: {
          label: "prefix sums P[0..3]",
          cells: [0, 2, 1, 3],
          highlights: [1, 2],
          pointers: [{ index: 2, label: "j=2 (dip)" }],
        },
        state: [
          { label: "Popped back", value: "idx 1 (P=2 >= 1)" },
          { label: "deque (idx:P)", value: "[0:0, 2:1]" },
        ],
        callout: "Maintaining increasing P values in the deque handles negative numbers cleanly.",
      },
      {
        title: "Step 3: Hit target at j = 3 (P = 3) -> pop front",
        explanation:
          "P[3] - P[0] = 3 - 0 >= 3 -> best = min(inf, 3 - 0) = 3, pop 0 from front. P[3] - P[2] = 2 < 3 -> stop. Return 3.",
        array: {
          label: "Answer found: length 3",
          cells: [0, 2, 1, 3],
          window: [0, 3],
          highlights: [0, 3],
          pointers: [
            { index: 0, label: "pop front" },
            { index: 3, label: "j=3" },
          ],
        },
        state: [
          { label: "deque (idx:P)", value: "[2:1, 3:3]" },
          { label: "Return", value: "3" },
        ],
        callout: "Each index enters and leaves the deque at most once -> O(n) total.",
      },
    ],
  },
};
