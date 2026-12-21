import type { ProblemGuide } from "./types";

export const BATCH_06_GUIDES: Record<number, ProblemGuide> = {
  // #234: Palindrome Linked List
  234: {
    leetcodeId: 234,
    description:
      "Given the head of a singly linked list, return true if it is a palindrome (reads the same forward and backward) or false otherwise.",
    examples: [
      {
        input: "head = [1, 2, 2, 1]",
        output: "true",
        explanation: "Reading from left to right gives 1-2-2-1, which matches right to left.",
      },
      {
        input: "head = [1, 2]",
        output: "false",
        explanation: "Forward is 1-2 while backward is 2-1, so it is not a palindrome.",
      },
    ],
    constraints: [
      "The number of nodes in the list is in the range [1, 10^5].",
      "0 <= Node.val <= 9",
      "Follow-up: Can you do it in O(n) time and O(1) space?",
    ],
    analogy: {
      title: "Folding a Strip of Ticket Stubs in Half",
      story:
        "Imagine a long paper strip of numbered ticket stubs that you can only read one-way from left to right. To check if the numbers mirror each other without copying them onto a notepad, send one finger twice as fast as another to locate the exact midpoint. Flip the second half of the strip backward so both halves point inward, then compare pairs side by side.",
      mapping: [
        { concept: "Fast & slow pointers", realWorld: "Two fingers moving at 2x and 1x speed to find the middle crease" },
        { concept: "In-place reverse of second half", realWorld: "Flipping the right half of the ticket strip backward" },
        { concept: "Two-pointer comparison", realWorld: "Checking matching stubs from both ends simultaneously" },
      ],
    },
    simpleSolution: {
      title: "Copy Values to Array & Two-Pointer Check",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Traverse the linked list and store every node value in a Python list, then check whether the list equals its reverse.",
      code: `def isPalindrome(head) -> bool:
    vals = []
    curr = head
    while curr:
        vals.append(curr.val)
        curr = curr.next
    return vals == vals[::-1]`,
    },
    optimalSolution: {
      title: "Fast/Slow Midpoint + In-Place Second-Half Reversal",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Use slow and fast pointers to locate the middle node. Reverse the second half of the list in place, then walk both halves node by node to verify every pair matches.",
      code: `def isPalindrome(head) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    # Reverse second half starting at slow
    prev = None
    while slow:
        nxt = slow.next
        slow.next = prev
        prev = slow
        slow = nxt

    # Compare first half and reversed second half
    left, right = head, prev
    while right:
        if left.val != right.val:
            return False
        left = left.next
        right = right.next
    return True`,
    },
    diagramSteps: [
      {
        title: "Step 1: Find the midpoint with fast & slow pointers",
        explanation:
          "Advance slow by 1 and fast by 2 until fast reaches the end. On [1, 2, 2, 1], slow lands at index 2 (the start of the second half).",
        array: {
          label: "Linked list nodes",
          cells: [1, 2, 2, 1],
          highlights: [2],
          pointers: [
            { index: 2, label: "slow" },
            { index: 3, label: "fast end" },
          ],
        },
        state: [
          { label: "slow", value: "index 2 (val 2)" },
          { label: "fast", value: "None" },
        ],
        callout: "Fast moves 2x speed, guaranteeing slow stops at the exact midpoint.",
      },
      {
        title: "Step 2: Reverse the second half in place",
        explanation:
          "Starting from slow (2 -> 1), reverse the links so it becomes 1 -> 2 -> None. prev now points to the tail node (1).",
        array: {
          label: "First half vs Reversed second half",
          cells: ["1 ->", "2", "|", "1 ->", "2"],
          highlights: [3, 4],
          pointers: [
            { index: 0, label: "left" },
            { index: 3, label: "right" },
          ],
        },
        state: [
          { label: "left half", value: "1 -> 2" },
          { label: "right half", value: "1 -> 2" },
        ],
        callout: "Only pointer links change — zero extra memory allocated.",
      },
      {
        title: "Step 3: Compare both halves node by node",
        explanation:
          "Compare left (1) == right (1), advance both, then compare left (2) == right (2). Right reaches None with all matches.",
        array: {
          label: "Pairwise verification",
          cells: [1, 2, 1, 2],
          highlights: [0, 1, 2, 3],
          pointers: [
            { index: 1, label: "left" },
            { index: 3, label: "right" },
          ],
        },
        state: [
          { label: "Pair 1", value: "1 == 1" },
          { label: "Pair 2", value: "2 == 2" },
          { label: "Return", value: "True" },
        ],
        callout: "O(n) time and O(1) auxiliary space.",
      },
    ],
  },

  // #235: Lowest Common Ancestor of a Binary Search Tree
  235: {
    leetcodeId: 235,
    description:
      "Given a binary search tree (BST) and two nodes p and q in the tree, find their lowest common ancestor (LCA) — the lowest node that has both p and q as descendants (a node can be a descendant of itself).",
    examples: [
      {
        input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
        output: "6",
        explanation: "Node 2 is in the left subtree and node 8 is in the right subtree of 6, so 6 is their split point.",
      },
      {
        input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4",
        output: "2",
        explanation: "Node 4 is in the right subtree of 2, and a node can be its own descendant, so the LCA is 2.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [2, 10^5].",
      "-10^9 <= Node.val <= 10^9",
      "All Node.val are unique, p != q, and both p and q exist in the BST.",
    ],
    analogy: {
      title: "Finding Where Two Highway Exits Diverge",
      story:
        "Think of a BST as a sorted highway network where every fork sends smaller exit numbers left and larger exit numbers right. Starting from the main entrance, as long as both your destinations are smaller than the current sign, take the left ramp; if both are larger, take the right ramp. The very first sign where one destination goes left and the other goes right (or you arrive at one of them) is the last junction they share.",
      mapping: [
        { concept: "Current BST node", realWorld: "Highway fork with a numbered exit sign" },
        { concept: "p.val < curr and q.val < curr", realWorld: "Both exits lie down the left branch" },
        { concept: "Split point", realWorld: "Last shared junction before the two routes diverge" },
      ],
    },
    simpleSolution: {
      title: "Recursive BST Guided Search",
      language: "python",
      timeComplexity: "O(h)",
      spaceComplexity: "O(h)",
      intuition:
        "Use the BST ordering property recursively: go left if both p and q are smaller than root, go right if both are larger, otherwise root is the LCA.",
      code: `def lowestCommonAncestor(root, p, q):
    if p.val < root.val and q.val < root.val:
        return lowestCommonAncestor(root.left, p, q)
    if p.val > root.val and q.val > root.val:
        return lowestCommonAncestor(root.right, p, q)
    return root`,
    },
    optimalSolution: {
      title: "Iterative BST Split-Point Walk",
      language: "python",
      timeComplexity: "O(h)",
      spaceComplexity: "O(1)",
      intuition:
        "Replace recursion with a single pointer loop down the tree. Because we only ever follow one child per step, no call stack is needed.",
      code: `def lowestCommonAncestor(root, p, q):
    curr = root
    while curr:
        if p.val < curr.val and q.val < curr.val:
            curr = curr.left
        elif p.val > curr.val and q.val > curr.val:
            curr = curr.right
        else:
            return curr`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at root (6) for p = 3, q = 5",
        explanation:
          "Compare both targets against root 6. Since 3 < 6 and 5 < 6, both nodes must lie in the left subtree.",
        graph: {
          label: "BST Search (p=3, q=5)",
          nodes: [
            { id: "6", label: "6", x: 160, y: 20, highlight: true },
            { id: "2", label: "2", x: 90, y: 80 },
            { id: "8", label: "8", x: 230, y: 80 },
            { id: "0", label: "0", x: 50, y: 140 },
            { id: "4", label: "4", x: 130, y: 140 },
            { id: "3", label: "3", x: 100, y: 200 },
            { id: "5", label: "5", x: 160, y: 200 },
          ],
          edges: [
            { from: "6", to: "2" },
            { from: "6", to: "8" },
            { from: "2", to: "0" },
            { from: "2", to: "4" },
            { from: "4", to: "3" },
            { from: "4", to: "5" },
          ],
        },
        state: [
          { label: "curr", value: "6" },
          { label: "Decision", value: "3 < 6 and 5 < 6 -> go left" },
        ],
        callout: "Entire right subtree (rooted at 8) is eliminated in O(1).",
      },
      {
        title: "Step 2: Move to node 2",
        explanation:
          "Both 3 > 2 and 5 > 2, so both targets lie in the right subtree of node 2.",
        graph: {
          label: "Move curr -> 2",
          nodes: [
            { id: "6", label: "6", x: 160, y: 20 },
            { id: "2", label: "2", x: 90, y: 80, highlight: true },
            { id: "8", label: "8", x: 230, y: 80 },
            { id: "0", label: "0", x: 50, y: 140 },
            { id: "4", label: "4", x: 130, y: 140 },
            { id: "3", label: "3", x: 100, y: 200 },
            { id: "5", label: "5", x: 160, y: 200 },
          ],
          edges: [
            { from: "6", to: "2" },
            { from: "6", to: "8" },
            { from: "2", to: "0" },
            { from: "2", to: "4" },
            { from: "4", to: "3" },
            { from: "4", to: "5" },
          ],
        },
        state: [
          { label: "curr", value: "2" },
          { label: "Decision", value: "3 > 2 and 5 > 2 -> go right" },
        ],
        callout: "Still no split; follow the single valid branch.",
      },
      {
        title: "Step 3: Split point found at node 4",
        explanation:
          "At node 4, 3 < 4 and 5 > 4. The targets diverge here, so node 4 is the LCA.",
        graph: {
          label: "LCA Found = 4",
          nodes: [
            { id: "6", label: "6", x: 160, y: 20 },
            { id: "2", label: "2", x: 90, y: 80 },
            { id: "8", label: "8", x: 230, y: 80 },
            { id: "0", label: "0", x: 50, y: 140 },
            { id: "4", label: "4*", x: 130, y: 140, highlight: true },
            { id: "3", label: "3", x: 100, y: 200, highlight: true },
            { id: "5", label: "5", x: 160, y: 200, highlight: true },
          ],
          edges: [
            { from: "6", to: "2" },
            { from: "6", to: "8" },
            { from: "2", to: "0" },
            { from: "2", to: "4" },
            { from: "4", to: "3" },
            { from: "4", to: "5" },
          ],
        },
        state: [
          { label: "curr", value: "4" },
          { label: "Return", value: "Node(4)" },
        ],
        callout: "O(h) time and O(1) space — never visits off-path nodes.",
      },
    ],
  },

  // #236: Lowest Common Ancestor of a Binary Tree
  236: {
    leetcodeId: 236,
    description:
      "Given a binary tree (not necessarily a BST), find the lowest common ancestor (LCA) of two given nodes p and q in the tree.",
    examples: [
      {
        input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
        output: "3",
        explanation: "Node 5 is in the left subtree of 3 and node 1 is in the right subtree, so their LCA is 3.",
      },
      {
        input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4",
        output: "5",
        explanation: "Node 4 is a descendant of 5, and a node is allowed to be a descendant of itself, so the LCA is 5.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [2, 10^5].",
      "-10^9 <= Node.val <= 10^9",
      "All Node.val are unique, p != q, and both p and q exist in the tree.",
    ],
    analogy: {
      title: "Org-Chart Escalation to Find a Shared Manager",
      story:
        "In a company org chart with no alphabetical ordering, suppose two employees p and q raise their hands. Every manager asks their left and right sub-teams: 'Did anyone find p or q?' If a manager receives a raised hand from BOTH sub-teams, they know they are the lowest shared manager. If only one sub-team reports back, the manager simply forwards that report upward.",
      mapping: [
        { concept: "Base case (node in (None, p, q))", realWorld: "Employee raising their hand immediately upon being found" },
        { concept: "left and right both non-null", realWorld: "Manager hears back from both sub-teams — they are the LCA" },
        { concept: "return left or right", realWorld: "Forwarding the single found signal up the chain of command" },
      ],
    },
    simpleSolution: {
      title: "Store Parent Pointers + Ancestor Set",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Traverse the tree to map every node to its parent. Walk upward from p recording all its ancestors in a set, then walk upward from q until hitting the first node in that set.",
      code: `def lowestCommonAncestor(root, p, q):
    parent = {root: None}
    stack = [root]
    while p not in parent or q not in parent:
        node = stack.pop()
        if node.left:
            parent[node.left] = node
            stack.append(node.left)
        if node.right:
            parent[node.right] = node
            stack.append(node.right)

    ancestors = set()
    while p:
        ancestors.add(p)
        p = parent[p]
    while q not in ancestors:
        q = parent[q]
    return q`,
    },
    optimalSolution: {
      title: "Postorder DFS Bubble-Up",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Run a single postorder DFS. If a node is None, p, or q, return it directly. Otherwise query left and right subtrees: if both return non-null, the current node is the LCA; if only one returns non-null, bubble that result upward.",
      code: `def lowestCommonAncestor(root, p, q):
    if not root or root is p or root is q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    if left and right:
        return root
    return left or right`,
    },
    diagramSteps: [
      {
        title: "Step 1: DFS hits target nodes p = 6 and q = 4",
        explanation:
          "Because there is no BST order, DFS explores downward. When it hits 6 or 4, it immediately returns that node upward without searching deeper.",
        graph: {
          label: "Find LCA(6, 4)",
          nodes: [
            { id: "3", label: "3", x: 160, y: 20 },
            { id: "5", label: "5", x: 90, y: 80 },
            { id: "1", label: "1", x: 230, y: 80 },
            { id: "6", label: "6*", x: 50, y: 140, highlight: true },
            { id: "2", label: "2", x: 130, y: 140 },
            { id: "4", label: "4*", x: 160, y: 200, highlight: true },
          ],
          edges: [
            { from: "3", to: "5" },
            { from: "3", to: "1" },
            { from: "5", to: "6" },
            { from: "5", to: "2" },
            { from: "2", to: "4" },
          ],
        },
        state: [
          { label: "dfs(6)", value: "returns 6" },
          { label: "dfs(4)", value: "returns 4" },
        ],
        callout: "Returning on match handles the ancestor-of-itself case automatically.",
      },
      {
        title: "Step 2: Node 2 forwards 4; Node 5 sees both 6 and 4",
        explanation:
          "Node 2 gets (None, 4) -> returns 4. Node 5 gets left = 6 and right = 4 -> both non-null, so Node 5 returns itself (5) as the LCA!",
        graph: {
          label: "Signals meet at 5",
          nodes: [
            { id: "3", label: "3", x: 160, y: 20 },
            { id: "5", label: "5*", x: 90, y: 80, highlight: true },
            { id: "1", label: "1", x: 230, y: 80 },
            { id: "6", label: "6", x: 50, y: 140 },
            { id: "2", label: "2", x: 130, y: 140 },
            { id: "4", label: "4", x: 160, y: 200 },
          ],
          edges: [
            { from: "3", to: "5" },
            { from: "3", to: "1" },
            { from: "5", to: "6", label: "6" },
            { from: "5", to: "2", label: "4" },
            { from: "2", to: "4", label: "4" },
          ],
        },
        state: [
          { label: "At node 5", value: "left=6, right=4 -> return 5" },
          { label: "At node 1", value: "returns None" },
        ],
        callout: "Only the LCA receives non-null results from both children.",
      },
      {
        title: "Step 3: Root (3) bubbles up the winner (5)",
        explanation:
          "Root 3 receives left = 5 and right = None, so it returns left or right -> Node 5.",
        graph: {
          label: "Final Result = 5",
          nodes: [
            { id: "3", label: "3", x: 160, y: 20 },
            { id: "5", label: "5 (LCA)", x: 90, y: 80, highlight: true },
            { id: "1", label: "1", x: 230, y: 80 },
            { id: "6", label: "6", x: 50, y: 140 },
            { id: "2", label: "2", x: 130, y: 140 },
            { id: "4", label: "4", x: 160, y: 200 },
          ],
          edges: [
            { from: "3", to: "5", label: "5" },
            { from: "3", to: "1", label: "None" },
            { from: "5", to: "6" },
            { from: "5", to: "2" },
            { from: "2", to: "4" },
          ],
        },
        state: [
          { label: "At root 3", value: "left=5, right=None" },
          { label: "Return", value: "Node(5)" },
        ],
        callout: "Single pass O(n) time, O(h) recursion stack.",
      },
    ],
  },

  // #239: Sliding Window Maximum
  239: {
    leetcodeId: 239,
    description:
      "You are given an array of integers nums and a sliding window of size k that moves from the very left of the array to the very right by one position at a time. Return an array of the maximum value in each window.",
    examples: [
      {
        input: "nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3",
        output: "[3, 3, 5, 5, 6, 7]",
        explanation: "Windows are [1,3,-1]->3, [3,-1,-3]->3, [-1,-3,5]->5, [-3,5,3]->5, [5,3,6]->6, [3,6,7]->7.",
      },
      {
        input: "nums = [1], k = 1",
        output: "[1]",
        explanation: "Only one window of size 1 exists, with maximum 1.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
      "1 <= k <= nums.length",
    ],
    analogy: {
      title: "The VIP Bouncer Line of Tallest Candidates",
      story:
        "Imagine tracking the tallest person inside a moving k-person spotlight. Whenever a taller newcomer steps into the spotlight, anyone shorter who arrived earlier can NEVER be the tallest again — they will leave the spotlight before the newcomer does! So you kick them out of your shortlist immediately, and you only drop the front person when they age out of the spotlight.",
      mapping: [
        { concept: "Monotonic decreasing deque", realWorld: "Shortlist of candidates sorted tallest-to-shortest from front to back" },
        { concept: "Pop from back while nums[dq[-1]] <= nums[i]", realWorld: "Removing shorter earlier arrivals who can never win" },
        { concept: "Pop from front if dq[0] <= i - k", realWorld: "Dismissing the reigning champion once they exit the spotlight" },
      ],
    },
    simpleSolution: {
      title: "Brute Force Max Per Window",
      language: "python",
      timeComplexity: "O(n * k)",
      spaceComplexity: "O(1)",
      intuition:
        "For every starting index i from 0 to n - k, compute max(nums[i : i + k]).",
      code: `def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    res = []
    for i in range(len(nums) - k + 1):
        res.append(max(nums[i : i + k]))
    return res`,
    },
    optimalSolution: {
      title: "Monotonic Decreasing Deque (Store Indices)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      intuition:
        "Maintain a deque of indices whose values are strictly decreasing. Before appending index i, pop all smaller or equal indices from the back, and pop the front if it fell out of the window [i - k + 1, i]. The front is always the window maximum.",
      code: `from collections import deque

def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    dq = deque()  # stores indices with decreasing nums values
    res = []

    for i, val in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(nums[dq[0]])

    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Build first window [1, 3, -1] (k = 3)",
        explanation:
          "Push 1 (idx 0). Next is 3 (idx 1) > 1, so pop idx 0 and push idx 1. Next is -1 (idx 2) < 3, so push idx 2. Front is idx 1 (val 3).",
        array: {
          label: "nums (k = 3)",
          cells: [1, 3, -1, -3, 5],
          window: [0, 2],
          highlights: [1],
          pointers: [{ index: 2, label: "i" }],
        },
        state: [
          { label: "deque (idx:val)", value: "[1:3, 2:-1]" },
          { label: "res", value: "[3]" },
        ],
        callout: "Index 0 (val 1) was evicted the instant 3 arrived.",
      },
      {
        title: "Step 2: Slide to [3, -1, -3] (i = 3)",
        explanation:
          "Front idx 1 is still inside [1..3]. Value -3 < -1, so append idx 3. Window max is still deque front = 3.",
        array: {
          label: "nums (k = 3)",
          cells: [1, 3, -1, -3, 5],
          window: [1, 3],
          highlights: [1],
          pointers: [{ index: 3, label: "i" }],
        },
        state: [
          { label: "deque (idx:val)", value: "[1:3, 2:-1, 3:-3]" },
          { label: "res", value: "[3, 3]" },
        ],
        callout: "Deque holds backup candidates in decreasing order.",
      },
      {
        title: "Step 3: Slide to [-1, -3, 5] (i = 4)",
        explanation:
          "Front idx 1 <= 4 - 3 = 1 -> expired, popleft! Then 5 beats -3 and -1 -> pop both from back. Push idx 4. Window max = 5.",
        array: {
          label: "nums (k = 3)",
          cells: [1, 3, -1, -3, 5],
          window: [2, 4],
          highlights: [4],
          pointers: [{ index: 4, label: "i" }],
        },
        state: [
          { label: "deque (idx:val)", value: "[4:5]" },
          { label: "res", value: "[3, 3, 5]" },
        ],
        callout: "Every index enters and leaves the deque at most once -> O(n) total.",
      },
    ],
  },

  // #242: Valid Anagram
  242: {
    leetcodeId: 242,
    description:
      "Given two strings s and t, return true if t is an anagram of s (uses the exact same characters with the exact same frequencies), and false otherwise.",
    examples: [
      {
        input: 's = "anagram", t = "nagaram"',
        output: "true",
        explanation: "Both strings have 3 'a', 1 'n', 1 'g', 1 'r', and 1 'm'.",
      },
      {
        input: 's = "rat", t = "car"',
        output: "false",
        explanation: "'t' is in s but not t, and 'c' is in t but not s.",
      },
    ],
    constraints: [
      "1 <= s.length, t.length <= 5 * 10^4",
      "s and t consist of lowercase English letters.",
    ],
    analogy: {
      title: "Checking Two Scrabble Tile Racks",
      story:
        "Suppose two players claim they can spell each other's word using the exact same Scrabble tiles. Instead of sorting both racks alphabetically, take a 26-slot letter tray: drop +1 token for every tile in the first word, and remove -1 token for every tile in the second word. If every slot returns to 0, both racks had identical tiles.",
      mapping: [
        { concept: "Length check len(s) != len(t)", realWorld: "Immediately rejecting racks with different numbers of tiles" },
        { concept: "26-element count array", realWorld: "26-slot letter tray (one slot per letter a-z)" },
        { concept: "+1 for s[i], -1 for t[i]", realWorld: "Adding player 1's tiles and canceling them with player 2's tiles" },
      ],
    },
    simpleSolution: {
      title: "Sort Both Strings and Compare",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Two strings are anagrams if and only if sorting their characters produces identical sequences.",
      code: `def isAnagram(s: str, t: str) -> bool:
    return sorted(s) == sorted(t)`,
    },
    optimalSolution: {
      title: "Fixed-Size Frequency Balance Array",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Use a 26-slot integer array for lowercase letters. Increment for each character in s and decrement for each character in t; return True iff every slot ends at 0.",
      code: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    counts = [0] * 26
    for ch_s, ch_t in zip(s, t):
        counts[ord(ch_s) - 97] += 1
        counts[ord(ch_t) - 97] -= 1
    return all(c == 0 for c in counts)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Verify equal length",
        explanation:
          'Compare s = "cat" and t = "tac". Both have length 3, so initialize a zeroed frequency balance for letters.',
        array: {
          label: "Letter balance [a, c, t]",
          cells: [0, 0, 0],
          pointers: [{ index: 0, label: "start" }],
        },
        state: [
          { label: "len(s), len(t)", value: "3, 3 (match)" },
          { label: "counts", value: "{a:0, c:0, t:0}" },
        ],
        callout: "Mismatched lengths fail immediately in O(1).",
      },
      {
        title: "Step 2: Process pairs (+1 for s, -1 for t)",
        explanation:
          "Pair 0: 'c' (+1), 't' (-1). Pair 1: 'a' (+1), 'a' (-1). Pair 2: 't' (+1), 'c' (-1).",
        array: {
          label: "After pair 0 ('c' vs 't')",
          cells: [0, 1, -1],
          highlights: [1, 2],
        },
        state: [
          { label: "After ('c','t')", value: "{a:0, c:+1, t:-1}" },
          { label: "After ('a','a')", value: "{a:0, c:+1, t:-1}" },
        ],
        callout: "One pass updates both strings simultaneously.",
      },
      {
        title: "Step 3: Check all buckets equal 0",
        explanation:
          "After ('t', 'c'), 't' goes -1 -> 0 and 'c' goes +1 -> 0. Every bucket is 0, confirming an anagram.",
        array: {
          label: "Final balance [a, c, t]",
          cells: [0, 0, 0],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "all(c == 0)", value: "True" },
          { label: "Return", value: "True" },
        ],
        callout: "O(n) time and O(1) space (fixed 26-letter alphabet).",
      },
    ],
  },

  // #252: Meeting Rooms
  252: {
    leetcodeId: 252,
    description:
      "Given an array of meeting time intervals where intervals[i] = [start_i, end_i], determine if a person could attend all meetings without any overlaps.",
    examples: [
      {
        input: "intervals = [[0, 30], [5, 10], [15, 20]]",
        output: "false",
        explanation: "Meeting [5, 10] starts before [0, 30] ends, so a single person cannot attend both.",
      },
      {
        input: "intervals = [[7, 10], [2, 4]]",
        output: "true",
        explanation: "After sorting to [2, 4] and [7, 10], the second starts after the first ends.",
      },
    ],
    constraints: [
      "0 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= start_i < end_i <= 10^6",
    ],
    analogy: {
      title: "Checking a Single-Column Daily Planner",
      story:
        "If someone hands you a shuffled stack of appointment cards, checking every card against every other card is tedious. Instead, lay the cards out in chronological order by start time. Now you only need to glance at each adjacent pair: if the next appointment starts before the previous one finishes, you are double-booked.",
      mapping: [
        { concept: "Sort by start time", realWorld: "Arranging appointment cards chronologically on your desk" },
        { concept: "intervals[i][0] < intervals[i-1][1]", realWorld: "Next meeting begins before the previous meeting wraps up" },
        { concept: "Touching endpoints (end == start)", realWorld: "Back-to-back meetings (e.g. 2-4 and 4-6) are allowed" },
      ],
    },
    simpleSolution: {
      title: "Pairwise Overlap Check",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Compare every pair of meetings (i, j) and return False if their intervals overlap (max(start) < min(end)).",
      code: `def canAttendMeetings(intervals: list[list[int]]) -> bool:
    n = len(intervals)
    for i in range(n):
        for j in range(i + 1, n):
            if max(intervals[i][0], intervals[j][0]) < min(intervals[i][1], intervals[j][1]):
                return False
    return True`,
    },
    optimalSolution: {
      title: "Sort by Start Time + Adjacent Scan",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(1)",
      intuition:
        "Sort intervals by start time. If any overlap exists at all, it must occur between two consecutive intervals in sorted order.",
      code: `def canAttendMeetings(intervals: list[list[int]]) -> bool:
    intervals.sort(key=lambda x: x[0])
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[i - 1][1]:
            return False
    return True`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort intervals by start time",
        explanation:
          "Input [[7,10], [2,4], [4,8]] is sorted chronologically into [[2,4], [4,8], [7,10]].",
        array: {
          label: "Sorted intervals",
          cells: ["[2,4]", "[4,8]", "[7,10]"],
          pointers: [{ index: 0, label: "prev" }],
        },
        state: [
          { label: "Sorted order", value: "[2,4], [4,8], [7,10]" },
        ],
        callout: "Sorting guarantees any conflict appears between neighbors.",
      },
      {
        title: "Step 2: Compare [2,4] and [4,8]",
        explanation:
          "Next start (4) >= prev end (4). Back-to-back meetings do not overlap, so continue.",
        array: {
          label: "Check pair (0, 1)",
          cells: ["[2,4]", "[4,8]", "[7,10]"],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "end=4" },
            { index: 1, label: "start=4" },
          ],
        },
        state: [
          { label: "4 < 4?", value: "False (valid)" },
        ],
        callout: "Strict inequality (<) allows touching boundaries.",
      },
      {
        title: "Step 3: Conflict detected between [4,8] and [7,10]",
        explanation:
          "Next start (7) < prev end (8). Overlap found — return False immediately.",
        array: {
          label: "Check pair (1, 2)",
          cells: ["[2,4]", "[4,8]", "[7,10]"],
          highlights: [1, 2],
          pointers: [
            { index: 1, label: "end=8" },
            { index: 2, label: "start=7!" },
          ],
        },
        state: [
          { label: "7 < 8?", value: "True (conflict!)" },
          { label: "Return", value: "False" },
        ],
        callout: "O(n log n) due to sorting; scan itself is O(n).",
      },
    ],
  },

  // #253: Meeting Rooms II
  253: {
    leetcodeId: 253,
    description:
      "Given an array of meeting time intervals intervals[i] = [start_i, end_i], return the minimum number of conference rooms required so all meetings can take place.",
    examples: [
      {
        input: "intervals = [[0, 30], [5, 10], [15, 20]]",
        output: "2",
        explanation: "Room 1 hosts [0, 30]; Room 2 hosts [5, 10] and then reuses the same room for [15, 20].",
      },
      {
        input: "intervals = [[7, 10], [2, 4]]",
        output: "1",
        explanation: "Meetings do not overlap, so 1 room suffices.",
      },
    ],
    constraints: [
      "1 <= intervals.length <= 10^4",
      "0 <= start_i < end_i <= 10^6",
    ],
    analogy: {
      title: "Office Receptionist Tracking Room Keys",
      story:
        "As meetings arrive in chronological order, the receptionist keeps a board showing the earliest time any currently occupied room will become free. When a new group walks in, if the earliest-finishing room is already free, hand them that key and update its new finish time; otherwise, open a brand-new room.",
      mapping: [
        { concept: "Sort meetings by start time", realWorld: "Groups arriving at the reception desk in order" },
        { concept: "Min-heap of end times", realWorld: "Board always highlighting the soonest-to-vacate room" },
        { concept: "Heap size at the end", realWorld: "Total number of room keys ever put into circulation" },
      ],
    },
    simpleSolution: {
      title: "Sweep-Line Events (+1 Start, -1 End)",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Split each interval into a +1 event at start and a -1 event at end. Sort events chronologically (processing ends before starts on ties) and track the peak concurrent count.",
      code: `def minMeetingRooms(intervals: list[list[int]]) -> int:
    events = []
    for s, e in intervals:
        events.append((s, 1))
        events.append((e, -1))
    events.sort()  # (-1) comes before (+1) on equal timestamps

    active = best = 0
    for _, delta in events:
        active += delta
        best = max(best, active)
    return best`,
    },
    optimalSolution: {
      title: "Sort by Start + Min-Heap of End Times",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort meetings by start time and maintain a min-heap of active room end times. Whenever the earliest-ending room finishes at or before the current meeting starts, pop it to reuse that room, then push the current meeting's end time.",
      code: `import heapq

def minMeetingRooms(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda x: x[0])
    min_heap = []  # end times of rooms in use

    for start, end in intervals:
        if min_heap and min_heap[0] <= start:
            heapq.heappop(min_heap)  # reuse earliest-freed room
        heapq.heappush(min_heap, end)

    return len(min_heap)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Schedule [0, 30]",
        explanation:
          "Heap is empty, so allocate Room 1 ending at 30.",
        array: {
          label: "Sorted meetings",
          cells: ["[0,30]", "[5,10]", "[15,20]"],
          highlights: [0],
          pointers: [{ index: 0, label: "curr" }],
        },
        state: [
          { label: "min_heap", value: "[30]" },
          { label: "rooms", value: "1" },
        ],
        callout: "First meeting always opens 1 room.",
      },
      {
        title: "Step 2: Schedule [5, 10] — conflict!",
        explanation:
          "Earliest free room is at 30 > 5, so we cannot reuse it. Open Room 2 ending at 10. Heap top becomes 10.",
        array: {
          label: "Sorted meetings",
          cells: ["[0,30]", "[5,10]", "[15,20]"],
          highlights: [1],
          pointers: [{ index: 1, label: "curr" }],
        },
        state: [
          { label: "min_heap", value: "[10, 30]" },
          { label: "rooms", value: "2" },
        ],
        callout: "Heap top (10) tracks whichever room frees up first.",
      },
      {
        title: "Step 3: Schedule [15, 20] — reuse Room 2!",
        explanation:
          "Heap top 10 <= 15! Pop 10 and push 20. Total rooms stays 2.",
        array: {
          label: "Sorted meetings",
          cells: ["[0,30]", "[5,10]", "[15,20]"],
          highlights: [2],
          pointers: [{ index: 2, label: "curr" }],
        },
        state: [
          { label: "min_heap", value: "[20, 30]" },
          { label: "Return", value: "2" },
        ],
        callout: "Pop-then-push preserves the peak room count in len(min_heap).",
      },
    ],
  },

  // #268: Missing Number
  268: {
    leetcodeId: 268,
    description:
      "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.",
    examples: [
      {
        input: "nums = [3, 0, 1]",
        output: "2",
        explanation: "n = 3, so numbers should be in [0..3]. 2 is missing.",
      },
      {
        input: "nums = [0, 1]",
        output: "2",
        explanation: "n = 2, so numbers should be in [0..2]. 2 is missing.",
      },
    ],
    constraints: [
      "n == nums.length",
      "1 <= n <= 10^4",
      "0 <= nums[i] <= n and all numbers in nums are unique.",
    ],
    analogy: {
      title: "Pairing Up Matched Socks With XOR Cancellation",
      story:
        "Imagine you have a complete set of numbered socks 0 through n, and a second pile that is missing one sock. If you throw both piles together and cancel out every matching pair (since x XOR x = 0), every present number vanishes, leaving only the single unpaired missing number.",
      mapping: [
        { concept: "Indices 0..n", realWorld: "Complete reference set of socks 0 through n" },
        { concept: "Array values nums[i]", realWorld: "The second pile missing one sock" },
        { concept: "XOR accumulation", realWorld: "Canceling out every identical pair until only the missing one remains" },
      ],
    },
    simpleSolution: {
      title: "Hash Set Membership Scan",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Insert all numbers into a set, then iterate from 0 to n and return the first number not in the set.",
      code: `def missingNumber(nums: list[int]) -> int:
    seen = set(nums)
    for x in range(len(nums) + 1):
        if x not in seen:
            return x
    return -1`,
    },
    optimalSolution: {
      title: "Bitwise XOR Cancellation",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "XOR every index 0..n with every value in nums. Because XOR is commutative, associative, and a ^ a = 0, all present numbers cancel out and leave the missing number without risking integer overflow.",
      code: `def missingNumber(nums: list[int]) -> int:
    res = len(nums)
    for i, val in enumerate(nums):
        res ^= i ^ val
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize res = n (3)",
        explanation:
          "For nums = [3, 0, 1], n = 3. Start res = 3 so index n is included before looping over indices 0..2.",
        array: {
          label: "nums (n = 3)",
          cells: [3, 0, 1],
          pointers: [{ index: 0, label: "i=0" }],
        },
        state: [
          { label: "res", value: "3 (binary 11)" },
        ],
        callout: "Starting with n accounts for the top of range [0..n].",
      },
      {
        title: "Step 2: XOR index i and nums[i] at each step",
        explanation:
          "i=0: res = 3 ^ 0 ^ 3 = 0 (3 cancels!). i=1: res = 0 ^ 1 ^ 0 = 1 (0 cancels!).",
        array: {
          label: "Canceling pairs",
          cells: [3, 0, 1],
          highlights: [0, 1],
          pointers: [{ index: 1, label: "i=1" }],
        },
        state: [
          { label: "After i=0", value: "3 ^ 0 ^ 3 = 0" },
          { label: "After i=1", value: "0 ^ 1 ^ 0 = 1" },
        ],
        callout: "Order doesn't matter because XOR is commutative.",
      },
      {
        title: "Step 3: Final step reveals missing number 2",
        explanation:
          "i=2: res = 1 ^ 2 ^ 1 = 2 (1 cancels!). Only 2 had no partner in nums.",
        array: {
          label: "Final pass",
          cells: [3, 0, 1],
          highlights: [2],
          pointers: [{ index: 2, label: "i=2" }],
        },
        state: [
          { label: "After i=2", value: "1 ^ 2 ^ 1 = 2" },
          { label: "Return", value: "2" },
        ],
        callout: "O(n) time, O(1) space, and zero risk of arithmetic overflow.",
      },
    ],
  },

  // #279: Perfect Squares
  279: {
    leetcodeId: 279,
    description:
      "Given an integer n, return the least number of perfect square numbers (1, 4, 9, 16, ...) that sum to n.",
    examples: [
      {
        input: "n = 12",
        output: "3",
        explanation: "12 = 4 + 4 + 4 (3 squares). Notice greedy 9 + 1 + 1 + 1 uses 4 squares, which is worse.",
      },
      {
        input: "n = 13",
        output: "2",
        explanation: "13 = 4 + 9 (2 squares).",
      },
    ],
    constraints: [
      "1 <= n <= 10^4",
    ],
    analogy: {
      title: "Making Exact Change With Square-Sized Stamps",
      story:
        "Suppose postage stamps only come in square denominations: 1c, 4c, 9c, 16c, and so on. Picking the biggest stamp greedily fails for 12c (9+1+1+1 = 4 stamps, whereas 4+4+4 = 3 stamps). Instead, build a reference chart from 0c up to nc: for each amount, test peeling off every square stamp that fits and pick whichever leaves the smallest pre-computed remainder.",
      mapping: [
        { concept: "dp[x]", realWorld: "Fewest square stamps needed to total x cents" },
        { concept: "s = k * k <= x", realWorld: "Every available square stamp denomination up to x" },
        { concept: "1 + dp[x - s]", realWorld: "Using one stamp of value s plus the best solution for the remainder" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Memoized Recursion",
      language: "python",
      timeComplexity: "O(n * sqrt(n))",
      spaceComplexity: "O(n)",
      intuition:
        "Recursively try subtracting every square k*k <= rem and cache the minimum count for each remainder.",
      code: `from functools import lru_cache

def numSquares(n: int) -> int:
    @lru_cache(None)
    def dfs(rem: int) -> int:
        if rem == 0:
            return 0
        best = rem
        k = 1
        while k * k <= rem:
            best = min(best, 1 + dfs(rem - k * k))
            k += 1
        return best

    return dfs(n)`,
    },
    optimalSolution: {
      title: "Bottom-Up 1D DP Table",
      language: "python",
      timeComplexity: "O(n * sqrt(n))",
      spaceComplexity: "O(n)",
      intuition:
        "Compute dp[x] iteratively for x = 1..n by taking min(dp[x], 1 + dp[x - sq]) over all squares sq <= x. Avoids recursion overhead and cleanly builds every subproblem once.",
      code: `def numSquares(n: int) -> int:
    dp = [float("inf")] * (n + 1)
    dp[0] = 0
    squares = [k * k for k in range(1, int(n ** 0.5) + 1)]

    for x in range(1, n + 1):
        for sq in squares:
            if sq > x:
                break
            if dp[x - sq] + 1 < dp[x]:
                dp[x] = dp[x - sq] + 1

    return dp[n]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Base case and small values (0..4)",
        explanation:
          "dp[0] = 0. Values 1, 2, 3 can only use 1s (dp = 1, 2, 3). At x = 4, square 4 gives 1 + dp[0] = 1.",
        array: {
          label: "dp[0..6] for n = 6",
          cells: [0, 1, 2, 3, 1, "inf", "inf"],
          highlights: [0, 4],
          pointers: [{ index: 4, label: "x=4" }],
        },
        state: [
          { label: "squares", value: "[1, 4]" },
          { label: "dp[4]", value: "min(1+dp[3], 1+dp[0]) = 1" },
        ],
        callout: "Every perfect square immediately gets dp[sq] = 1.",
      },
      {
        title: "Step 2: Compute dp[5] and dp[6]",
        explanation:
          "dp[5] = min(1+dp[4], 1+dp[1]) = 2 (4+1). dp[6] = min(1+dp[5], 1+dp[2]) = 3 (4+1+1).",
        array: {
          label: "dp[0..6]",
          cells: [0, 1, 2, 3, 1, 2, 3],
          highlights: [5, 6],
          pointers: [{ index: 6, label: "x=6" }],
        },
        state: [
          { label: "dp[5]", value: "2 (4 + 1)" },
          { label: "dp[6]", value: "3 (4 + 1 + 1)" },
        ],
        callout: "Each cell checks at most sqrt(x) earlier cells.",
      },
      {
        title: "Step 3: Why DP beats greedy at n = 12",
        explanation:
          "At x = 12, trying sq = 9 gives 1 + dp[3] = 4, whereas trying sq = 4 gives 1 + dp[8] = 1 + 2 = 3 -> optimal!",
        array: {
          label: "Key lookups for dp[12]",
          cells: ["dp[3]=3", "dp[8]=2", "dp[11]=3", "dp[12]=3"],
          highlights: [1, 3],
          pointers: [{ index: 3, label: "ans" }],
        },
        state: [
          { label: "via sq=9", value: "1 + dp[3] = 4" },
          { label: "via sq=4", value: "1 + dp[8] = 3 (winner)" },
          { label: "Return", value: "3" },
        ],
        callout: "Testing all squares avoids the greedy trap at 12.",
      },
    ],
  },

  // #286: Walls and Gates
  286: {
    leetcodeId: 286,
    description:
      "You are given an m x n grid rooms initialized with -1 (wall), 0 (gate), or INF = 2^31 - 1 (empty room). Fill each empty room with the distance to its nearest gate. If it is impossible to reach a gate, leave it as INF.",
    examples: [
      {
        input: "rooms = [[INF,-1,0,INF],[INF,INF,INF,-1],[INF,-1,INF,-1],[0,-1,INF,INF]]",
        output: "[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]",
        explanation: "Distances expand outward from both gates (0,2) and (3,0) around walls (-1).",
      },
      {
        input: "rooms = [[-1]]",
        output: "[[-1]]",
        explanation: "There are no empty rooms to update.",
      },
    ],
    constraints: [
      "m == rooms.length, n == rooms[i].length",
      "1 <= m, n <= 250",
      "rooms[i][j] is -1, 0, or 2^31 - 1.",
    ],
    analogy: {
      title: "Emergency Exit Signs Radiating From All Doors at Once",
      story:
        "Instead of standing in every single office room and walking through the whole building to find the nearest exit, start at ALL exit doors simultaneously and walk outward one hallway step at a time. The first wave to step into an unmarked room is guaranteed to have arrived via the shortest possible path from the closest exit.",
      mapping: [
        { concept: "Queue seeded with all 0s", realWorld: "Teams starting simultaneously from every exit door at distance 0" },
        { concept: "Check rooms[nr][nc] == INF", realWorld: "Only stepping into rooms that haven't been labeled yet" },
        { concept: "rooms[nr][nc] = rooms[r][c] + 1", realWorld: "Stamping the room with its exact shortest distance to an exit" },
      ],
    },
    simpleSolution: {
      title: "Separate BFS From Each Empty Room",
      language: "python",
      timeComplexity: "O((m * n)^2)",
      spaceComplexity: "O(m * n)",
      intuition:
        "For every empty room (INF), run an independent BFS until it hits the first gate (0). Simple to understand but repeats work heavily.",
      code: `from collections import deque

def wallsAndGates(rooms: list[list[int]]) -> None:
    INF = 2147483647
    rows, cols = len(rooms), len(rooms[0])

    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] != INF:
                continue
            q = deque([(r, c, 0)])
            seen = {(r, c)}
            while q:
                cr, cc, d = q.popleft()
                if rooms[cr][cc] == 0:
                    rooms[r][c] = d
                    break
                for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] != -1 and (nr, nc) not in seen:
                        seen.add((nr, nc))
                        q.append((nr, nc, d + 1))`,
    },
    optimalSolution: {
      title: "Multi-Source BFS From All Gates",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Push all gates (value 0) into a deque at once. Expand level by level; the first time an INF room is reached, set its value to current distance + 1 and enqueue it. Every cell is visited at most once.",
      code: `from collections import deque

def wallsAndGates(rooms: list[list[int]]) -> None:
    INF = 2147483647
    rows, cols = len(rooms), len(rooms[0])
    q = deque()

    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] == 0:
                q.append((r, c))

    while q:
        r, c = q.popleft()
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] == INF:
                rooms[nr][nc] = rooms[r][c] + 1
                q.append((nr, nc))`,
    },
    diagramSteps: [
      {
        title: "Step 1: Seed queue with all gates (0)",
        explanation:
          "Scan the grid and enqueue both gates at (0, 2) and (2, 0). Walls are '#', empty rooms are 'I'.",
        grid: {
          label: "Initial grid (d = 0)",
          rows: [
            ["I", "#", 0],
            ["I", "I", "I"],
            [0, "#", "I"],
          ],
          highlights: [[0, 2], [2, 0]],
          legend: [
            { symbol: "0", meaning: "Gate" },
            { symbol: "#", meaning: "Wall (-1)" },
            { symbol: "I", meaning: "INF (empty)" },
          ],
        },
        state: [
          { label: "Queue", value: "[(0,2), (2,0)]" },
        ],
        callout: "Starting from gates flips many-to-few into a single BFS.",
      },
      {
        title: "Step 2: Distance 1 wave from both gates",
        explanation:
          "Gate (0,2) labels (1,2) = 1. Gate (2,0) labels (1,0) = 1. Walls block sideways movement.",
        grid: {
          label: "After d = 1",
          rows: [
            ["I", "#", 0],
            [1, "I", 1],
            [0, "#", "I"],
          ],
          highlights: [[1, 0], [1, 2]],
        },
        state: [
          { label: "Queue", value: "[(1,2), (1,0)]" },
        ],
        callout: "Both waves advance in lockstep.",
      },
      {
        title: "Step 3: Distance 2 fills remaining reachable rooms",
        explanation:
          "(1,2) labels (1,1) = 2 and (2,2) = 2. (1,0) labels (0,0) = 2 and skips (1,1) since it is no longer INF.",
        grid: {
          label: "Final distances",
          rows: [
            [2, "#", 0],
            [1, 2, 1],
            [0, "#", 2],
          ],
          highlights: [[0, 0], [1, 1], [2, 2]],
        },
        state: [
          { label: "Queue", value: "[] (done)" },
        ],
        callout: "Each cell is modified once -> O(m * n) time.",
      },
    ],
  },

  // #295: Find Median from Data Stream
  295: {
    leetcodeId: 295,
    description:
      "Design a data structure MedianFinder that supports adding integers from a data stream via addNum(num) and returning the median of all elements added so far via findMedian().",
    examples: [
      {
        input: "addNum(1), addNum(2), findMedian(), addNum(3), findMedian()",
        output: "1.5, 2.0",
        explanation: "After [1, 2], median is (1 + 2) / 2 = 1.5. After [1, 2, 3], median is 2.0.",
      },
      {
        input: "addNum(5), findMedian(), addNum(1), findMedian()",
        output: "5.0, 3.0",
        explanation: "Single element 5 has median 5.0; sorted [1, 5] has median (1 + 5) / 2 = 3.0.",
      },
    ],
    constraints: [
      "-10^5 <= num <= 10^5",
      "At least one element exists before calling findMedian.",
      "At most 5 * 10^4 calls will be made to addNum and findMedian.",
    ],
    analogy: {
      title: "Two Balanced Buckets Facing Each Other at the Middle",
      story:
        "You don't need the entire stream fully sorted just to read the middle value — you only need the smaller half and the larger half separated cleanly. Keep the smaller half in a bucket that hands you its LARGEST number instantly (max-heap) and the larger half in a bucket that hands you its SMALLEST number instantly (min-heap). Keep their sizes within 1 of each other, and the median is always sitting right on top.",
      mapping: [
        { concept: "low (max-heap via negated ints)", realWorld: "Smaller-half bucket exposing its biggest element on top" },
        { concept: "high (min-heap)", realWorld: "Larger-half bucket exposing its smallest element on top" },
        { concept: "Rebalance len(low) vs len(high)", realWorld: "Keeping both halves equal (or low having 1 extra) so the split stays centered" },
      ],
    },
    simpleSolution: {
      title: "Store in List & Re-Sort on Query",
      language: "python",
      timeComplexity: "addNum: O(1), findMedian: O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Append every incoming number to a list. Whenever findMedian is called, sort the list and read the middle element(s).",
      code: `class MedianFinder:
    def __init__(self):
        self.nums = []

    def addNum(self, num: int) -> None:
        self.nums.append(num)

    def findMedian(self) -> float:
        self.nums.sort()
        n = len(self.nums)
        mid = n // 2
        if n % 2 == 1:
            return float(self.nums[mid])
        return (self.nums[mid - 1] + self.nums[mid]) / 2.0`,
    },
    optimalSolution: {
      title: "Two Heaps (Max-Heap for Lower Half, Min-Heap for Upper Half)",
      language: "python",
      timeComplexity: "addNum: O(log n), findMedian: O(1)",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain two heaps: low (max-heap storing negated values) holds the smaller half and high (min-heap) holds the larger half, with len(low) == len(high) or len(low) == len(high) + 1. Push to low, move low's max to high to preserve ordering, then rebalance if high becomes larger than low.",
      code: `import heapq

class MedianFinder:
    def __init__(self):
        self.low = []   # max-heap (negated values)
        self.high = []  # min-heap

    def addNum(self, num: int) -> None:
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def findMedian(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2.0`,
    },
    diagramSteps: [
      {
        title: "Step 1: addNum(5) -> push low, move to high, rebalance to low",
        explanation:
          "5 enters low, moves to high, and since len(high) > len(low), moves back to low. Median = top of low = 5.0.",
        array: {
          label: "Split view [low | high]",
          cells: [5, "|"],
          highlights: [0],
          pointers: [{ index: 0, label: "low max" }],
        },
        state: [
          { label: "low (max)", value: "[5]" },
          { label: "high (min)", value: "[]" },
          { label: "median", value: "5.0" },
        ],
        callout: "Invariant: len(low) is always len(high) or len(high) + 1.",
      },
      {
        title: "Step 2: addNum(2) -> ordering preserved automatically",
        explanation:
          "2 enters low -> low has [5, 2] -> max (5) pops to high -> low=[2], high=[5]. Equal sizes -> median = (2 + 5) / 2 = 3.5.",
        array: {
          label: "Split view [low | high]",
          cells: [2, "|", 5],
          highlights: [0, 2],
          pointers: [
            { index: 0, label: "low max" },
            { index: 2, label: "high min" },
          ],
        },
        state: [
          { label: "low (max)", value: "[2]" },
          { label: "high (min)", value: "[5]" },
          { label: "median", value: "3.5" },
        ],
        callout: "Passing through low -> high guarantees every value in low <= every value in high.",
      },
      {
        title: "Step 3: addNum(10) -> rebalance gives odd median",
        explanation:
          "10 enters low -> max (10) pops to high -> high=[5, 10] is larger -> min (5) pops back to low -> low=[5, 2], high=[10]. Median = 5.0.",
        array: {
          label: "Split view [low | high]",
          cells: [2, 5, "|", 10],
          highlights: [1],
          pointers: [
            { index: 1, label: "low max = 5" },
            { index: 3, label: "high min = 10" },
          ],
        },
        state: [
          { label: "low (max)", value: "[5, 2]" },
          { label: "high (min)", value: "[10]" },
          { label: "median", value: "5.0" },
        ],
        callout: "O(log n) updates and O(1) median queries.",
      },
    ],
  },

  // #297: Serialize and Deserialize Binary Tree
  297: {
    leetcodeId: 297,
    description:
      "Design an algorithm to serialize a binary tree into a string and deserialize that string back into the exact original binary tree structure.",
    examples: [
      {
        input: "root = [1, 2, 3, null, null, 4, 5]",
        output: "[1, 2, 3, null, null, 4, 5]",
        explanation: "Serializing to '1,2,#,#,3,4,#,#,5,#,#' and deserializing reconstructs the identical tree.",
      },
      {
        input: "root = []",
        output: "[]",
        explanation: "An empty tree serializes to '#' and deserializes back to None.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 10^4].",
      "-1000 <= Node.val <= 1000",
    ],
    analogy: {
      title: "Recording a Family Tree With 'No Child' Placeholders",
      story:
        "If you read a binary tree out loud in preorder (root, left, right) without mentioning missing children, a listener can't tell whether the next number is a left child or a right child. Simply saying 'null' whenever a branch ends removes all ambiguity — the listener can rebuild the exact tree in one linear pass.",
      mapping: [
        { concept: "Preorder DFS (root, left, right)", realWorld: "Reading each node before its left and right subtrees" },
        { concept: "Sentinel token '#'", realWorld: "Explicitly saying 'empty' whenever a child is missing" },
        { concept: "Iterator over split tokens", realWorld: "Consuming each spoken word in exact order to rebuild the tree" },
      ],
    },
    simpleSolution: {
      title: "Level-Order BFS With Null Sentinels",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Use a queue to emit node values (or '#') level by level. During deserialization, pop parent nodes from a queue and attach their next two tokens as left and right children.",
      code: `from collections import deque

class Codec:
    def serialize(self, root) -> str:
        if not root:
            return ""
        out, q = [], deque([root])
        while q:
            node = q.popleft()
            if node:
                out.append(str(node.val))
                q.append(node.left)
                q.append(node.right)
            else:
                out.append("#")
        return ",".join(out)

    def deserialize(self, data: str):
        if not data:
            return None
        vals = data.split(",")
        root = TreeNode(int(vals[0]))
        q = deque([root])
        i = 1
        while q:
            node = q.popleft()
            if vals[i] != "#":
                node.left = TreeNode(int(vals[i]))
                q.append(node.left)
            i += 1
            if vals[i] != "#":
                node.right = TreeNode(int(vals[i]))
                q.append(node.right)
            i += 1
        return root`,
    },
    optimalSolution: {
      title: "Preorder DFS + Token Iterator",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Serialize via preorder DFS emitting '#' for None. Deserialize by wrapping data.split(',') in an iterator: each recursive call pulls one token, returns None on '#', or creates a node and recursively builds its left then right subtree.",
      code: `class Codec:
    def serialize(self, root) -> str:
        vals = []
        def dfs(node):
            if not node:
                vals.append("#")
                return
            vals.append(str(node.val))
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return ",".join(vals)

    def deserialize(self, data: str):
        tokens = iter(data.split(","))
        def build():
            val = next(tokens)
            if val == "#":
                return None
            node = TreeNode(int(val))
            node.left = build()
            node.right = build()
            return node
        return build()`,
    },
    diagramSteps: [
      {
        title: "Step 1: Preorder serialize tree [1, 2, 3]",
        explanation:
          "Visit 1 -> visit 2 -> left '#' -> right '#' -> back to 1 -> visit 3 -> left '#' -> right '#'.",
        graph: {
          label: "Original Tree",
          nodes: [
            { id: "1", label: "1", x: 150, y: 25, highlight: true },
            { id: "2", label: "2", x: 90, y: 95 },
            { id: "3", label: "3", x: 210, y: 95 },
          ],
          edges: [
            { from: "1", to: "2" },
            { from: "1", to: "3" },
          ],
        },
        state: [
          { label: "Serialized", value: '"1,2,#,#,3,#,#"' },
        ],
        callout: "Every leaf produces two '#' markers, uniquely encoding structure.",
      },
      {
        title: "Step 2: Deserialize root 1 and left subtree 2",
        explanation:
          "Pull '1' -> create Node(1). Recurse left: pull '2' -> Node(2), then '#' (left=None), '#' (right=None). Left subtree finishes.",
        array: {
          label: "Token stream",
          cells: ["1", "2", "#", "#", "3", "#", "#"],
          window: [0, 3],
          highlights: [1],
          pointers: [{ index: 3, label: "iter" }],
        },
        state: [
          { label: "Built", value: "Node(1).left = Node(2)" },
        ],
        callout: "The two '#' tokens tell recursion to stop and return to Node(1).",
      },
      {
        title: "Step 3: Deserialize right subtree 3 and finish",
        explanation:
          "Recurse right from Node(1): pull '3' -> Node(3), then '#' and '#'. Stream is exhausted and the exact tree is restored.",
        array: {
          label: "Token stream",
          cells: ["1", "2", "#", "#", "3", "#", "#"],
          window: [4, 6],
          highlights: [4],
          pointers: [{ index: 6, label: "done" }],
        },
        state: [
          { label: "Built", value: "Node(1).right = Node(3)" },
          { label: "Complexity", value: "O(n) time & space" },
        ],
        callout: "Each node and null sentinel is visited exactly once.",
      },
    ],
  },

  // #300: Longest Increasing Subsequence
  300: {
    leetcodeId: 300,
    description:
      "Given an integer array nums, return the length of the longest strictly increasing subsequence (elements do not need to be contiguous, only in order).",
    examples: [
      {
        input: "nums = [10, 9, 2, 5, 3, 7, 101, 18]",
        output: "4",
        explanation: "One longest increasing subsequence is [2, 3, 7, 101], which has length 4.",
      },
      {
        input: "nums = [0, 1, 0, 3, 2, 3]",
        output: "4",
        explanation: "The longest strictly increasing subsequence is [0, 1, 2, 3], length 4.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 2500",
      "-10^4 <= nums[i] <= 10^4",
      "Follow-up: Can you solve it in O(n log n) time?",
    ],
    analogy: {
      title: "Patience Sorting Card Piles",
      story:
        "Deal cards left-to-right onto piles where each pile must be placed on top of a card that is larger or equal (or start a new pile on the right if no existing pile top is large enough). Always pick the leftmost valid pile. The tops of the piles stay sorted, and the total number of piles at the end equals the exact length of the longest increasing subsequence!",
      mapping: [
        { concept: "tails[k]", realWorld: "Smallest possible ending card (top) of an increasing subsequence of length k + 1" },
        { concept: "bisect_left(tails, x)", realWorld: "Binary searching for the leftmost pile whose top is >= x" },
        { concept: "len(tails)", realWorld: "Total number of piles = length of the LIS" },
      ],
    },
    simpleSolution: {
      title: "Classic 1D DP (Check All Previous Elements)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(n)",
      intuition:
        "Let dp[i] be the length of the LIS ending at index i. For each i, scan all j < i where nums[j] < nums[i] and update dp[i] = max(dp[i], dp[j] + 1).",
      code: `def lengthOfLIS(nums: list[int]) -> int:
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
    },
    optimalSolution: {
      title: "Patience Sorting (Tails Array + Binary Search)",
      language: "python",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
      intuition:
        "Maintain an array tails where tails[k] is the smallest tail value of any increasing subsequence of length k + 1. For each number x, binary search for the first index in tails >= x: replace it to keep tails as small as possible, or append x if it beats every tail.",
      code: `from bisect import bisect_left

def lengthOfLIS(nums: list[int]) -> int:
    tails = []
    for x in nums:
        idx = bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return len(tails)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Process 10, 9, 2",
        explanation:
          "10 starts tails=[10]. 9 replaces 10 -> [9]. 2 replaces 9 -> [2]. Keeping the smallest tail leaves maximum room for future numbers.",
        array: {
          label: "tails array",
          cells: [2],
          highlights: [0],
          pointers: [{ index: 0, label: "len 1" }],
        },
        state: [
          { label: "Processed", value: "10, 9, 2" },
          { label: "tails", value: "[2]" },
        ],
        callout: "Replacing a tail never shrinks LIS length; it only improves future potential.",
      },
      {
        title: "Step 2: Process 5, then 3",
        explanation:
          "5 > 2 -> append to get [2, 5]. Next is 3: bisect_left([2, 5], 3) = 1 -> replace 5 with 3 to get [2, 3].",
        array: {
          label: "tails array",
          cells: [2, 3],
          highlights: [1],
          pointers: [{ index: 1, label: "replaced 5->3" }],
        },
        state: [
          { label: "Processed", value: "5, 3" },
          { label: "tails", value: "[2, 3]" },
        ],
        callout: "tails stays strictly sorted, enabling O(log n) binary search.",
      },
      {
        title: "Step 3: Process 7, 101, 18 -> final length 4",
        explanation:
          "7 appends -> [2, 3, 7]. 101 appends -> [2, 3, 7, 101]. 18 replaces 101 -> [2, 3, 7, 18]. Final LIS length = len(tails) = 4.",
        array: {
          label: "Final tails array",
          cells: [2, 3, 7, 18],
          highlights: [0, 1, 2, 3],
          pointers: [{ index: 3, label: "len = 4" }],
        },
        state: [
          { label: "tails", value: "[2, 3, 7, 18]" },
          { label: "Return", value: "4" },
        ],
        callout: "Note: tails gives the exact length (not always the subsequence itself) in O(n log n).",
      },
    ],
  },

  // #303: Range Sum Query - Immutable
  303: {
    leetcodeId: 303,
    description:
      "Given an integer array nums, handle multiple queries of the form sumRange(left, right), returning the sum of elements between indices left and right inclusive.",
    examples: [
      {
        input: "nums = [-2, 0, 3, -5, 2, -1], sumRange(0, 2)",
        output: "1",
        explanation: "(-2) + 0 + 3 = 1.",
      },
      {
        input: "nums = [-2, 0, 3, -5, 2, -1], sumRange(2, 5)",
        output: "-1",
        explanation: "3 + (-5) + 2 + (-1) = -1.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^5 <= nums[i] <= 10^5",
      "At most 10^4 calls will be made to sumRange.",
    ],
    analogy: {
      title: "Highway Mile-Marker Subtraction",
      story:
        "To find the distance between Exit 2 and Exit 5 on a highway, you don't measure every stretch between them from scratch — you simply subtract the mile marker at Exit 2 from the mile marker at Exit 5. Precomputing a running prefix sum puts a cumulative 'mile marker' at every index.",
      mapping: [
        { concept: "prefix[i + 1]", realWorld: "Total distance (cumulative sum) from the start up to index i" },
        { concept: "prefix[0] = 0", realWorld: "Mile marker 0 before the first element (avoids left == 0 edge case)" },
        { concept: "prefix[right + 1] - prefix[left]", realWorld: "Subtracting two mile markers to get the exact segment sum in O(1)" },
      ],
    },
    simpleSolution: {
      title: "Loop Over Range on Every Query",
      language: "python",
      timeComplexity: "init: O(1), sumRange: O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Store a reference to nums and sum the slice nums[left : right + 1] each time sumRange is called.",
      code: `class NumArray:
    def __init__(self, nums: list[int]):
        self.nums = nums

    def sumRange(self, left: int, right: int) -> int:
        return sum(self.nums[left : right + 1])`,
    },
    optimalSolution: {
      title: "Precomputed Prefix Sum Array",
      language: "python",
      timeComplexity: "init: O(n), sumRange: O(1)",
      spaceComplexity: "O(n)",
      intuition:
        "Build a prefix array of length n + 1 where prefix[i] is the sum of nums[0..i-1]. Then any range sum [left..right] is simply prefix[right + 1] - prefix[left] in O(1).",
      code: `class NumArray:
    def __init__(self, nums: list[int]):
        self.prefix = [0]
        for x in nums:
            self.prefix.append(self.prefix[-1] + x)

    def sumRange(self, left: int, right: int) -> int:
        return self.prefix[right + 1] - self.prefix[left]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Precompute prefix array with leading 0",
        explanation:
          "For nums = [-2, 0, 3, -5, 2], accumulate running totals into prefix = [0, -2, -2, 1, -4, -2].",
        array: {
          label: "prefix (len = n + 1)",
          cells: [0, -2, -2, 1, -4, -2],
          highlights: [0],
          pointers: [{ index: 0, label: "dummy 0" }],
        },
        state: [
          { label: "nums", value: "[-2, 0, 3, -5, 2]" },
          { label: "prefix[i]", value: "sum(nums[0..i-1])" },
        ],
        callout: "One-time O(n) setup pays for thousands of O(1) queries.",
      },
      {
        title: "Step 2: Query sumRange(2, 4)",
        explanation:
          "We want nums[2] + nums[3] + nums[4] = 3 + (-5) + 2 = 0. Look up prefix[5] = -2 and prefix[2] = -2.",
        array: {
          label: "prefix lookup for [2..4]",
          cells: [0, -2, -2, 1, -4, -2],
          highlights: [2, 5],
          pointers: [
            { index: 2, label: "prefix[left]" },
            { index: 5, label: "prefix[right+1]" },
          ],
        },
        state: [
          { label: "Formula", value: "prefix[5] - prefix[2]" },
          { label: "Result", value: "-2 - (-2) = 0" },
        ],
        callout: "Everything before index 2 cancels out cleanly.",
      },
      {
        title: "Step 3: Query starting at 0 works with no special case",
        explanation:
          "For sumRange(0, 2): prefix[3] - prefix[0] = 1 - 0 = 1. Leading 0 eliminates any if left == 0 branch.",
        array: {
          label: "prefix lookup for [0..2]",
          cells: [0, -2, -2, 1, -4, -2],
          highlights: [0, 3],
          pointers: [
            { index: 0, label: "prefix[0]" },
            { index: 3, label: "prefix[3]" },
          ],
        },
        state: [
          { label: "Formula", value: "prefix[3] - prefix[0]" },
          { label: "Return", value: "1" },
        ],
        callout: "Every query takes O(1) time regardless of range width.",
      },
    ],
  },

  // #309: Best Time to Buy and Sell Stock with Cooldown
  309: {
    leetcodeId: 309,
    description:
      "You are given an array prices where prices[i] is the price of a stock on day i. You may complete as many transactions as you like (buy one and sell one share), except after you sell your stock, you cannot buy stock on the next day (1-day cooldown). Return the maximum profit.",
    examples: [
      {
        input: "prices = [1, 2, 3, 0, 2]",
        output: "3",
        explanation: "Transactions: buy at 1, sell at 2 (+1), cooldown on 3, buy at 0, sell at 2 (+2) -> total 3.",
      },
      {
        input: "prices = [1]",
        output: "0",
        explanation: "Only one day, so no buy-sell pair is possible.",
      },
    ],
    constraints: [
      "1 <= prices.length <= 5000",
      "0 <= prices[i] <= 1000",
    ],
    analogy: {
      title: "A 3-State Trading Desk (Hold, Cooldown, Ready)",
      story:
        "At the end of every trading day, a trader is in exactly one of three moods: Holding a share (HOLD), Resting right after selling today (SOLD/cooldown), or Free and ready to buy (REST). Tomorrow's best profit in each mood depends strictly on today's three numbers — you can only buy if you were in REST yesterday, and selling moves you into SOLD.",
      mapping: [
        { concept: "hold", realWorld: "Best profit ending today while holding 1 share" },
        { concept: "sold", realWorld: "Best profit ending today having just sold (forces cooldown tomorrow)" },
        { concept: "rest", realWorld: "Best profit ending today with no share and eligible to buy tomorrow" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Memoized DFS (day, holding)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "At each (day, holding) state, either skip to day + 1, buy (if not holding -> day + 1, True), or sell (if holding -> jump to day + 2, False to enforce the 1-day cooldown).",
      code: `from functools import lru_cache

def maxProfit(prices: list[int]) -> int:
    @lru_cache(None)
    def dfs(i: int, holding: bool) -> int:
        if i >= len(prices):
            return 0
        skip = dfs(i + 1, holding)
        if holding:
            sell = prices[i] + dfs(i + 2, False)
            return max(skip, sell)
        buy = -prices[i] + dfs(i + 1, True)
        return max(skip, buy)

    return dfs(0, False)`,
    },
    optimalSolution: {
      title: "O(1)-Space 3-State Machine DP",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Track three rolling variables: hold (max profit holding a share), sold (max profit just sold today), and rest (max profit idle/cooldown finished). Update all three simultaneously for each day's price.",
      code: `def maxProfit(prices: list[int]) -> int:
    hold = float("-inf")
    sold = 0
    rest = 0

    for p in prices:
        prev_sold = sold
        sold = hold + p
        hold = max(hold, rest - p)
        rest = max(rest, prev_sold)

    return max(sold, rest)`,
    },
    diagramSteps: [
      {
        title: "Step 1: State machine transitions",
        explanation:
          "Three states govern every day: REST -> HOLD (buy -p), HOLD -> SOLD (sell +p), SOLD -> REST (cooldown).",
        graph: {
          label: "Trading State Machine",
          nodes: [
            { id: "REST", label: "REST", x: 60, y: 80, highlight: true },
            { id: "HOLD", label: "HOLD", x: 180, y: 30 },
            { id: "SOLD", label: "SOLD", x: 180, y: 130 },
          ],
          edges: [
            { from: "REST", to: "HOLD", label: "-p", directed: true },
            { from: "HOLD", to: "SOLD", label: "+p", directed: true },
            { from: "SOLD", to: "REST", label: "wait", directed: true },
          ],
        },
        state: [
          { label: "Init", value: "hold=-inf, sold=0, rest=0" },
        ],
        callout: "You can NEVER transition directly from SOLD to HOLD.",
      },
      {
        title: "Step 2: Days 0-2 on prices = [1, 2, 3, 0, 2]",
        explanation:
          "p=1: hold=-1, sold=-inf, rest=0. p=2: sold=1, hold=-1, rest=0. p=3: sold=2, hold=-1, rest=1 (rest captures yesterday's sold=1).",
        array: {
          label: "prices",
          cells: [1, 2, 3, 0, 2],
          highlights: [0, 1, 2],
          pointers: [{ index: 2, label: "day 2" }],
        },
        state: [
          { label: "hold", value: "-1 (bought at 1)" },
          { label: "sold", value: "2 (sell at 3)" },
          { label: "rest", value: "1 (cooldown from day 1)" },
        ],
        callout: "rest = 1 lets us buy at day 3 (p=0) with +1 profit already banked!",
      },
      {
        title: "Step 3: Days 3-4 -> buy at 0, sell at 2 -> profit 3",
        explanation:
          "p=0: hold = max(-1, rest - 0) = 1! p=2: sold = hold + 2 = 3. Final max(sold, rest) = 3.",
        array: {
          label: "prices",
          cells: [1, 2, 3, 0, 2],
          highlights: [3, 4],
          pointers: [{ index: 4, label: "day 4" }],
        },
        state: [
          { label: "hold", value: "1" },
          { label: "sold", value: "3" },
          { label: "Return", value: "3" },
        ],
        callout: "O(n) time and O(1) space using 3 rolling state variables.",
      },
    ],
  },

  // #312: Burst Balloons
  312: {
    leetcodeId: 312,
    description:
      "You are given n balloons indexed 0 to n - 1, each painted with a number nums[i]. Bursting balloon i earns nums[i-1] * nums[i] * nums[i+1] coins (out-of-bounds indices count as 1), and then i disappears so its neighbors become adjacent. Return the maximum coins you can collect.",
    examples: [
      {
        input: "nums = [3, 1, 5, 8]",
        output: "167",
        explanation: "Burst 1 (3*1*5=15) -> [3,5,8], burst 5 (3*5*8=120) -> [3,8], burst 3 (1*3*8=24) -> [8], burst 8 (1*8*1=8). Total = 167.",
      },
      {
        input: "nums = [1, 5]",
        output: "10",
        explanation: "Burst 1 (1*1*5=5), then burst 5 (1*5*1=5). Total = 10.",
      },
    ],
    constraints: [
      "n == nums.length",
      "1 <= n <= 300",
      "0 <= nums[i] <= 100",
    ],
    analogy: {
      title: "Choosing Which Pillar to Demolish LAST",
      story:
        "If you try to pick which balloon to pop FIRST, its left and right neighbors suddenly merge together, coupling the two sides into one messy subproblem. Flip the question backwards: pick which balloon k in an open interval (L, R) is popped LAST! Because k is still standing until the very end, the left side (L, k) and right side (k, R) never interact, and when k finally pops, its neighbors are guaranteed to be the boundary balloons L and R.",
      mapping: [
        { concept: "Pad nums with [1] + nums + [1]", realWorld: "Adding permanent invisible boundary walls of value 1 at both ends" },
        { concept: "dp[L][R]", realWorld: "Best coins from popping every balloon strictly between L and R" },
        { concept: "k popped LAST in (L, R)", realWorld: "Splitting (L, R) into independent subproblems (L, k) and (k, R) plus vals[L]*vals[k]*vals[R]" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Memoized Interval DP",
      language: "python",
      timeComplexity: "O(n^3)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Pad nums with 1 on both sides. Define dfs(L, R) as the max coins from popping all balloons strictly inside (L, R) by trying each k in (L+1..R-1) as the last balloon popped.",
      code: `from functools import lru_cache

def maxCoins(nums: list[int]) -> int:
    vals = [1] + nums + [1]

    @lru_cache(None)
    def dfs(L: int, R: int) -> int:
        if L + 1 >= R:
            return 0
        best = 0
        for k in range(L + 1, R):
            coins = vals[L] * vals[k] * vals[R] + dfs(L, k) + dfs(k, R)
            if coins > best:
                best = coins
        return best

    return dfs(0, len(vals) - 1)`,
    },
    optimalSolution: {
      title: "Bottom-Up Interval DP (Increasing Gap Length)",
      language: "python",
      timeComplexity: "O(n^3)",
      spaceComplexity: "O(n^2)",
      intuition:
        "Fill dp[L][R] by increasing interval length (R - L) from 2 up to n + 1. For each (L, R), iterate over the last-popped balloon k in (L, R) and take the maximum of dp[L][k] + vals[L]*vals[k]*vals[R] + dp[k][R].",
      code: `def maxCoins(nums: list[int]) -> int:
    vals = [1] + nums + [1]
    m = len(vals)
    dp = [[0] * m for _ in range(m)]

    for length in range(2, m):
        for L in range(0, m - length):
            R = L + length
            best = 0
            for k in range(L + 1, R):
                coins = dp[L][k] + vals[L] * vals[k] * vals[R] + dp[k][R]
                if coins > best:
                    best = coins
            dp[L][R] = best

    return dp[0][m - 1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Pad with boundary 1s",
        explanation:
          "For nums = [3, 1, 5], padded vals = [1, 3, 1, 5, 1] (indices 0..4). We want dp[0][4].",
        array: {
          label: "vals (padded)",
          cells: [1, 3, 1, 5, 1],
          highlights: [0, 4],
          pointers: [
            { index: 0, label: "L=0" },
            { index: 4, label: "R=4" },
          ],
        },
        state: [
          { label: "Target", value: "dp[0][4] (balloons 1..3)" },
        ],
        callout: "Boundary 1s are never popped; they only act as multipliers.",
      },
      {
        title: "Step 2: Length-2 intervals (single balloon inside)",
        explanation:
          "dp[0][2] = 1*3*1 = 3, dp[1][3] = 3*1*5 = 15, dp[2][4] = 1*5*1 = 5.",
        array: {
          label: "vals with single-balloon intervals",
          cells: [1, 3, 1, 5, 1],
          window: [1, 3],
          highlights: [2],
          pointers: [{ index: 2, label: "k=2 -> 15" }],
        },
        state: [
          { label: "dp[0][2]", value: "3" },
          { label: "dp[1][3]", value: "15" },
          { label: "dp[2][4]", value: "5" },
        ],
        callout: "Smaller intervals are computed first so larger intervals can reuse them.",
      },
      {
        title: "Step 3: Combine up to dp[0][4] = 35",
        explanation:
          "Length 3: dp[0][3] = max(k=1: 1*3*5+dp[1][3]=30, k=2: 1*1*5+dp[0][2]=8) = 30; dp[1][4] = 30. Length 4: dp[0][4] picks k=3 (val 5 last): dp[0][3] + 1*5*1 + dp[3][4] = 30 + 5 + 0 = 35.",
        array: {
          label: "Best split for dp[0][4]",
          cells: [1, 3, 1, 5, 1],
          highlights: [0, 3, 4],
          pointers: [
            { index: 0, label: "L" },
            { index: 3, label: "last k=3" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "dp[0][3]", value: "30" },
          { label: "1 * 5 * 1", value: "5" },
          { label: "Return", value: "35" },
        ],
        callout: "Thinking 'which balloon pops LAST' decouples left and right subproblems.",
      },
    ],
  },

  // #322: Coin Change
  322: {
    leetcodeId: 322,
    description:
      "You are given an integer array coins representing coin denominations and an integer amount. Return the fewest number of coins needed to make up that amount, or -1 if that amount cannot be made. You have an infinite supply of each coin.",
    examples: [
      {
        input: "coins = [1, 2, 5], amount = 11",
        output: "3",
        explanation: "11 = 5 + 5 + 1 uses 3 coins, which is the minimum.",
      },
      {
        input: "coins = [2], amount = 3",
        output: "-1",
        explanation: "No combination of 2-cent coins can sum to 3.",
      },
    ],
    constraints: [
      "1 <= coins.length <= 12",
      "1 <= coins[i] <= 2^31 - 1",
      "0 <= amount <= 10^4",
    ],
    analogy: {
      title: "Climbing to a Target Step Using Allowed Jump Sizes",
      story:
        "Imagine climbing a staircase to step 'amount' where each coin value is an allowed jump size. Picking the largest jump greedily can fail (e.g. coins [1, 3, 4] for target 6: greedy gives 4+1+1 = 3 jumps, whereas 3+3 = 2 jumps). Instead, record the fewest jumps to reach every step from 0 up to 'amount' by looking back by each coin's size.",
      mapping: [
        { concept: "dp[a]", realWorld: "Fewest coins needed to reach exact total a" },
        { concept: "dp[a] = min(dp[a], 1 + dp[a - c])", realWorld: "Taking one coin c from the best way to reach (a - c)" },
        { concept: "Sentinel amount + 1", realWorld: "Marking unreachable totals as 'impossible' until proven otherwise" },
      ],
    },
    simpleSolution: {
      title: "Top-Down Memoized Recursion",
      language: "python",
      timeComplexity: "O(amount * len(coins))",
      spaceComplexity: "O(amount)",
      intuition:
        "Recursively compute the minimum coins for remainder rem by trying every coin c <= rem and caching results.",
      code: `from functools import lru_cache

def coinChange(coins: list[int], amount: int) -> int:
    @lru_cache(None)
    def dfs(rem: int) -> int:
        if rem == 0:
            return 0
        if rem < 0:
            return float("inf")
        return min(1 + dfs(rem - c) for c in coins)

    ans = dfs(amount)
    return ans if ans != float("inf") else -1`,
    },
    optimalSolution: {
      title: "Bottom-Up Unbounded Knapsack 1D DP",
      language: "python",
      timeComplexity: "O(amount * len(coins))",
      spaceComplexity: "O(amount)",
      intuition:
        "Initialize dp[0] = 0 and all other entries to amount + 1. For each total a from 1 to amount, try every coin c <= a and take min(dp[a], 1 + dp[a - c]).",
      code: `def coinChange(coins: list[int], amount: int) -> int:
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0

    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1

    return dp[amount] if dp[amount] <= amount else -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize dp for coins = [1, 3, 4], amount = 6",
        explanation:
          "Set dp[0] = 0 (0 coins needed for amount 0) and dp[1..6] = INF (7).",
        array: {
          label: "dp[0..6]",
          cells: [0, 7, 7, 7, 7, 7, 7],
          highlights: [0],
          pointers: [{ index: 0, label: "base" }],
        },
        state: [
          { label: "coins", value: "[1, 3, 4]" },
          { label: "dp[0]", value: "0" },
        ],
        callout: "amount + 1 acts as infinity since at most 'amount' 1-coins can ever be used.",
      },
      {
        title: "Step 2: Fill dp[1..4]",
        explanation:
          "dp[1]=1 (1), dp[2]=2 (1+1), dp[3]=1 (coin 3 beats 1+dp[2]), dp[4]=1 (coin 4).",
        array: {
          label: "dp[0..6]",
          cells: [0, 1, 2, 1, 1, 7, 7],
          highlights: [3, 4],
          pointers: [{ index: 4, label: "a=4" }],
        },
        state: [
          { label: "dp[3]", value: "1 (via coin 3)" },
          { label: "dp[4]", value: "1 (via coin 4)" },
        ],
        callout: "Single-coin totals immediately drop to 1.",
      },
      {
        title: "Step 3: Fill dp[5] and dp[6] -> optimal 2 beats greedy 3",
        explanation:
          "dp[5] = 1 + dp[4] = 2 (4+1). For a = 6: coin 4 gives 1 + dp[2] = 3, but coin 3 gives 1 + dp[3] = 2 (3+3)!",
        array: {
          label: "Final dp[0..6]",
          cells: [0, 1, 2, 1, 1, 2, 2],
          highlights: [3, 6],
          pointers: [
            { index: 3, label: "dp[3]=1" },
            { index: 6, label: "dp[6]=2" },
          ],
        },
        state: [
          { label: "via coin 4", value: "1 + dp[2] = 3" },
          { label: "via coin 3", value: "1 + dp[3] = 2 (winner)" },
          { label: "Return", value: "2" },
        ],
        callout: "O(amount * len(coins)) time and O(amount) space.",
      },
    ],
  },

  // #329: Longest Increasing Path in a Matrix
  329: {
    leetcodeId: 329,
    description:
      "Given an m x n integer matrix, return the length of the longest strictly increasing path in the matrix. From each cell you can move left, right, up, or down (no diagonals, no wrapping).",
    examples: [
      {
        input: "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
        output: "4",
        explanation: "The longest strictly increasing path is 1 -> 2 -> 6 -> 9 (length 4).",
      },
      {
        input: "matrix = [[3,4,5],[3,2,6],[2,2,1]]",
        output: "4",
        explanation: "The longest strictly increasing path is 3 -> 4 -> 5 -> 6 (length 4).",
      },
    ],
    constraints: [
      "m == matrix.length, n == matrix[i].length",
      "1 <= m, n <= 200",
      "0 <= matrix[i][j] <= 2^31 - 1",
    ],
    analogy: {
      title: "Hiking Uphill on a Mountain Trail Map (No Loops Possible)",
      story:
        "Because every step MUST go strictly uphill to a higher elevation, you can never walk in a circle — the grid is secretly a Directed Acyclic Graph (DAG)! That means once you figure out the longest uphill trail starting from a particular trailhead and write that number on the map, any future hiker reaching that spot can read the cached number instantly instead of re-hiking the mountain.",
      mapping: [
        { concept: "Strict inequality matrix[nr][nc] > matrix[r][c]", realWorld: "Only stepping uphill — guarantees zero cycles (no visited set needed!)" },
        { concept: "memo[r][c]", realWorld: "Trailhead signpost storing the longest uphill path starting at (r, c)" },
        { concept: "max over all (r, c)", realWorld: "Checking every starting elevation to find the longest hike overall" },
      ],
    },
    simpleSolution: {
      title: "Plain DFS Without Memoization",
      language: "python",
      timeComplexity: "O(2^(m + n))",
      spaceComplexity: "O(m * n)",
      intuition:
        "From every cell, recursively explore all strictly larger 4-directional neighbors and return 1 + max(neighbor lengths). Correct because strict increase prevents cycles, but repeats overlapping subpaths exponentially.",
      code: `def longestIncreasingPath(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])

    def dfs(r: int, c: int) -> int:
        best = 1
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > matrix[r][c]:
                best = max(best, 1 + dfs(nr, nc))
        return best

    return max(dfs(r, c) for r in range(rows) for c in range(cols))`,
    },
    optimalSolution: {
      title: "DFS + 2D Memoization (DAG Longest Path)",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Cache the longest increasing path starting from each cell (r, c) in a memo table. Because each cell's value is computed once and checks 4 neighbors in O(1), total work is strictly O(m * n).",
      code: `def longestIncreasingPath(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    memo = [[0] * cols for _ in range(rows)]

    def dfs(r: int, c: int) -> int:
        if memo[r][c]:
            return memo[r][c]
        best = 1
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > matrix[r][c]:
                best = max(best, 1 + dfs(nr, nc))
        memo[r][c] = best
        return best

    return max(dfs(r, c) for r in range(rows) for c in range(cols))`,
    },
    diagramSteps: [
      {
        title: "Step 1: Peaks have no strictly larger neighbors -> memo = 1",
        explanation:
          "On [[9,9,4],[6,6,8],[2,1,1]], cells with 9 and 8 have no higher adjacent cell, so their longest uphill path is 1.",
        grid: {
          label: "Elevation matrix",
          rows: [
            [9, 9, 4],
            [6, 6, 8],
            [2, 1, 1],
          ],
          highlights: [[0, 0], [0, 1], [1, 2]],
        },
        state: [
          { label: "memo(0,0)", value: "1 (peak 9)" },
          { label: "memo(1,2)", value: "1 (peak 8)" },
        ],
        callout: "Strict increase makes the grid a DAG — no cycle detection needed.",
      },
      {
        title: "Step 2: Mid-elevation cells reuse cached peaks",
        explanation:
          "Cell (1,0) with val 6 moves up to (0,0)=9 -> memo[1][0] = 1 + 1 = 2. Cell (2,0) with val 2 moves up to (1,0)=6 -> memo[2][0] = 1 + 2 = 3.",
        grid: {
          label: "Computed memo lengths so far",
          rows: [
            [1, 1, 2],
            [2, 2, 1],
            [3, 0, 0],
          ],
          highlights: [[1, 0], [2, 0]],
        },
        state: [
          { label: "memo(1,0)", value: "2 (6 -> 9)" },
          { label: "memo(2,0)", value: "3 (2 -> 6 -> 9)" },
        ],
        callout: "Memoization prevents recomputing 6 -> 9 from multiple callers.",
      },
      {
        title: "Step 3: Lowest cell (2,1) = 1 extends to length 4",
        explanation:
          "From (2,1)=1, step left to (2,0)=2 (cached 3) -> 1 + 3 = 4! Path: 1 -> 2 -> 6 -> 9.",
        grid: {
          label: "Final memo table (max = 4)",
          rows: [
            [1, 1, 2],
            [2, 2, 1],
            [3, 4, 2],
          ],
          highlights: [[2, 1], [2, 0], [1, 0], [0, 0]],
        },
        state: [
          { label: "Best path", value: "1 -> 2 -> 6 -> 9" },
          { label: "Return", value: "4" },
        ],
        callout: "Every cell and edge is evaluated once -> O(m * n) time.",
      },
    ],
  },

  // #332: Reconstruct Itinerary
  332: {
    leetcodeId: 332,
    description:
      "You are given a list of airline tickets [from, to]. Reconstruct the itinerary in order starting from 'JFK' using every ticket exactly once. If multiple valid itineraries exist, return the one with the smallest lexical order.",
    examples: [
      {
        input: 'tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]',
        output: '["JFK","MUC","LHR","SFO","SJC"]',
        explanation: "There is one linear route using all 4 tickets starting from JFK.",
      },
      {
        input: 'tickets = [["JFK","SFO"],["JFK","ATL"],["SFO","ATL"],["ATL","JFK"],["ATL","SFO"]]',
        output: '["JFK","ATL","JFK","SFO","ATL","SFO"]',
        explanation: "Choosing ATL before SFO at JFK gives the lexicographically smallest Eulerian path.",
      },
    ],
    constraints: [
      "1 <= tickets.length <= 300",
      "tickets[i].length == 2, airport codes are 3 uppercase English letters.",
      "All tickets form at least one valid itinerary starting from 'JFK'.",
    ],
    analogy: {
      title: "Tracing Every One-Way Flight Without Getting Trapped at a Dead End",
      story:
        "If you greedily fly to the alphabetically first airport, you might land at a dead-end city while unused flight loops still remain elsewhere! Hierholzer's trick solves this elegantly: keep flying along unused tickets until you hit a dead end, write that airport down at the BACK of your itinerary, then backtrack to finish any remaining side loops before writing earlier airports.",
      mapping: [
        { concept: "Sorted adjacency lists (pop smallest)", realWorld: "Always attempting the alphabetically earliest unused flight first" },
        { concept: "Postorder append on dead end", realWorld: "Placing the dead-end destination at the end of the final itinerary" },
        { concept: "Reverse route at the end", realWorld: "Flipping the postorder finish list into the true start-to-finish flight path" },
      ],
    },
    simpleSolution: {
      title: "Backtracking Over Sorted Edges",
      language: "python",
      timeComplexity: "O(E^d) worst-case exponential",
      spaceComplexity: "O(E)",
      intuition:
        "Sort each airport's outgoing destinations and try them in lexical order, backtracking whenever a branch runs out of tickets before using all E tickets.",
      code: `from collections import defaultdict

def findItinerary(tickets: list[list[str]]) -> list[str]:
    graph = defaultdict(list)
    for src, dst in sorted(tickets):
        graph[src].append(dst)

    route = ["JFK"]
    target_len = len(tickets) + 1

    def dfs(curr: str) -> bool:
        if len(route) == target_len:
            return True
        for i, nxt in enumerate(graph[curr]):
            graph[curr].pop(i)
            route.append(nxt)
            if dfs(nxt):
                return True
            route.pop()
            graph[curr].insert(i, nxt)
        return False

    dfs("JFK")
    return route`,
    },
    optimalSolution: {
      title: "Hierholzer's Algorithm (Iterative Eulerian Path)",
      language: "python",
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(E)",
      intuition:
        "Sort each airport's outgoing list in reverse so pop() yields the smallest destination in O(1). Walk forward pushing airports onto a stack; whenever an airport has no remaining outgoing flights, pop it into route. Reversing route yields the exact lexicographically smallest Eulerian path.",
      code: `from collections import defaultdict

def findItinerary(tickets: list[list[str]]) -> list[str]:
    graph = defaultdict(list)
    for src, dst in sorted(tickets, reverse=True):
        graph[src].append(dst)

    stack = ["JFK"]
    route = []
    while stack:
        while graph[stack[-1]]:
            stack.append(graph[stack[-1]].pop())
        route.append(stack.pop())

    return route[::-1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Dead-end trap example (JFK -> KUL, JFK -> NRT -> JFK)",
        explanation:
          "Lexicographically smallest from JFK is KUL, but KUL has no outgoing edges! Hierholzer's stack pushes JFK -> KUL.",
        graph: {
          label: "Tickets graph",
          nodes: [
            { id: "JFK", label: "JFK", x: 150, y: 40, highlight: true },
            { id: "KUL", label: "KUL", x: 70, y: 120, highlight: true },
            { id: "NRT", label: "NRT", x: 230, y: 120 },
          ],
          edges: [
            { from: "JFK", to: "KUL", directed: true },
            { from: "JFK", to: "NRT", directed: true },
            { from: "NRT", to: "JFK", directed: true },
          ],
        },
        state: [
          { label: "stack", value: '["JFK", "KUL"]' },
          { label: "route", value: "[]" },
        ],
        callout: "KUL has 0 outgoing tickets — it MUST be the final stop.",
      },
      {
        title: "Step 2: Pop dead end KUL, then finish loop JFK -> NRT -> JFK",
        explanation:
          "Pop KUL into route = ['KUL']. Back at JFK, unused ticket JFK -> NRT exists! Follow JFK -> NRT -> JFK.",
        graph: {
          label: "Explore remaining cycle",
          nodes: [
            { id: "JFK", label: "JFK", x: 150, y: 40, highlight: true },
            { id: "KUL", label: "KUL (done)", x: 70, y: 120 },
            { id: "NRT", label: "NRT", x: 230, y: 120, highlight: true },
          ],
          edges: [
            { from: "JFK", to: "NRT", directed: true },
            { from: "NRT", to: "JFK", directed: true },
          ],
        },
        state: [
          { label: "stack", value: '["JFK", "NRT", "JFK"]' },
          { label: "route", value: '["KUL"]' },
        ],
        callout: "No backtracking needed — dead ends naturally sink to the end.",
      },
      {
        title: "Step 3: Unwind stack and reverse route",
        explanation:
          "Pop remaining stack into route: ['KUL', 'JFK', 'NRT', 'JFK']. Reverse -> ['JFK', 'NRT', 'JFK', 'KUL'].",
        array: {
          label: "Final Itinerary (reversed route)",
          cells: ["JFK", "NRT", "JFK", "KUL"],
          highlights: [0, 1, 2, 3],
          pointers: [
            { index: 0, label: "start" },
            { index: 3, label: "end" },
          ],
        },
        state: [
          { label: "Return", value: '["JFK","NRT","JFK","KUL"]' },
        ],
        callout: "Each ticket is popped once -> O(E log E) time (sorting edges).",
      },
    ],
  },

  // #337: House Robber III
  337: {
    leetcodeId: 337,
    description:
      "Houses are arranged in a binary tree. Two directly-linked houses (parent and child) cannot both be robbed on the same night without triggering an alarm. Return the maximum amount of money the thief can rob.",
    examples: [
      {
        input: "root = [3, 2, 3, null, 3, null, 1]",
        output: "7",
        explanation: "Rob root (3) + grandchildren (3 + 1) = 7.",
      },
      {
        input: "root = [3, 4, 5, 1, 3, null, 1]",
        output: "9",
        explanation: "Skip root and rob children 4 + 5 = 9.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [1, 10^4].",
      "0 <= Node.val <= 10^4",
    ],
    analogy: {
      title: "Two-Number Report From Every Branch Manager",
      story:
        "Instead of a parent house asking its children AND grandchildren separately (which causes overlapping work), have every subtree send its parent a 2-number slip: (best haul if you ROB this child, best haul if you SKIP this child). Then the parent computes its own two numbers in O(1): robbing the parent forces skipping both children, while skipping the parent lets each child freely pick its better option.",
      mapping: [
        { concept: "rob_this = node.val + left_skip + right_skip", realWorld: "Robbing current house means both direct children MUST be skipped" },
        { concept: "skip_this = max(left) + max(right)", realWorld: "Skipping current house frees each child subtree to take its own best choice" },
        { concept: "Postorder DFS returning (rob, skip)", realWorld: "Each subtree reporting its 2-number summary upward in a single pass" },
      ],
    },
    simpleSolution: {
      title: "Memoized Recursion (Rob Root + Grandchildren vs Children)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "For each node, cache the max of (node.val + sum of 4 grandchildren) vs (left child + right child).",
      code: `from functools import lru_cache

def rob(root) -> int:
    @lru_cache(None)
    def dfs(node) -> int:
        if not node:
            return 0
        take = node.val
        if node.left:
            take += dfs(node.left.left) + dfs(node.left.right)
        if node.right:
            take += dfs(node.right.left) + dfs(node.right.right)
        skip = dfs(node.left) + dfs(node.right)
        return max(take, skip)

    return dfs(root)`,
    },
    optimalSolution: {
      title: "Postorder Tree DP Returning (rob, skip) Pair",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
      intuition:
        "Return a tuple (rob_curr, skip_curr) from each node in one postorder traversal. No hash map is needed because each node is visited exactly once.",
      code: `def rob(root) -> int:
    def dfs(node) -> tuple[int, int]:
        if not node:
            return (0, 0)
        l_rob, l_skip = dfs(node.left)
        r_rob, r_skip = dfs(node.right)
        rob_curr = node.val + l_skip + r_skip
        skip_curr = max(l_rob, l_skip) + max(r_rob, r_skip)
        return (rob_curr, skip_curr)

    return max(dfs(root))`,
    },
    diagramSteps: [
      {
        title: "Step 1: Leaves report (val, 0)",
        explanation:
          "On [3, 2, 3, null, 3, null, 1], leaf 3 returns (3, 0) and leaf 1 returns (1, 0).",
        graph: {
          label: "Bottom-up Tree DP",
          nodes: [
            { id: "r", label: "3", x: 150, y: 20 },
            { id: "l", label: "2", x: 90, y: 80 },
            { id: "ri", label: "3", x: 210, y: 80 },
            { id: "lr", label: "3 (3,0)", x: 120, y: 145, highlight: true },
            { id: "rr", label: "1 (1,0)", x: 240, y: 145, highlight: true },
          ],
          edges: [
            { from: "r", to: "l" },
            { from: "r", to: "ri" },
            { from: "l", to: "lr" },
            { from: "ri", to: "rr" },
          ],
        },
        state: [
          { label: "Leaf 3", value: "(rob=3, skip=0)" },
          { label: "Leaf 1", value: "(rob=1, skip=0)" },
        ],
        callout: "Every None child returns (0, 0).",
      },
      {
        title: "Step 2: Middle nodes combine their children's pairs",
        explanation:
          "Left node 2: rob = 2 + 0 = 2, skip = max(3,0) = 3 -> (2, 3). Right node 3: rob = 3 + 0 = 3, skip = max(1,0) = 1 -> (3, 1).",
        graph: {
          label: "Middle layer pairs",
          nodes: [
            { id: "r", label: "3", x: 150, y: 20 },
            { id: "l", label: "2 (2,3)", x: 90, y: 80, highlight: true },
            { id: "ri", label: "3 (3,1)", x: 210, y: 80, highlight: true },
            { id: "lr", label: "3", x: 120, y: 145 },
            { id: "rr", label: "1", x: 240, y: 145 },
          ],
          edges: [
            { from: "r", to: "l" },
            { from: "r", to: "ri" },
            { from: "l", to: "lr" },
            { from: "ri", to: "rr" },
          ],
        },
        state: [
          { label: "Left(2)", value: "(rob=2, skip=3)" },
          { label: "Right(3)", value: "(rob=3, skip=1)" },
        ],
        callout: "Notice Left(2) actually prefers skipping itself to keep its child 3.",
      },
      {
        title: "Step 3: Root computes final (rob, skip) = (7, 6)",
        explanation:
          "Root 3: rob = 3 + l_skip(3) + r_skip(1) = 7; skip = max(2,3) + max(3,1) = 6. Answer = max(7, 6) = 7.",
        graph: {
          label: "Root result = 7",
          nodes: [
            { id: "r", label: "3 (7,6)*", x: 150, y: 20, highlight: true },
            { id: "l", label: "2 (2,3)", x: 90, y: 80 },
            { id: "ri", label: "3 (3,1)", x: 210, y: 80 },
            { id: "lr", label: "3*", x: 120, y: 145, highlight: true },
            { id: "rr", label: "1*", x: 240, y: 145, highlight: true },
          ],
          edges: [
            { from: "r", to: "l" },
            { from: "r", to: "ri" },
            { from: "l", to: "lr" },
            { from: "ri", to: "rr" },
          ],
        },
        state: [
          { label: "Root (rob, skip)", value: "(7, 6)" },
          { label: "Return", value: "7" },
        ],
        callout: "Single postorder pass: O(n) time, O(h) stack space, no hash map.",
      },
    ],
  },
};
