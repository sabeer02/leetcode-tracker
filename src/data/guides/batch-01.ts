import type { ProblemGuide } from "./types";

export const BATCH_01_GUIDES: Record<number, ProblemGuide> = {
  // #1: Two Sum
  1: {
    leetcodeId: 1,
    description:
      "Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to target. Each input has exactly one solution, and you may not use the same element twice.",
    examples: [
      {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "[0, 1]",
        explanation: "nums[0] + nums[1] = 2 + 7 = 9, so return [0, 1].",
      },
      {
        input: "nums = [3, 2, 4], target = 6",
        output: "[1, 2]",
        explanation: "nums[1] + nums[2] = 2 + 4 = 6, so return [1, 2].",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    analogy: {
      title: "The Coat-Check Partner Board",
      story:
        "Imagine hosting a mixer where every guest wears a number badge and wants to pair up so their badges sum to 9. Instead of asking every guest to walk around and introduce themselves to everyone else, you keep a whiteboard at the door. As each guest arrives, you check if their needed partner (9 - badge) is already written on the board. If yes, you match them immediately; if not, you jot down this guest's badge and seat number on the board.",
      mapping: [
        { concept: "complement = target - num", realWorld: "The exact badge number the current guest needs" },
        { concept: "seen = {} (value -> index)", realWorld: "Whiteboard mapping each waiting guest's badge to their seat" },
        { concept: "Single pass O(n)", realWorld: "Every guest checks the board once upon arrival" },
      ],
    },
    simpleSolution: {
      title: "Brute Force (Check All Pairs)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Test every pair (i, j) with i < j and return as soon as nums[i] + nums[j] equals target.",
      code: `def twoSum(nums: list[int], target: int) -> list[int]:
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`,
    },
    optimalSolution: {
      title: "One-Pass Hash Map (Complement Lookup)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "As you scan nums, compute need = target - x. Check if need is already in the hash map; if so, return [seen[need], i]. Otherwise store seen[x] = i.",
      code: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`,
    },
    diagramSteps: [
      {
        title: "Step 1: Visit index 0 (value 2)",
        explanation: "Target is 9, so we need 9 - 2 = 7. Map is empty, so store 2 -> 0.",
        array: {
          label: "nums (target = 9)",
          cells: [2, 7, 11, 15],
          highlights: [0],
          pointers: [{ index: 0, label: "i" }],
        },
        state: [
          { label: "need", value: "9 - 2 = 7" },
          { label: "seen", value: "{ 2: 0 }" },
        ],
        callout: "Store after checking so an element is never paired with itself.",
      },
      {
        title: "Step 2: Visit index 1 (value 7)",
        explanation: "We need 9 - 7 = 2. Check seen: 2 is present at index 0!",
        array: {
          label: "nums (target = 9)",
          cells: [2, 7, 11, 15],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "seen[2]" },
            { index: 1, label: "i" },
          ],
        },
        state: [
          { label: "need", value: "9 - 7 = 2" },
          { label: "Match", value: "seen[2] == 0" },
        ],
        callout: "O(1) hash lookup finds the partner immediately.",
      },
      {
        title: "Step 3: Return [0, 1]",
        explanation: "We found indices 0 and 1 without even scanning the rest of the array.",
        array: {
          label: "nums (target = 9)",
          cells: [2, 7, 11, 15],
          window: [0, 1],
          highlights: [0, 1],
        },
        state: [
          { label: "Return", value: "[0, 1]" },
          { label: "Sum", value: "2 + 7 = 9" },
        ],
        callout: "Total work is at most one pass -> O(n) time, O(n) space.",
      },
    ],
  },

  // #5: Longest Palindromic Substring
  5: {
    leetcodeId: 5,
    description:
      "Given a string s, return the longest palindromic substring in s. A palindrome reads the same forward and backward.",
    examples: [
      {
        input: 's = "babad"',
        output: '"bab"',
        explanation: '"aba" is also a valid longest palindromic substring of length 3.',
      },
      {
        input: 's = "cbbd"',
        output: '"bb"',
        explanation: 'The longest palindrome is the even-length substring "bb".',
      },
    ],
    constraints: [
      "1 <= s.length <= 1000",
      "s consists only of digits and English letters.",
    ],
    analogy: {
      title: "Expanding Ripples From Mirror Centers",
      story:
        "Suppose you place a small mirror either directly on a letter (for odd-length palindromes like 'aba') or on the seam between two letters (for even-length palindromes like 'abba'). Starting from that mirror, you step left and right simultaneously. As long as the letters on both sides match, the reflection keeps growing; the moment they differ, that mirror's widest palindrome is found.",
      mapping: [
        { concept: "Center (i, i) and (i, i+1)", realWorld: "Placing the mirror on a letter vs. between two letters" },
        { concept: "while s[l] == s[r]: l -= 1; r += 1", realWorld: "Expanding both arms outward while reflections match" },
        { concept: "Track (best_l, best_r)", realWorld: "Recording the widest symmetrical span seen so far" },
      ],
    },
    simpleSolution: {
      title: "Brute Force (Check All Substrings)",
      language: "python",
      timeComplexity: "O(n^3)",
      spaceComplexity: "O(1)",
      intuition:
        "Enumerate every substring s[i:j+1] and check if it equals its reverse, keeping the longest one.",
      code: `def longestPalindrome(s: str) -> str:
    best = ""
    n = len(s)
    for i in range(n):
        for j in range(i, n):
            sub = s[i:j + 1]
            if len(sub) > len(best) and sub == sub[::-1]:
                best = sub
    return best`,
    },
    optimalSolution: {
      title: "Expand Around Center (Odd & Even Centers)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Every palindrome is symmetric around one of 2n - 1 centers. Expand two pointers outward from each center in O(n) time without allocating an O(n^2) DP table.",
      code: `def longestPalindrome(s: str) -> str:
    start, end = 0, 0

    def expand(l: int, r: int) -> None:
        nonlocal start, end
        while l >= 0 and r < len(s) and s[l] == s[r]:
            if r - l > end - start:
                start, end = l, r
            l -= 1
            r += 1

    for i in range(len(s)):
        expand(i, i)      # odd-length center
        expand(i, i + 1)  # even-length center

    return s[start:end + 1]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Center at index 0 ('b')",
        explanation: "Odd expansion from (0,0) gives 'b'. Even (0,1) fails since 'b' != 'a'.",
        array: {
          label: 's = "babad"',
          cells: ["b", "a", "b", "a", "d"],
          window: [0, 0],
          highlights: [0],
          pointers: [{ index: 0, label: "L,R" }],
        },
        state: [
          { label: "Center", value: "i = 0" },
          { label: "Best", value: '"b" (len 1)' },
        ],
        callout: "Always check both odd (i, i) and even (i, i+1) centers.",
      },
      {
        title: "Step 2: Center at index 1 ('a') expands",
        explanation: "Start at (1,1). Expand to (0,2): s[0] == s[2] == 'b', so 'bab' is a palindrome of length 3.",
        array: {
          label: 's = "babad"',
          cells: ["b", "a", "b", "a", "d"],
          window: [0, 2],
          highlights: [0, 1, 2],
          pointers: [
            { index: 0, label: "L" },
            { index: 2, label: "R" },
          ],
        },
        state: [
          { label: "Center", value: "i = 1" },
          { label: "Best", value: '"bab" (len 3)' },
        ],
        callout: "Next step hits l = -1, stopping expansion for center 1.",
      },
      {
        title: "Step 3: Center at index 2 ('b') expands",
        explanation: "Start at (2,2), expand to (1,3): s[1] == s[3] == 'a' -> 'aba' (len 3). Next step (0,4): 'b' != 'd'.",
        array: {
          label: 's = "babad"',
          cells: ["b", "a", "b", "a", "d"],
          window: [1, 3],
          highlights: [1, 2, 3],
          pointers: [
            { index: 1, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "Center", value: "i = 2" },
          { label: "Best", value: '"bab" (len 3)' },
        ],
        callout: "Length 3 ties current best, so 'bab' remains stored.",
      },
      {
        title: "Step 4: Remaining centers and return",
        explanation: "Centers 3 and 4 only yield length-1 palindromes. Return s[0:3] = 'bab'.",
        array: {
          label: 's = "babad"',
          cells: ["b", "a", "b", "a", "d"],
          window: [0, 2],
          highlights: [0, 1, 2],
        },
        state: [
          { label: "Return", value: '"bab"' },
          { label: "Space", value: "O(1)" },
        ],
        callout: "2n - 1 centers with O(n) max expansion -> O(n^2) time, O(1) space.",
      },
    ],
  },

  // #10: Regular Expression Matching
  10: {
    leetcodeId: 10,
    description:
      "Given an input string s and a pattern p, implement regular expression matching with support for '.' (matches any single character) and '*' (matches zero or more of the preceding element). The match must cover the entire input string.",
    examples: [
      {
        input: 's = "aa", p = "a*"',
        output: "true",
        explanation: "'*' means zero or more of the preceding 'a', so 'a*' matches 'aa'.",
      },
      {
        input: 's = "ab", p = ".*"',
        output: "true",
        explanation: "'.*' means zero or more of any character, matching 'ab'.",
      },
    ],
    constraints: [
      "1 <= s.length <= 20",
      "1 <= p.length <= 20",
      "s contains only lowercase English letters.",
      "p contains only lowercase English letters, '.', and '*'.",
      "Every '*' is preceded by a valid character.",
    ],
    analogy: {
      title: "The Accordion Stamp Inspector",
      story:
        "Think of pattern p as a row of rubber stamps that must stamp out string s exactly. A normal letter stamps itself once; '.' is a wild stamp that can ink any letter. A stamp followed by '*' is an accordion stamp: you can either fold it shut (use it 0 times and skip two pattern slots) or press it once onto a matching letter and keep the accordion open to press again.",
      mapping: [
        { concept: "dp[i][j]", realWorld: "Can the first j stamps reproduce the first i letters of s?" },
        { concept: "dp[i][j - 2] (for '*')", realWorld: "Folding the accordion stamp shut (0 copies)" },
        { concept: "dp[i - 1][j] (for '*')", realWorld: "Pressing the accordion once on s[i-1] and keeping it ready" },
      ],
    },
    simpleSolution: {
      title: "Plain Recursion (Explore '*' Branches)",
      language: "python",
      timeComplexity: "O(2^(m + n))",
      spaceComplexity: "O(m + n)",
      intuition:
        "Recursively match s[i:] against p[j:]. When p[j+1] is '*', branch into skipping the pair (0 matches) or consuming one matching character from s.",
      code: `def isMatch(s: str, p: str) -> bool:
    def dfs(i: int, j: int) -> bool:
        if j == len(p):
            return i == len(s)
        first = i < len(s) and p[j] in (s[i], ".")
        if j + 1 < len(p) and p[j + 1] == "*":
            return dfs(i, j + 2) or (first and dfs(i + 1, j))
        return first and dfs(i + 1, j + 1)

    return dfs(0, 0)`,
    },
    optimalSolution: {
      title: "2D Bottom-Up Dynamic Programming",
      language: "python",
      timeComplexity: "O(m * n)",
      spaceComplexity: "O(m * n)",
      intuition:
        "Fill a table dp[i][j] representing whether s[:i] matches p[:j]. Handle '*' by combining the zero-occurrence transition dp[i][j-2] and the one-or-more transition dp[i-1][j].",
      code: `def isMatch(s: str, p: str) -> bool:
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True

    for j in range(2, n + 1):
        if p[j - 1] == "*":
            dp[0][j] = dp[0][j - 2]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == "*":
                dp[i][j] = dp[i][j - 2]
                if p[j - 2] in (s[i - 1], "."):
                    dp[i][j] = dp[i][j] or dp[i - 1][j]
            elif p[j - 1] in (s[i - 1], "."):
                dp[i][j] = dp[i - 1][j - 1]

    return dp[m][n]`,
    },
    diagramSteps: [
      {
        title: "Step 1: Initialize empty-string base cases",
        explanation: 'For s = "ab", p = "a*b", set dp[0][0] = T. Because "a*" can match "", dp[0][2] = dp[0][0] = T.',
        grid: {
          label: 'DP table: rows = "", "a", "b" | cols = "", "a", "*", "b"',
          rows: [
            ["T", "F", "T", "F"],
            ["F", ".", ".", "."],
            ["F", ".", ".", "."],
          ],
          highlights: [[0, 0], [0, 2]],
          legend: [
            { symbol: "T", meaning: "Matches" },
            { symbol: "F", meaning: "No match" },
          ],
        },
        state: [
          { label: "Base", value: '"" matches "" and "a*"' },
          { label: "dp[0][2]", value: "True" },
        ],
        callout: "Row 0 handles patterns like a*b* that can collapse to empty.",
      },
      {
        title: 'Step 2: Fill row 1 (s[:1] = "a")',
        explanation: 'p[0] = "a" matches s[0] = "a" -> dp[1][1] = T. At j=2 ("*"), since "a" matches "a", dp[1][2] = dp[1][0] or dp[0][2] = T.',
        grid: {
          label: 'Row 1 completed (s[:1] = "a")',
          rows: [
            ["T", "F", "T", "F"],
            ["F", "T", "T", "F"],
            ["F", ".", ".", "."],
          ],
          highlights: [[1, 1], [1, 2]],
          active: [1, 2],
        },
        state: [
          { label: "dp[1][2]", value: "dp[1][0] (F) OR dp[0][2] (T) = T" },
          { label: "dp[1][3]", value: "F ('a' != 'b')" },
        ],
        callout: "dp[i-1][j] reuses the '*' to absorb one more matching letter.",
      },
      {
        title: 'Step 3: Fill row 2 (s[:2] = "ab") and return',
        explanation: 'At (2,3), p[2] = "b" matches s[1] = "b", so dp[2][3] = dp[1][2] = T. Return True!',
        grid: {
          label: "Completed DP table",
          rows: [
            ["T", "F", "T", "F"],
            ["F", "T", "T", "F"],
            ["F", "F", "F", "T"],
          ],
          highlights: [[2, 3]],
          active: [2, 3],
        },
        state: [
          { label: "dp[2][3]", value: "dp[1][2] = True" },
          { label: "Return", value: "True" },
        ],
        callout: "Each (i, j) cell is computed once -> O(m * n) time.",
      },
    ],
  },

  // #11: Container With Most Water
  11: {
    leetcodeId: 11,
    description:
      "You are given an integer array height of length n representing vertical lines on the x-axis. Find two lines that together with the x-axis form a container that holds the most water, and return the maximum amount of water.",
    examples: [
      {
        input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
        output: "49",
        explanation: "Lines at indices 1 (height 8) and 8 (height 7) hold min(8, 7) * (8 - 1) = 49.",
      },
      {
        input: "height = [1, 1]",
        output: "1",
        explanation: "Only one pair of lines exists: min(1, 1) * (1 - 0) = 1.",
      },
    ],
    constraints: [
      "n == height.length",
      "2 <= n <= 10^5",
      "0 <= height[i] <= 10^4",
    ],
    analogy: {
      title: "Two Floodgates Narrowing a Canal",
      story:
        "Picture placing two movable floodgates at the very ends of a canal to maximize trapped water. The water level is always capped by the shorter gate. If you move the taller gate inward, the canal gets narrower AND the water level still cannot rise above the shorter gate — guaranteed worse! The only way to possibly trap more water is to move the shorter gate inward in hopes of finding a taller wall.",
      mapping: [
        { concept: "left = 0, right = n - 1", realWorld: "Starting with maximum possible canal width" },
        { concept: "min(h[l], h[r]) * (r - l)", realWorld: "Water volume capped by the shorter floodgate" },
        { concept: "Move shorter pointer inward", realWorld: "Discarding the bottleneck gate since width only shrinks" },
      ],
    },
    simpleSolution: {
      title: "Brute Force (Every Pair of Lines)",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Compute the container area for every pair (i, j) and return the maximum.",
      code: `def maxArea(height: list[int]) -> int:
    best = 0
    n = len(height)
    for i in range(n):
        for j in range(i + 1, n):
            best = max(best, min(height[i], height[j]) * (j - i))
    return best`,
    },
    optimalSolution: {
      title: "Greedy Two Pointers (Shrink From Shorter Side)",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Start pointers at both ends. Record the current area, then advance whichever pointer has the smaller height, since keeping the shorter wall can never beat the current area as width decreases.",
      code: `def maxArea(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        best = max(best, min(height[l], height[r]) * (r - l))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start at widest span [0..4]",
        explanation: "For height = [1, 8, 6, 2, 7], area = min(1, 7) * 4 = 4. Left wall (1) is shorter, so advance L.",
        array: {
          label: "height",
          cells: [1, 8, 6, 2, 7],
          window: [0, 4],
          highlights: [0, 4],
          pointers: [
            { index: 0, label: "L (min)" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Area", value: "min(1, 7) * 4 = 4" },
          { label: "best", value: "4" },
        ],
        callout: "Moving R instead of L could never exceed height 1 and would lose width.",
      },
      {
        title: "Step 2: Advance L to index 1 (height 8)",
        explanation: "Now L=1 (8), R=4 (7). Area = min(8, 7) * 3 = 21. Right wall (7) is shorter, so move R left.",
        array: {
          label: "height",
          cells: [1, 8, 6, 2, 7],
          window: [1, 4],
          highlights: [1, 4],
          pointers: [
            { index: 1, label: "L" },
            { index: 4, label: "R (min)" },
          ],
        },
        state: [
          { label: "Area", value: "min(8, 7) * 3 = 21" },
          { label: "best", value: "21" },
        ],
        callout: "New peak container found: 21.",
      },
      {
        title: "Step 3: Narrow inward until L meets R",
        explanation: "R=3 (2) -> area 4; R=2 (6) -> area 6. Neither beats 21. Loop ends when L == R.",
        array: {
          label: "height",
          cells: [1, 8, 6, 2, 7],
          window: [1, 2],
          highlights: [1, 2],
          pointers: [
            { index: 1, label: "L" },
            { index: 2, label: "R" },
          ],
        },
        state: [
          { label: "Area", value: "min(8, 6) * 1 = 6" },
          { label: "Return", value: "21" },
        ],
        callout: "Pointers move inward n - 1 steps total -> O(n) time, O(1) space.",
      },
    ],
  },

  // #15: 3Sum
  15: {
    leetcodeId: 15,
    description:
      "Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that i, j, and k are distinct indices and nums[i] + nums[j] + nums[k] == 0. The solution set must not contain duplicate triplets.",
    examples: [
      {
        input: "nums = [-1, 0, 1, 2, -1, -4]",
        output: "[[-1, -1, 2], [-1, 0, 1]]",
        explanation: "The two distinct triplets summing to 0 are [-1, -1, 2] and [-1, 0, 1].",
      },
      {
        input: "nums = [0, 1, 1]",
        output: "[]",
        explanation: "The only possible triplet sums to 2, not 0.",
      },
    ],
    constraints: [
      "3 <= nums.length <= 3000",
      "-10^5 <= nums[i] <= 10^5",
    ],
    analogy: {
      title: "Balancing a Three-Weight Scale",
      story:
        "Imagine sorting a rack of positive and negative counterweights from lightest to heaviest. You place one anchor weight on the scale first. Now you need two remaining weights from the right side of the rack to cancel it out. Place one hand on the lightest remaining weight and the other on the heaviest: if the scale is too heavy, slide the right hand left; if too light, slide the left hand right. Skip identical weights so you never record the same combo twice.",
      mapping: [
        { concept: "nums.sort()", realWorld: "Arranging counterweights from lightest to heaviest" },
        { concept: "Fix i, two pointers l & r", realWorld: "Locking one anchor weight and squeezing two hands inward" },
        { concept: "Skip duplicate values", realWorld: "Ignoring identical weights to avoid repeat combinations" },
      ],
    },
    simpleSolution: {
      title: "Brute Force + Set Deduplication",
      language: "python",
      timeComplexity: "O(n^3)",
      spaceComplexity: "O(k)",
      intuition:
        "Check every triplet (i, j, k). Whenever the sum is 0, sort the triplet into a tuple and insert it into a set to eliminate duplicates.",
      code: `def threeSum(nums: list[int]) -> list[list[int]]:
    n = len(nums)
    seen = set()
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if nums[i] + nums[j] + nums[k] == 0:
                    seen.add(tuple(sorted((nums[i], nums[j], nums[k]))))
    return [list(t) for t in seen]`,
    },
    optimalSolution: {
      title: "Sort + Two Pointers With Duplicate Skipping",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Sort nums so two pointers can solve the inner 2Sum in O(n). Skip duplicate anchor values and duplicate left/right values after each match to guarantee unique triplets without a hash set.",
      code: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = []
    n = len(nums)

    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        l, r = i + 1, n - 1
        while l < r:
            total = nums[i] + nums[l] + nums[r]
            if total < 0:
                l += 1
            elif total > 0:
                r -= 1
            else:
                res.append([nums[i], nums[l], nums[r]])
                l += 1
                r -= 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
                while l < r and nums[r] == nums[r + 1]:
                    r -= 1
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort the array and fix anchor i = 0 (-4)",
        explanation: "Sorted nums = [-4, -1, -1, 0, 1, 2]. With i=0 (-4), even the largest pair (1+2) gives -1 < 0, so no triplet exists for -4.",
        array: {
          label: "Sorted nums",
          cells: [-4, -1, -1, 0, 1, 2],
          highlights: [0],
          pointers: [
            { index: 0, label: "i" },
            { index: 1, label: "L" },
            { index: 5, label: "R" },
          ],
        },
        state: [
          { label: "Sum", value: "-4 + (-1) + 2 = -3 < 0" },
          { label: "Action", value: "L moves right; no match for -4" },
        ],
        callout: "Sorting unlocks monotonic pointer moves and O(1) deduplication.",
      },
      {
        title: "Step 2: Fix anchor i = 1 (-1) -> first match",
        explanation: "With i=1 (-1), L=2 (-1), R=5 (2): sum = 0! Record [-1, -1, 2], then move both L and R inward.",
        array: {
          label: "Sorted nums",
          cells: [-4, -1, -1, 0, 1, 2],
          highlights: [1, 2, 5],
          pointers: [
            { index: 1, label: "i" },
            { index: 2, label: "L" },
            { index: 5, label: "R" },
          ],
        },
        state: [
          { label: "Sum", value: "-1 + (-1) + 2 = 0" },
          { label: "res", value: "[[-1, -1, 2]]" },
        ],
        callout: "Found valid triplet; advance L and R past duplicates.",
      },
      {
        title: "Step 3: Second match for i = 1 (-1)",
        explanation: "Now L=3 (0), R=4 (1): sum = -1 + 0 + 1 = 0! Record [-1, 0, 1].",
        array: {
          label: "Sorted nums",
          cells: [-4, -1, -1, 0, 1, 2],
          highlights: [1, 3, 4],
          pointers: [
            { index: 1, label: "i" },
            { index: 3, label: "L" },
            { index: 4, label: "R" },
          ],
        },
        state: [
          { label: "Sum", value: "-1 + 0 + 1 = 0" },
          { label: "res", value: "[[-1, -1, 2], [-1, 0, 1]]" },
        ],
        callout: "Next anchor i=2 is also -1, so skip it to prevent duplicates!",
      },
    ],
  },

  // #16: 3Sum Closest
  16: {
    leetcodeId: 16,
    description:
      "Given an integer array nums of length n and an integer target, find three integers in nums such that their sum is closest to target. Return the sum of the three integers. You may assume each input has exactly one solution.",
    examples: [
      {
        input: "nums = [-1, 2, 1, -4], target = 1",
        output: "2",
        explanation: "The sum closest to 1 is (-1) + 2 + 1 = 2.",
      },
      {
        input: "nums = [0, 0, 0], target = 1",
        output: "0",
        explanation: "The only possible triplet sum is 0.",
      },
    ],
    constraints: [
      "3 <= nums.length <= 500",
      "-1000 <= nums[i] <= 1000",
      "-10^4 <= target <= 10^4",
    ],
    analogy: {
      title: "Tuning Three Sliders to Hit a Target Frequency",
      story:
        "Imagine adjusting three sorted volume sliders to get as close as possible to a target decibel level. You lock the first slider, then place two fingers on the lowest and highest remaining sliders. Each time you check the total, you note if it's closer to the target than your best so far. If you're still too quiet, push the low finger up; if too loud, pull the high finger down.",
      mapping: [
        { concept: "abs(total - target) < abs(best - target)", realWorld: "Measuring how close the current sound is to the target" },
        { concept: "total < target -> l += 1", realWorld: "Too quiet: raise the lower slider" },
        { concept: "total > target -> r -= 1", realWorld: "Too loud: lower the upper slider" },
      ],
    },
    simpleSolution: {
      title: "Brute Force (All Triplets)",
      language: "python",
      timeComplexity: "O(n^3)",
      spaceComplexity: "O(1)",
      intuition:
        "Try every triplet (i, j, k) and update best whenever its distance to target is smaller.",
      code: `def threeSumClosest(nums: list[int], target: int) -> int:
    best = nums[0] + nums[1] + nums[2]
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                total = nums[i] + nums[j] + nums[k]
                if abs(total - target) < abs(best - target):
                    best = total
    return best`,
    },
    optimalSolution: {
      title: "Sort + Two Pointers",
      language: "python",
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      intuition:
        "Sort nums, fix index i, and steer pointers l and r toward target. Return immediately if total == target since distance 0 cannot be beaten.",
      code: `def threeSumClosest(nums: list[int], target: int) -> int:
    nums.sort()
    best = nums[0] + nums[1] + nums[2]
    n = len(nums)

    for i in range(n - 2):
        l, r = i + 1, n - 1
        while l < r:
            total = nums[i] + nums[l] + nums[r]
            if abs(total - target) < abs(best - target):
                best = total
            if total < target:
                l += 1
            elif total > target:
                r -= 1
            else:
                return total
    return best`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort nums and start with i = 0 (-4)",
        explanation: "Sorted nums = [-4, -1, 1, 2], target = 1. Triplet (-4, -1, 2) sums to -3 (distance 4). Sum < 1, so move L right.",
        array: {
          label: "Sorted nums (target = 1)",
          cells: [-4, -1, 1, 2],
          highlights: [0, 1, 3],
          pointers: [
            { index: 0, label: "i" },
            { index: 1, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "total", value: "-3 (dist 4)" },
          { label: "best", value: "-3" },
        ],
        callout: "Sum is below target -> increase L to raise the sum.",
      },
      {
        title: "Step 2: Advance L to index 2 (1)",
        explanation: "Triplet (-4, 1, 2) sums to -1 (distance 2). Closer than -3, so update best = -1.",
        array: {
          label: "Sorted nums (target = 1)",
          cells: [-4, -1, 1, 2],
          highlights: [0, 2, 3],
          pointers: [
            { index: 0, label: "i" },
            { index: 2, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "total", value: "-1 (dist 2)" },
          { label: "best", value: "-1" },
        ],
        callout: "Next L++ makes L == R, finishing anchor i = 0.",
      },
      {
        title: "Step 3: Move anchor to i = 1 (-1)",
        explanation: "Triplet (-1, 1, 2) sums to 2 (distance 1). Closer than -1, so best = 2. Return 2!",
        array: {
          label: "Sorted nums (target = 1)",
          cells: [-4, -1, 1, 2],
          highlights: [1, 2, 3],
          pointers: [
            { index: 1, label: "i" },
            { index: 2, label: "L" },
            { index: 3, label: "R" },
          ],
        },
        state: [
          { label: "total", value: "2 (dist 1)" },
          { label: "Return", value: "2" },
        ],
        callout: "O(n^2) total time instead of O(n^3) brute force.",
      },
    ],
  },

  // #17: Letter Combinations of a Phone Number
  17: {
    leetcodeId: 17,
    description:
      "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent on a classic telephone keypad. Return the answer in any order.",
    examples: [
      {
        input: 'digits = "23"',
        output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
        explanation: "'2' maps to a,b,c and '3' maps to d,e,f, giving 3 * 3 = 9 combinations.",
      },
      {
        input: 'digits = ""',
        output: "[]",
        explanation: "Empty input produces no combinations.",
      },
    ],
    constraints: [
      "0 <= digits.length <= 4",
      "digits[i] is a digit in the range ['2', '9'].",
    ],
    analogy: {
      title: "Building Every Possible Outfit From Drawers",
      story:
        "Each pressed digit is a dresser drawer containing 3 or 4 choices (e.g., digit '2' has shirts a, b, c; digit '3' has pants d, e, f). To list every possible outfit, you pick one item from drawer 1, walk to drawer 2 to try each option, snap a photo when you finish the last drawer, and then step back to swap your previous choice.",
      mapping: [
        { concept: "KEYPAD[digits[idx]]", realWorld: "The options available inside the current drawer" },
        { concept: "path (current letters)", realWorld: "The outfit assembled so far" },
        { concept: "path.pop() on backtrack", realWorld: "Putting an item back to try the next choice" },
      ],
    },
    simpleSolution: {
      title: "Iterative Cartesian Product (Expand Layer by Layer)",
      language: "python",
      timeComplexity: "O(4^n * n)",
      spaceComplexity: "O(4^n * n)",
      intuition:
        "Start with [''] and for each digit, replace the list with every existing prefix extended by each mapped letter.",
      code: `def letterCombinations(digits: str) -> list[str]:
    if not digits:
        return []
    pad = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    }
    res = [""]
    for d in digits:
        res = [prefix + ch for prefix in res for ch in pad[d]]
    return res`,
    },
    optimalSolution: {
      title: "DFS Backtracking (Shared Path Buffer)",
      language: "python",
      timeComplexity: "O(4^n * n)",
      spaceComplexity: "O(n)",
      intuition:
        "Use a single mutable character list path of max length n. At depth idx, try each letter for digits[idx], recurse, and pop — avoiding intermediate string-list copies.",
      code: `def letterCombinations(digits: str) -> list[str]:
    if not digits:
        return []
    pad = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    }
    res = []
    path = []

    def dfs(idx: int) -> None:
        if idx == len(digits):
            res.append("".join(path))
            return
        for ch in pad[digits[idx]]:
            path.append(ch)
            dfs(idx + 1)
            path.pop()

    dfs(0)
    return res`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Choose first letter for digit "2"',
        explanation: 'For digits = "23", start at root "" and branch into "a", "b", "c". DFS enters "a" first.',
        graph: {
          label: 'Backtracking tree for "23"',
          nodes: [
            { id: "r", label: '""', x: 160, y: 25 },
            { id: "a", label: "a", x: 70, y: 85, highlight: true },
            { id: "b", label: "b", x: 160, y: 85 },
            { id: "c", label: "c", x: 250, y: 85 },
          ],
          edges: [
            { from: "r", to: "a", directed: true },
            { from: "r", to: "b", directed: true },
            { from: "r", to: "c", directed: true },
          ],
        },
        state: [
          { label: "idx", value: "1" },
          { label: "path", value: '["a"]' },
        ],
        callout: "Depth equals the index in digits.",
      },
      {
        title: 'Step 2: Expand digit "3" under "a"',
        explanation: 'Try "d", "e", "f" under "a". Each leaf reaches idx == 2 and records "ad", "ae", "af".',
        graph: {
          label: 'Leaves under "a"',
          nodes: [
            { id: "a", label: "a", x: 160, y: 25, highlight: true },
            { id: "ad", label: "ad", x: 70, y: 95, highlight: true },
            { id: "ae", label: "ae", x: 160, y: 95, highlight: true },
            { id: "af", label: "af", x: 250, y: 95, highlight: true },
          ],
          edges: [
            { from: "a", to: "ad", directed: true },
            { from: "a", to: "ae", directed: true },
            { from: "a", to: "af", directed: true },
          ],
        },
        state: [
          { label: "path", value: '["a", "f"] -> pop' },
          { label: "res", value: '["ad", "ae", "af"]' },
        ],
        callout: "Popping restores path in O(1) before trying the next sibling.",
      },
      {
        title: 'Step 3: Backtrack to root and explore "b" and "c"',
        explanation: 'Pop "a", push "b" to collect "bd","be","bf", then "c" for "cd","ce","cf". Total = 9 strings.',
        graph: {
          label: "Remaining branches",
          nodes: [
            { id: "r", label: '""', x: 160, y: 25 },
            { id: "b", label: "b", x: 90, y: 85, highlight: true },
            { id: "c", label: "c", x: 230, y: 85, highlight: true },
            { id: "bd", label: "bd..bf", x: 90, y: 145 },
            { id: "cd", label: "cd..cf", x: 230, y: 145 },
          ],
          edges: [
            { from: "r", to: "b", directed: true },
            { from: "r", to: "c", directed: true },
            { from: "b", to: "bd", directed: true },
            { from: "c", to: "cd", directed: true },
          ],
        },
        state: [
          { label: "Total output", value: "9 combinations" },
          { label: "Aux space", value: "O(n) call stack" },
        ],
        callout: "Every digit multiplies combinations by 3 or 4 -> O(4^n * n) time.",
      },
    ],
  },

  // #18: 4Sum
  18: {
    leetcodeId: 18,
    description:
      "Given an array nums of n integers and an integer target, return all unique quadruplets [nums[a], nums[b], nums[c], nums[d]] with distinct indices such that their sum equals target.",
    examples: [
      {
        input: "nums = [1, 0, -1, 0, -2, 2], target = 0",
        output: "[[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]",
        explanation: "All three unique quadruplets sum to 0.",
      },
      {
        input: "nums = [2, 2, 2, 2, 2], target = 8",
        output: "[[2, 2, 2, 2]]",
        explanation: "Duplicates are skipped so [2, 2, 2, 2] is returned only once.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 200",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
    ],
    analogy: {
      title: "Peeling Onions Down to 2Sum",
      story:
        "Solving 4Sum directly feels tangled, just like trying to balance four weights at once. Instead, sort the weights and peel off one choice at a time: lock weight 1, lock weight 2, and now you're back in familiar 2Sum territory with two pointers squeezing inward. Even better, if the 4 smallest remaining weights already exceed the target, you can stop early!",
      mapping: [
        { concept: "Outer loops i and j", realWorld: "Locking the first two sorted weights" },
        { concept: "Inner two pointers l & r", realWorld: "Solving the remaining 2Sum in linear time" },
        { concept: "Skip duplicates at i, j, l, r", realWorld: "Never repeating an identical weight at the same slot" },
      ],
    },
    simpleSolution: {
      title: "Brute Force (Four Nested Loops + Set)",
      language: "python",
      timeComplexity: "O(n^4)",
      spaceComplexity: "O(k)",
      intuition:
        "Check every 4-tuple (a, b, c, d), sort matching quadruplets, and store them in a set to deduplicate.",
      code: `def fourSum(nums: list[int], target: int) -> list[list[int]]:
    n = len(nums)
    seen = set()
    for a in range(n):
        for b in range(a + 1, n):
            for c in range(b + 1, n):
                for d in range(c + 1, n):
                    if nums[a] + nums[b] + nums[c] + nums[d] == target:
                        seen.add(tuple(sorted((nums[a], nums[b], nums[c], nums[d]))))
    return [list(q) for q in seen]`,
    },
    optimalSolution: {
      title: "Sort + Two Loops + Two Pointers With Pruning",
      language: "python",
      timeComplexity: "O(n^3)",
      spaceComplexity: "O(1)",
      intuition:
        "Sort nums. Fix i and j while skipping duplicates and pruning impossible min/max sums, then use two pointers l and r to find pairs summing to target - nums[i] - nums[j].",
      code: `def fourSum(nums: list[int], target: int) -> list[list[int]]:
    nums.sort()
    n = len(nums)
    res = []

    for i in range(n - 3):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        if nums[i] + nums[i + 1] + nums[i + 2] + nums[i + 3] > target:
            break
        if nums[i] + nums[n - 3] + nums[n - 2] + nums[n - 1] < target:
            continue

        for j in range(i + 1, n - 2):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            l, r = j + 1, n - 1
            while l < r:
                total = nums[i] + nums[j] + nums[l] + nums[r]
                if total < target:
                    l += 1
                elif total > target:
                    r -= 1
                else:
                    res.append([nums[i], nums[j], nums[l], nums[r]])
                    l += 1
                    r -= 1
                    while l < r and nums[l] == nums[l - 1]:
                        l += 1
                    while l < r and nums[r] == nums[r + 1]:
                        r -= 1
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort and fix i = 0 (-2), j = 1 (-1)",
        explanation: "Sorted nums = [-2, -1, 0, 0, 1, 2]. With L=2 (0), R=5 (2): sum = -1 < 0, so advance L.",
        array: {
          label: "Sorted nums (target = 0)",
          cells: [-2, -1, 0, 0, 1, 2],
          highlights: [0, 1],
          pointers: [
            { index: 0, label: "i" },
            { index: 1, label: "j" },
            { index: 2, label: "L" },
            { index: 5, label: "R" },
          ],
        },
        state: [
          { label: "Sum", value: "-2 + (-1) + 0 + 2 = -1" },
          { label: "Action", value: "L moves right" },
        ],
        callout: "Same two-pointer engine as 3Sum, wrapped in one extra outer loop.",
      },
      {
        title: "Step 2: L reaches index 4 (1) -> first match",
        explanation: "Sum = -2 + (-1) + 1 + 2 = 0! Record [-2, -1, 1, 2].",
        array: {
          label: "Sorted nums (target = 0)",
          cells: [-2, -1, 0, 0, 1, 2],
          highlights: [0, 1, 4, 5],
          pointers: [
            { index: 0, label: "i" },
            { index: 1, label: "j" },
            { index: 4, label: "L" },
            { index: 5, label: "R" },
          ],
        },
        state: [
          { label: "Sum", value: "0 (match!)" },
          { label: "res", value: "[[-2, -1, 1, 2]]" },
        ],
        callout: "Next L++ crosses R, so advance j to index 2.",
      },
      {
        title: "Step 3: Fix i = 0 (-2), j = 2 (0) -> second match",
        explanation: "L=3 (0), R=5 (2) gives -2 + 0 + 0 + 2 = 0. Record [-2, 0, 0, 2]; later i=1, j=2 finds [-1, 0, 0, 1].",
        array: {
          label: "Sorted nums (target = 0)",
          cells: [-2, -1, 0, 0, 1, 2],
          highlights: [0, 2, 3, 5],
          pointers: [
            { index: 0, label: "i" },
            { index: 2, label: "j" },
            { index: 3, label: "L" },
            { index: 5, label: "R" },
          ],
        },
        state: [
          { label: "res", value: "3 unique quadruplets" },
          { label: "Time", value: "O(n^3)" },
        ],
        callout: "Duplicate checks on i, j, L, and R keep output deduplicated in O(1) space.",
      },
    ],
  },

  // #19: Remove Nth Node From End of List
  19: {
    leetcodeId: 19,
    description:
      "Given the head of a singly linked list, remove the nth node from the end of the list and return its head.",
    examples: [
      {
        input: "head = [1, 2, 3, 4, 5], n = 2",
        output: "[1, 2, 3, 5]",
        explanation: "The 2nd node from the end is 4; removing it leaves [1, 2, 3, 5].",
      },
      {
        input: "head = [1], n = 1",
        output: "[]",
        explanation: "Removing the only node leaves an empty list.",
      },
    ],
    constraints: [
      "The number of nodes in the list is sz.",
      "1 <= sz <= 30",
      "0 <= Node.val <= 100",
      "1 <= n <= sz",
    ],
    analogy: {
      title: "Two Runners Holding a Fixed-Length Rope",
      story:
        "Suppose you want to stop exactly n steps before the finish line of a dark tunnel whose length you don't know. Send a front runner n steps ahead while holding a taut rope. Now both runners walk at the same speed. The instant the front runner hits the wall at the end, the back runner is standing right in front of the nth node from the end!",
      mapping: [
        { concept: "dummy -> head", realWorld: "Starting one step behind the entrance so removing the head works cleanly" },
        { concept: "fast moves n steps first", realWorld: "Stretching the rope to exact length n" },
        { concept: "slow.next = slow.next.next", realWorld: "Bypassing the target node once fast reaches the end" },
      ],
    },
    simpleSolution: {
      title: "Two-Pass Length Count",
      language: "python",
      timeComplexity: "O(L)",
      spaceComplexity: "O(1)",
      intuition:
        "First pass counts total length L. Second pass walks L - n steps from a dummy node to unlink the target node.",
      code: `def removeNthFromEnd(head, n: int):
    length = 0
    curr = head
    while curr:
        length += 1
        curr = curr.next

    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(length - n):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next`,
    },
    optimalSolution: {
      title: "One-Pass Two Pointers (Fixed Gap n)",
      language: "python",
      timeComplexity: "O(L)",
      spaceComplexity: "O(1)",
      intuition:
        "Start both slow and fast at dummy. Advance fast by n steps, then advance both together until fast.next is None. Now slow is right before the node to delete.",
      code: `def removeNthFromEnd(head, n: int):
    dummy = ListNode(0, head)
    slow = fast = dummy

    for _ in range(n):
        fast = fast.next

    while fast.next:
        slow = slow.next
        fast = fast.next

    slow.next = slow.next.next
    return dummy.next`,
    },
    diagramSteps: [
      {
        title: "Step 1: Create gap of n = 2 from dummy",
        explanation: "For [1,2,3,4,5], n = 2: slow starts at D (dummy), fast advances 2 steps to node 2.",
        graph: {
          label: "Initial gap = 2",
          nodes: [
            { id: "d", label: "D (S)", x: 35, y: 60, highlight: true },
            { id: "1", label: "1", x: 95, y: 60 },
            { id: "2", label: "2 (F)", x: 155, y: 60, highlight: true },
            { id: "3", label: "3", x: 215, y: 60 },
            { id: "4", label: "4", x: 275, y: 60 },
            { id: "5", label: "5", x: 335, y: 60 },
          ],
          edges: [
            { from: "d", to: "1", directed: true },
            { from: "1", to: "2", directed: true },
            { from: "2", to: "3", directed: true },
            { from: "3", to: "4", directed: true },
            { from: "4", to: "5", directed: true },
          ],
        },
        state: [
          { label: "slow", value: "D" },
          { label: "fast", value: "2" },
        ],
        callout: "Dummy node handles deleting the head (when n == length) without special cases.",
      },
      {
        title: "Step 2: Advance both until fast reaches tail",
        explanation: "Move slow and fast together 3 times. Fast stops at 5 (fast.next is None), so slow lands at 3.",
        graph: {
          label: "Fast at tail, slow before target",
          nodes: [
            { id: "d", label: "D", x: 35, y: 60 },
            { id: "1", label: "1", x: 95, y: 60 },
            { id: "2", label: "2", x: 155, y: 60 },
            { id: "3", label: "3 (S)", x: 215, y: 60, highlight: true },
            { id: "4", label: "4", x: 275, y: 60 },
            { id: "5", label: "5 (F)", x: 335, y: 60, highlight: true },
          ],
          edges: [
            { from: "d", to: "1", directed: true },
            { from: "1", to: "2", directed: true },
            { from: "2", to: "3", directed: true },
            { from: "3", to: "4", directed: true },
            { from: "4", to: "5", directed: true },
          ],
        },
        state: [
          { label: "slow", value: "3" },
          { label: "target", value: "slow.next = 4" },
        ],
        callout: "slow sits immediately before the 2nd node from the end.",
      },
      {
        title: "Step 3: Unlink node 4 and return dummy.next",
        explanation: "Set slow.next = slow.next.next so 3 points directly to 5. Return [1, 2, 3, 5].",
        graph: {
          label: "Node 4 bypassed",
          nodes: [
            { id: "1", label: "1", x: 50, y: 60 },
            { id: "2", label: "2", x: 120, y: 60 },
            { id: "3", label: "3", x: 190, y: 60, highlight: true },
            { id: "5", label: "5", x: 260, y: 60, highlight: true },
          ],
          edges: [
            { from: "1", to: "2", directed: true },
            { from: "2", to: "3", directed: true },
            { from: "3", to: "5", directed: true },
          ],
        },
        state: [
          { label: "Return", value: "[1, 2, 3, 5]" },
          { label: "Passes", value: "1 pass, O(1) space" },
        ],
        callout: "Single traversal with constant extra memory.",
      },
    ],
  },

  // #21: Merge Two Sorted Lists
  21: {
    leetcodeId: 21,
    description:
      "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list by splicing together the nodes of the first two lists, and return the head of the merged linked list.",
    examples: [
      {
        input: "list1 = [1, 2, 4], list2 = [1, 3, 4]",
        output: "[1, 1, 2, 3, 4, 4]",
        explanation: "Nodes are woven together in non-decreasing order.",
      },
      {
        input: "list1 = [], list2 = [0]",
        output: "[0]",
        explanation: "Merging an empty list with [0] returns [0].",
      },
    ],
    constraints: [
      "The number of nodes in both lists is in the range [0, 50].",
      "-100 <= Node.val <= 100",
      "Both list1 and list2 are sorted in non-decreasing order.",
    ],
    analogy: {
      title: "Zipping Two Sorted Decks of Cards",
      story:
        "Hold two face-up decks of cards, each already sorted from lowest to highest. Compare only the two top cards, take the smaller card onto your output pile, and repeat. The moment one deck runs out, you don't need to deal one by one anymore — just drop the entire remaining stack onto the output pile.",
      mapping: [
        { concept: "dummy + tail pointer", realWorld: "The growing output pile where the next smallest card lands" },
        { concept: "list1.val <= list2.val", realWorld: "Comparing only the top two exposed cards" },
        { concept: "tail.next = list1 or list2", realWorld: "Dropping the leftover sorted deck on top at the end" },
      ],
    },
    simpleSolution: {
      title: "Recursive Merge",
      language: "python",
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(m + n)",
      intuition:
        "Pick the smaller head between list1 and list2, recursively merge its .next with the other list, and return the chosen head.",
      code: `def mergeTwoLists(list1, list2):
    if not list1 or not list2:
        return list1 or list2
    if list1.val <= list2.val:
        list1.next = mergeTwoLists(list1.next, list2)
        return list1
    list2.next = mergeTwoLists(list1, list2.next)
    return list2`,
    },
    optimalSolution: {
      title: "Iterative Dummy-Head Splice",
      language: "python",
      timeComplexity: "O(m + n)",
      spaceComplexity: "O(1)",
      intuition:
        "Maintain a dummy head and a tail pointer. Repeatedly attach the smaller front node to tail.next and advance that pointer, then attach whichever list remains.",
      code: `def mergeTwoLists(list1, list2):
    dummy = ListNode(0)
    tail = dummy

    while list1 and list2:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next

    tail.next = list1 or list2
    return dummy.next`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compare heads 1 and 2",
        explanation: "For list1 = [1, 4], list2 = [2, 3]: 1 <= 2, so attach 1 to tail and advance list1.",
        graph: {
          label: "Pick 1 from list1",
          nodes: [
            { id: "d", label: "D", x: 40, y: 65 },
            { id: "a1", label: "1", x: 110, y: 35, highlight: true },
            { id: "a2", label: "4", x: 190, y: 35 },
            { id: "b1", label: "2", x: 110, y: 95 },
            { id: "b2", label: "3", x: 190, y: 95 },
          ],
          edges: [
            { from: "d", to: "a1", directed: true },
            { from: "a1", to: "a2", directed: true },
            { from: "b1", to: "b2", directed: true },
          ],
        },
        state: [
          { label: "Merged", value: "[1]" },
          { label: "Fronts", value: "list1=4, list2=2" },
        ],
        callout: "Only the two front pointers are ever compared.",
      },
      {
        title: "Step 2: Pick 2, then 3 from list2",
        explanation: "2 < 4 so attach 2; next 3 < 4 so attach 3. Now list2 is exhausted (None).",
        graph: {
          label: "Splice 2 and 3 onto tail",
          nodes: [
            { id: "a1", label: "1", x: 45, y: 60 },
            { id: "b1", label: "2", x: 115, y: 60, highlight: true },
            { id: "b2", label: "3", x: 185, y: 60, highlight: true },
            { id: "a2", label: "4", x: 265, y: 35 },
          ],
          edges: [
            { from: "a1", to: "b1", directed: true },
            { from: "b1", to: "b2", directed: true },
          ],
        },
        state: [
          { label: "Merged", value: "[1, 2, 3]" },
          { label: "Fronts", value: "list1=4, list2=None" },
        ],
        callout: "Loop exits as soon as either list becomes empty.",
      },
      {
        title: "Step 3: Attach remaining list in O(1)",
        explanation: "Set tail.next = list1 (node 4). Return dummy.next -> [1, 2, 3, 4].",
        graph: {
          label: "Final merged list",
          nodes: [
            { id: "a1", label: "1", x: 50, y: 60 },
            { id: "b1", label: "2", x: 120, y: 60 },
            { id: "b2", label: "3", x: 190, y: 60 },
            { id: "a2", label: "4", x: 260, y: 60, highlight: true },
          ],
          edges: [
            { from: "a1", to: "b1", directed: true },
            { from: "b1", to: "b2", directed: true },
            { from: "b2", to: "a2", directed: true },
          ],
        },
        state: [
          { label: "Return", value: "[1, 2, 3, 4]" },
          { label: "Space", value: "O(1) in-place splice" },
        ],
        callout: "Zero new list nodes allocated; just rewires existing pointers.",
      },
    ],
  },

  // #22: Generate Parentheses
  22: {
    leetcodeId: 22,
    description:
      "Given n pairs of parentheses, write a function to generate all combinations of well-formed (balanced) parentheses.",
    examples: [
      {
        input: "n = 3",
        output: '["((()))","(()())","(())()","()(())","()()()"]',
        explanation: "There are 5 valid balanced parenthesis strings of length 6.",
      },
      {
        input: "n = 1",
        output: '["()"]',
        explanation: "With 1 pair, only '()' is valid.",
      },
    ],
    constraints: [
      "1 <= n <= 8",
    ],
    analogy: {
      title: "Opening and Closing Boxes on a Conveyor Belt",
      story:
        "You have n cardboard boxes to open '(' and n lids to close ')'. Two simple factory rules keep the line valid: you can open a new box anytime you still have unopened boxes left (open < n), and you can only close a box if there is currently an open box waiting for a lid (close < open). By obeying these two rules at every step, you never waste time building invalid sequences.",
      mapping: [
        { concept: "if open_cnt < n: add '('", realWorld: "Opening another box while unopened boxes remain" },
        { concept: "if close_cnt < open_cnt: add ')'", realWorld: "Closing a lid only when an open box is waiting" },
        { concept: "len(path) == 2 * n", realWorld: "All n boxes opened and safely closed" },
      ],
    },
    simpleSolution: {
      title: "Brute Force (Generate All 2^(2n) Strings & Filter)",
      language: "python",
      timeComplexity: "O(2^(2n) * n)",
      spaceComplexity: "O(n)",
      intuition:
        "Generate every possible string of '(' and ')' of length 2n, then check if its running balance never goes negative and ends at 0.",
      code: `def generateParenthesis(n: int) -> list[str]:
    res = []

    def is_valid(s: list[str]) -> bool:
        bal = 0
        for ch in s:
            bal += 1 if ch == "(" else -1
            if bal < 0:
                return False
        return bal == 0

    def dfs(path: list[str]) -> None:
        if len(path) == 2 * n:
            if is_valid(path):
                res.append("".join(path))
            return
        for ch in ("(", ")"):
            path.append(ch)
            dfs(path)
            path.pop()

    dfs([])
    return res`,
    },
    optimalSolution: {
      title: "Pruned Backtracking (Track Open & Close Counts)",
      language: "python",
      timeComplexity: "O(4^n / sqrt(n))",
      spaceComplexity: "O(n)",
      intuition:
        "Only branch on '(' when open_cnt < n and on ')' when close_cnt < open_cnt. Every leaf reached is guaranteed to be valid, generating exactly the Catalan number C_n of strings.",
      code: `def generateParenthesis(n: int) -> list[str]:
    res = []
    path = []

    def dfs(open_cnt: int, close_cnt: int) -> None:
        if len(path) == 2 * n:
            res.append("".join(path))
            return
        if open_cnt < n:
            path.append("(")
            dfs(open_cnt + 1, close_cnt)
            path.pop()
        if close_cnt < open_cnt:
            path.append(")")
            dfs(open_cnt, close_cnt + 1)
            path.pop()

    dfs(0, 0)
    return res`,
    },
    diagramSteps: [
      {
        title: 'Step 1: Must start with "(" (n = 2)',
        explanation: 'At (open=0, close=0), close < open is False, so ")" is pruned immediately. Only "(" is allowed.',
        graph: {
          label: "Pruned decision tree (n = 2)",
          nodes: [
            { id: "r", label: '""', x: 160, y: 25 },
            { id: "o1", label: "(", x: 160, y: 85, highlight: true },
          ],
          edges: [{ from: "r", to: "o1", label: "open<2", directed: true }],
        },
        state: [
          { label: "open / close", value: "1 / 0" },
          { label: "Next choices", value: "'(' or ')'" },
        ],
        callout: "Invalid prefixes like ')' are never even explored.",
      },
      {
        title: 'Step 2: Branch into "((" and "()"',
        explanation: 'From "(", both open < 2 and close < open hold. Left branch goes to "((" (open=2); right branch goes to "()" (open=1, close=1).',
        graph: {
          label: "Two valid depth-2 prefixes",
          nodes: [
            { id: "o1", label: "(", x: 160, y: 25 },
            { id: "oo", label: "((", x: 90, y: 90, highlight: true },
            { id: "oc", label: "()", x: 230, y: 90, highlight: true },
          ],
          edges: [
            { from: "o1", to: "oo", label: "(", directed: true },
            { from: "o1", to: "oc", label: ")", directed: true },
          ],
        },
        state: [
          { label: '"((" state', value: "open=2, close=0 (only ')' left)" },
          { label: '"()" state', value: "open=1, close=1 (only '(' left)" },
        ],
        callout: "Constraints force the remaining moves cleanly.",
      },
      {
        title: "Step 3: Reach valid leaves and return",
        explanation: '"((" closes twice -> "(())". "()" must open then close -> "()()". Return ["(())", "()()"].',
        graph: {
          label: "Completed leaves for n = 2",
          nodes: [
            { id: "oo", label: "((", x: 90, y: 30 },
            { id: "oc", label: "()", x: 230, y: 30 },
            { id: "l1", label: "(())", x: 90, y: 105, highlight: true },
            { id: "l2", label: "()()", x: 230, y: 105, highlight: true },
          ],
          edges: [
            { from: "oo", to: "l1", label: "))", directed: true },
            { from: "oc", to: "l2", label: "()", directed: true },
          ],
        },
        state: [
          { label: "Return", value: '["(())", "()()"]' },
          { label: "Count", value: "Catalan C_2 = 2" },
        ],
        callout: "Zero wasted leaves -> optimal Catalan complexity.",
      },
    ],
  },

  // #23: Merge k Sorted Lists
  23: {
    leetcodeId: 23,
    description:
      "You are given an array of k linked lists, each sorted in ascending order. Merge all k linked lists into one sorted linked list and return it.",
    examples: [
      {
        input: "lists = [[1, 4, 5], [1, 3, 4], [2, 6]]",
        output: "[1, 1, 2, 3, 4, 4, 5, 6]",
        explanation: "All nodes from the 3 sorted lists are merged into a single ascending list.",
      },
      {
        input: "lists = []",
        output: "[]",
        explanation: "Empty input returns an empty linked list.",
      },
    ],
    constraints: [
      "k == lists.length",
      "0 <= k <= 10^4",
      "0 <= lists[i].length <= 500",
      "-10^4 <= lists[i][j] <= 10^4",
      "Total number of nodes across all lists will not exceed 10^4.",
    ],
    analogy: {
      title: "A Tournament Podium for k Sorted Queues",
      story:
        "Imagine k lines of people already sorted by height, merging into one single-file line. Instead of walking down all k lines to find the shortest person every single time, put the front person of each line onto a small min-heap podium of size k. Pop the shortest person off the podium, append them to the merged line, and invite the next person from their line onto the podium.",
      mapping: [
        { concept: "min-heap of size <= k", realWorld: "Podium holding only the current front person from each line" },
        { concept: "heappop -> attach to tail", realWorld: "Selecting the globally smallest front node in O(log k)" },
        { concept: "heappush(node.next)", realWorld: "Inviting the next person from the popped line onto the podium" },
      ],
    },
    simpleSolution: {
      title: "Collect All Values, Sort, and Rebuild",
      language: "python",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      intuition:
        "Read all N node values into a Python list, sort them in O(N log N), and build a new linked list from the sorted values.",
      code: `def mergeKLists(lists):
    vals = []
    for head in lists:
        while head:
            vals.append(head.val)
            head = head.next
    vals.sort()
    dummy = ListNode(0)
    tail = dummy
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`,
    },
    optimalSolution: {
      title: "Min-Heap Over List Heads",
      language: "python",
      timeComplexity: "O(N log k)",
      spaceComplexity: "O(k)",
      intuition:
        "Push (node.val, list_index, node) for each non-empty head into a min-heap. The tie-breaker index prevents Python from comparing ListNode objects directly. Pop the smallest node, append it, and push its .next if present.",
      code: `import heapq

def mergeKLists(lists):
    heap = []
    for idx, head in enumerate(lists):
        if head:
            heapq.heappush(heap, (head.val, idx, head))

    dummy = ListNode(0)
    tail = dummy

    while heap:
        _, idx, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(heap, (node.next.val, idx, node.next))

    return dummy.next`,
    },
    diagramSteps: [
      {
        title: "Step 1: Seed min-heap with the k list heads",
        explanation: "For [[1,4], [1,3], [2,6]], push (1,L0), (1,L1), (2,L2) into the min-heap.",
        array: {
          label: "Min-Heap (size k = 3)",
          cells: ["1 (L0)", "1 (L1)", "2 (L2)"],
          highlights: [0],
          pointers: [{ index: 0, label: "min" }],
        },
        state: [
          { label: "Merged", value: "[]" },
          { label: "Heap size", value: "3" },
        ],
        callout: "Heap holds at most one active node per list -> O(k) space.",
      },
      {
        title: "Step 2: Pop 1 (L0) and push its successor 4 (L0)",
        explanation: "Attach 1 to merged list. Since L0 has next=4, push (4,L0). Heap re-sifts so 1 (L1) is now min.",
        array: {
          label: "Min-Heap after pop + push",
          cells: ["1 (L1)", "2 (L2)", "4 (L0)"],
          highlights: [0],
          pointers: [{ index: 0, label: "min" }],
        },
        state: [
          { label: "Merged", value: "[1]" },
          { label: "Pushed", value: "4 (L0)" },
        ],
        callout: "Each pop/push takes only O(log k) time.",
      },
      {
        title: "Step 3: Pop 1 (L1) -> push 3, then pop 2 (L2) -> push 6",
        explanation: "Continue popping the minimum and advancing that list until the heap empties.",
        array: {
          label: "Min-Heap mid-merge",
          cells: ["3 (L1)", "4 (L0)", "6 (L2)"],
          highlights: [0],
          pointers: [{ index: 0, label: "min" }],
        },
        state: [
          { label: "Merged", value: "[1, 1, 2]" },
          { label: "Final result", value: "[1, 1, 2, 3, 4, 6]" },
        ],
        callout: "N total nodes * O(log k) per node -> O(N log k) time.",
      },
    ],
  },

  // #24: Swap Nodes in Pairs
  24: {
    leetcodeId: 24,
    description:
      "Given a linked list, swap every two adjacent nodes and return its head. You must solve the problem without modifying the values in the list's nodes (only nodes themselves may be changed).",
    examples: [
      {
        input: "head = [1, 2, 3, 4]",
        output: "[2, 1, 4, 3]",
        explanation: "Pair (1,2) becomes (2,1) and pair (3,4) becomes (4,3).",
      },
      {
        input: "head = [1, 2, 3]",
        output: "[2, 1, 3]",
        explanation: "Pair (1,2) swaps to (2,1); the single leftover node 3 stays in place.",
      },
    ],
    constraints: [
      "The number of nodes in the list is in the range [0, 100].",
      "0 <= Node.val <= 100",
    ],
    analogy: {
      title: "Dancing Partners Switching Places in a Conga Line",
      story:
        "Picture a conga line where every adjacent pair (first, second) must swap places while keeping the chain connected. The person right before the pair (prev) lets go of first and grabs second; first grabs whoever stands after second; second grabs first. Then prev steps forward to first (now the back of the swapped pair) and repeats for the next couple.",
      mapping: [
        { concept: "prev (starts at dummy)", realWorld: "The anchor person standing right before the current pair" },
        { concept: "prev->second, first->nextPair, second->first", realWorld: "The 3 hand-off rewiring moves for one swap" },
        { concept: "prev = first", realWorld: "Advancing the anchor to the tail of the just-swapped pair" },
      ],
    },
    simpleSolution: {
      title: "Recursive Pair Swap",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "If fewer than 2 nodes remain, return head. Otherwise swap the first two nodes and set first.next to the recursively swapped remainder.",
      code: `def swapPairs(head):
    if not head or not head.next:
        return head
    first, second = head, head.next
    first.next = swapPairs(second.next)
    second.next = first
    return second`,
    },
    optimalSolution: {
      title: "Iterative Dummy-Head Pointer Rewiring",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Use a dummy node before head. While prev.next and prev.next.next exist, rewire the 3 pointers around (first, second) and advance prev to first.",
      code: `def swapPairs(head):
    dummy = ListNode(0, head)
    prev = dummy

    while prev.next and prev.next.next:
        first = prev.next
        second = first.next

        first.next = second.next
        second.next = first
        prev.next = second

        prev = first

    return dummy.next`,
    },
    diagramSteps: [
      {
        title: "Step 1: Identify first pair (1, 2) after dummy",
        explanation: "prev = D, first = 1, second = 2. Next pair starts at 3.",
        graph: {
          label: "Before first swap",
          nodes: [
            { id: "d", label: "D (prev)", x: 40, y: 60 },
            { id: "1", label: "1 (a)", x: 115, y: 60, highlight: true },
            { id: "2", label: "2 (b)", x: 190, y: 60, highlight: true },
            { id: "3", label: "3", x: 265, y: 60 },
            { id: "4", label: "4", x: 330, y: 60 },
          ],
          edges: [
            { from: "d", to: "1", directed: true },
            { from: "1", to: "2", directed: true },
            { from: "2", to: "3", directed: true },
            { from: "3", to: "4", directed: true },
          ],
        },
        state: [
          { label: "prev", value: "D" },
          { label: "pair", value: "(1, 2)" },
        ],
        callout: "Always save first and second before modifying any .next link.",
      },
      {
        title: "Step 2: Rewire 3 links for (1, 2) and advance prev",
        explanation: "1 -> 3, 2 -> 1, D -> 2. Now list is D -> 2 -> 1 -> 3 -> 4, and prev moves to 1.",
        graph: {
          label: "After swapping (1, 2)",
          nodes: [
            { id: "d", label: "D", x: 40, y: 60 },
            { id: "2", label: "2", x: 110, y: 60 },
            { id: "1", label: "1 (prev)", x: 185, y: 60, highlight: true },
            { id: "3", label: "3 (a)", x: 260, y: 60, highlight: true },
            { id: "4", label: "4 (b)", x: 330, y: 60, highlight: true },
          ],
          edges: [
            { from: "d", to: "2", directed: true },
            { from: "2", to: "1", directed: true },
            { from: "1", to: "3", directed: true },
            { from: "3", to: "4", directed: true },
          ],
        },
        state: [
          { label: "prev", value: "1" },
          { label: "next pair", value: "(3, 4)" },
        ],
        callout: "first (1) is now the tail of the swapped pair, making it the new prev.",
      },
      {
        title: "Step 3: Swap (3, 4) and finish",
        explanation: "Rewire 3 -> None, 4 -> 3, 1 -> 4. prev moves to 3; prev.next is None -> return [2, 1, 4, 3].",
        graph: {
          label: "Final swapped list",
          nodes: [
            { id: "2", label: "2", x: 55, y: 60 },
            { id: "1", label: "1", x: 130, y: 60 },
            { id: "4", label: "4", x: 205, y: 60, highlight: true },
            { id: "3", label: "3", x: 280, y: 60, highlight: true },
          ],
          edges: [
            { from: "2", to: "1", directed: true },
            { from: "1", to: "4", directed: true },
            { from: "4", to: "3", directed: true },
          ],
        },
        state: [
          { label: "Return", value: "[2, 1, 4, 3]" },
          { label: "Space", value: "O(1)" },
        ],
        callout: "Every node visited once with constant extra pointers.",
      },
    ],
  },

  // #25: Reverse Nodes in k-Group
  25: {
    leetcodeId: 25,
    description:
      "Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list. If the number of nodes is not a multiple of k, leave the remaining nodes at the end in their original order.",
    examples: [
      {
        input: "head = [1, 2, 3, 4, 5], k = 2",
        output: "[2, 1, 4, 3, 5]",
        explanation: "Groups [1,2] and [3,4] are reversed; the leftover [5] has fewer than 2 nodes so it stays unchanged.",
      },
      {
        input: "head = [1, 2, 3, 4, 5], k = 3",
        output: "[3, 2, 1, 4, 5]",
        explanation: "Group [1,2,3] becomes [3,2,1]; remaining [4,5] has length 2 < 3 so it stays as-is.",
      },
    ],
    constraints: [
      "The number of nodes in the list is n.",
      "1 <= k <= n <= 5000",
      "0 <= Node.val <= 1000",
    ],
    analogy: {
      title: "Flipping Train Cars in Fixed-Size Turntables",
      story:
        "Imagine a train where a turntable can only rotate if a full batch of k cars rolls onto it. Before flipping, the station master walks k cars ahead to confirm a full group exists. If yes, disconnect the group, reverse those k cars in place so the old head becomes the new tail, reconnect both ends, and move the station master to that new tail. If fewer than k cars remain, leave them untouched.",
      mapping: [
        { concept: "Walk k steps to find kth", realWorld: "Checking that a full batch of k cars exists before flipping" },
        { concept: "In-place reverse [group_start..kth]", realWorld: "Rotating the k cars on the turntable" },
        { concept: "group_prev = old_head", realWorld: "Moving the anchor to the new tail to stitch the next group" },
      ],
    },
    simpleSolution: {
      title: "Collect Nodes in Array, Reverse Slices, Re-link",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      intuition:
        "Store all node references in a list, reverse every full chunk of size k with slicing, and re-link the .next pointers.",
      code: `def reverseKGroup(head, k: int):
    nodes = []
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.next

    for i in range(0, len(nodes) - k + 1, k):
        nodes[i:i + k] = reversed(nodes[i:i + k])

    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if nodes:
        nodes[-1].next = None
    return nodes[0] if nodes else None`,
    },
    optimalSolution: {
      title: "In-Place Group-by-Group Reversal",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Use a dummy node and group_prev. For each group, advance kth by k steps; if None, stop. Reverse the k nodes in place by initializing prev = kth.next so the reversed tail automatically connects to the next group, then stitch group_prev.next = kth.",
      code: `def reverseKGroup(head, k: int):
    dummy = ListNode(0, head)
    group_prev = dummy

    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if not kth:
                return dummy.next

        group_next = kth.next
        prev, curr = group_next, group_prev.next
        while curr != group_next:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt

        old_head = group_prev.next
        group_prev.next = kth
        group_prev = old_head`,
    },
    diagramSteps: [
      {
        title: "Step 1: Verify first full group of k = 3",
        explanation: "For [1,2,3,4,5], k = 3: walk 3 steps from dummy -> kth = 3, group_next = 4.",
        graph: {
          label: "Identify group [1, 2, 3]",
          nodes: [
            { id: "d", label: "D (gp)", x: 35, y: 60 },
            { id: "1", label: "1", x: 95, y: 60, highlight: true },
            { id: "2", label: "2", x: 155, y: 60, highlight: true },
            { id: "3", label: "3 (kth)", x: 215, y: 60, highlight: true },
            { id: "4", label: "4 (gn)", x: 280, y: 60 },
            { id: "5", label: "5", x: 340, y: 60 },
          ],
          edges: [
            { from: "d", to: "1", directed: true },
            { from: "1", to: "2", directed: true },
            { from: "2", to: "3", directed: true },
            { from: "3", to: "4", directed: true },
            { from: "4", to: "5", directed: true },
          ],
        },
        state: [
          { label: "kth", value: "3" },
          { label: "group_next", value: "4" },
        ],
        callout: "Checking kth first avoids reversing an incomplete trailing group.",
      },
      {
        title: "Step 2: Reverse [1, 2, 3] pointing tail to 4",
        explanation: "Initialize prev = 4 so 1.next = 4, 2.next = 1, 3.next = 2. Stitch D.next = 3 and move group_prev = 1.",
        graph: {
          label: "Group 1 reversed & stitched",
          nodes: [
            { id: "d", label: "D", x: 35, y: 60 },
            { id: "3", label: "3", x: 95, y: 60, highlight: true },
            { id: "2", label: "2", x: 155, y: 60, highlight: true },
            { id: "1", label: "1 (gp)", x: 215, y: 60, highlight: true },
            { id: "4", label: "4", x: 280, y: 60 },
            { id: "5", label: "5", x: 340, y: 60 },
          ],
          edges: [
            { from: "d", to: "3", directed: true },
            { from: "3", to: "2", directed: true },
            { from: "2", to: "1", directed: true },
            { from: "1", to: "4", directed: true },
            { from: "4", to: "5", directed: true },
          ],
        },
        state: [
          { label: "group_prev", value: "1 (old head)" },
          { label: "Prefix", value: "[3, 2, 1]" },
        ],
        callout: "Setting prev = group_next stitches the reversed tail in one shot.",
      },
      {
        title: "Step 3: Remaining [4, 5] has < 3 nodes -> stop",
        explanation: "Walking 3 steps from node 1 hits None on step 3. Leave [4, 5] untouched and return [3, 2, 1, 4, 5].",
        graph: {
          label: "Final list",
          nodes: [
            { id: "3", label: "3", x: 50, y: 60 },
            { id: "2", label: "2", x: 115, y: 60 },
            { id: "1", label: "1", x: 180, y: 60 },
            { id: "4", label: "4", x: 245, y: 60, highlight: true },
            { id: "5", label: "5", x: 310, y: 60, highlight: true },
          ],
          edges: [
            { from: "3", to: "2", directed: true },
            { from: "2", to: "1", directed: true },
            { from: "1", to: "4", directed: true },
            { from: "4", to: "5", directed: true },
          ],
        },
        state: [
          { label: "Return", value: "[3, 2, 1, 4, 5]" },
          { label: "Complexity", value: "O(n) time, O(1) space" },
        ],
        callout: "Each node is visited at most twice (once to measure, once to reverse).",
      },
    ],
  },

  // #33: Search in Rotated Sorted Array
  33: {
    leetcodeId: 33,
    description:
      "There is an integer array nums sorted in ascending order with distinct values, possibly rotated at an unknown pivot index. Given nums and an integer target, return the index of target if it is in nums, or -1 otherwise. You must write an algorithm with O(log n) runtime complexity.",
    examples: [
      {
        input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
        output: "4",
        explanation: "0 is located at index 4.",
      },
      {
        input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 3",
        output: "-1",
        explanation: "3 does not appear in nums.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 5000",
      "-10^4 <= nums[i] <= 10^4",
      "All values of nums are unique.",
      "nums is an ascending array that is possibly rotated.",
    ],
    analogy: {
      title: "Finding a Page in a Split & Swapped Dictionary",
      story:
        "Suppose someone tore a dictionary in half (say M-Z then A-L) and stacked the halves swapped. If you open to the middle page, at least ONE of the two halves (left side or right side) is still completely in normal alphabetical order! Check if your target word falls inside that clean sorted half; if yes, search there — if not, discard it and search the other half.",
      mapping: [
        { concept: "nums[l] <= nums[mid]", realWorld: "Confirming the left half is cleanly sorted without the seam" },
        { concept: "nums[l] <= target < nums[mid]", realWorld: "Checking whether the target lies inside the clean half" },
        { concept: "Halve [l..r] every step", realWorld: "Throwing away half the pages on every lookup" },
      ],
    },
    simpleSolution: {
      title: "Linear Scan",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Scan every element until target is found, ignoring the sorted-and-rotated structure.",
      code: `def search(nums: list[int], target: int) -> int:
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1`,
    },
    optimalSolution: {
      title: "One-Pass Modified Binary Search",
      language: "python",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      intuition:
        "At each mid, either [l..mid] or [mid..r] is strictly sorted. Check which half is sorted, test if target lies in its range, and shrink [l..r] accordingly.",
      code: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target:
            return mid
        if nums[l] <= nums[mid]:
            if nums[l] <= target < nums[mid]:
                r = mid - 1
            else:
                l = mid + 1
        else:
            if nums[mid] < target <= nums[r]:
                l = mid + 1
            else:
                r = mid - 1
    return -1`,
    },
    diagramSteps: [
      {
        title: "Step 1: Check mid = 3 (value 7)",
        explanation: "nums = [4,5,6,7,0,1,2], target = 0. Left half [4..7] is sorted (4 <= 7), but 0 is NOT in [4, 7), so move L = mid + 1 = 4.",
        array: {
          label: "nums (target = 0)",
          cells: [4, 5, 6, 7, 0, 1, 2],
          window: [0, 6],
          highlights: [0, 1, 2, 3],
          pointers: [
            { index: 0, label: "L" },
            { index: 3, label: "mid" },
            { index: 6, label: "R" },
          ],
        },
        state: [
          { label: "Sorted half", value: "Left [4..7]" },
          { label: "0 in [4..7)?", value: "No -> L = 4" },
        ],
        callout: "One half is always guaranteed to be sorted.",
      },
      {
        title: "Step 2: Check mid = 5 (value 1) in [4..6]",
        explanation: "Left half [0..1] is sorted (0 <= 1) and 0 is in [0, 1), so move R = mid - 1 = 4.",
        array: {
          label: "nums (target = 0)",
          cells: [4, 5, 6, 7, 0, 1, 2],
          window: [4, 6],
          highlights: [4, 5],
          pointers: [
            { index: 4, label: "L" },
            { index: 5, label: "mid" },
            { index: 6, label: "R" },
          ],
        },
        state: [
          { label: "Sorted half", value: "Left [0..1]" },
          { label: "0 in [0..1)?", value: "Yes -> R = 4" },
        ],
        callout: "Search space shrinks to a single index [4..4].",
      },
      {
        title: "Step 3: Hit target at mid = 4",
        explanation: "nums[4] == 0 == target -> return 4!",
        array: {
          label: "nums (target = 0)",
          cells: [4, 5, 6, 7, 0, 1, 2],
          window: [4, 4],
          highlights: [4],
          pointers: [{ index: 4, label: "L,mid,R" }],
        },
        state: [
          { label: "nums[4]", value: "0 (match!)" },
          { label: "Return", value: "4" },
        ],
        callout: "O(log n) binary search without needing a separate pivot search.",
      },
    ],
  },

  // #34: Find First and Last Position of Element in Sorted Array
  34: {
    leetcodeId: 34,
    description:
      "Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value. If target is not found in the array, return [-1, -1]. You must write an algorithm with O(log n) runtime complexity.",
    examples: [
      {
        input: "nums = [5, 7, 7, 8, 8, 10], target = 8",
        output: "[3, 4]",
        explanation: "8 first appears at index 3 and last appears at index 4.",
      },
      {
        input: "nums = [5, 7, 7, 8, 8, 10], target = 6",
        output: "[-1, -1]",
        explanation: "6 is not present in the array.",
      },
    ],
    constraints: [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
      "nums is a non-decreasing array.",
      "-10^9 <= target <= 10^9",
    ],
    analogy: {
      title: "Finding Both Ends of a Duplicate Shelf Section",
      story:
        "Imagine a library shelf with many identical copies of the same book standing side by side. A normal binary search drops you somewhere in the middle of the copies, but you want the very first copy and the very last copy. So you run two biased binary searches: the first keeps pushing left even after spotting the book (to find the leftmost copy), and the second keeps pushing right (to find the rightmost copy).",
      mapping: [
        { concept: "left_bound (nums[mid] >= target -> r = mid)", realWorld: "Pushing left to find the very first copy" },
        { concept: "right_bound (nums[mid] > target -> r = mid)", realWorld: "Finding the first book strictly after the copies, then stepping back 1" },
        { concept: "Two O(log n) passes", realWorld: "Pinpointing both edges without scanning all copies linearly" },
      ],
    },
    simpleSolution: {
      title: "Linear Scan for First and Last Index",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Walk through nums once, recording the first index where x == target and updating the last index on every match.",
      code: `def searchRange(nums: list[int], target: int) -> list[int]:
    first, last = -1, -1
    for i, x in enumerate(nums):
        if x == target:
            if first == -1:
                first = i
            last = i
    return [first, last]`,
    },
    optimalSolution: {
      title: "Two Binary Searches (Lower & Upper Bound)",
      language: "python",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      intuition:
        "Write one lower_bound(t) helper that returns the first index with nums[i] >= t. The first position is lower_bound(target); if it is valid and equals target, the last position is lower_bound(target + 1) - 1.",
      code: `def searchRange(nums: list[int], target: int) -> list[int]:
    def lower_bound(t: int) -> int:
        l, r = 0, len(nums)
        while l < r:
            mid = (l + r) // 2
            if nums[mid] < t:
                l = mid + 1
            else:
                r = mid
        return l

    left = lower_bound(target)
    if left == len(nums) or nums[left] != target:
        return [-1, -1]
    right = lower_bound(target + 1) - 1
    return [left, right]`,
    },
    diagramSteps: [
      {
        title: "Step 1: lower_bound(8) finds mid = 3 (value 8)",
        explanation: "nums = [5,7,7,8,8,10]. Search [0..6): mid=3 has 8 >= 8, so shrink right to r = 3 (keep looking left!).",
        array: {
          label: "Pass 1: lower_bound(8)",
          cells: [5, 7, 7, 8, 8, 10],
          window: [0, 3],
          highlights: [3],
          pointers: [
            { index: 0, label: "L" },
            { index: 3, label: "mid/R" },
          ],
        },
        state: [
          { label: "nums[3]", value: "8 >= 8" },
          { label: "Action", value: "r = 3 (bias left)" },
        ],
        callout: "Do not stop on the first match — push r = mid to find the leftmost 8.",
      },
      {
        title: "Step 2: lower_bound(8) converges to index 3",
        explanation: "Next mids (1 and 2) have value 7 < 8, pushing L up to 3. L == R == 3, and nums[3] == 8 -> first = 3.",
        array: {
          label: "Pass 1 result: left = 3",
          cells: [5, 7, 7, 8, 8, 10],
          highlights: [3],
          pointers: [{ index: 3, label: "left" }],
        },
        state: [
          { label: "left", value: "3" },
          { label: "Verify", value: "nums[3] == 8" },
        ],
        callout: "If left == n or nums[left] != target, immediately return [-1, -1].",
      },
      {
        title: "Step 3: lower_bound(9) - 1 gives right = 4",
        explanation: "lower_bound(target + 1 = 9) returns index 5 (value 10). Subtract 1 -> right = 4. Return [3, 4]!",
        array: {
          label: "Final range [3, 4]",
          cells: [5, 7, 7, 8, 8, 10],
          window: [3, 4],
          highlights: [3, 4],
          pointers: [
            { index: 3, label: "left" },
            { index: 4, label: "right" },
          ],
        },
        state: [
          { label: "lower_bound(9)", value: "5" },
          { label: "Return", value: "[3, 4]" },
        ],
        callout: "Reusing one lower_bound helper avoids subtle off-by-one bugs.",
      },
    ],
  },

  // #35: Search Insert Position
  35: {
    leetcodeId: 35,
    description:
      "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order. You must write an algorithm with O(log n) runtime complexity.",
    examples: [
      {
        input: "nums = [1, 3, 5, 6], target = 5",
        output: "2",
        explanation: "5 is found at index 2.",
      },
      {
        input: "nums = [1, 3, 5, 6], target = 2",
        output: "1",
        explanation: "2 is not present; inserting it at index 1 keeps the array sorted.",
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "-10^4 <= nums[i] <= 10^4",
      "nums contains distinct values sorted in ascending order.",
      "-10^4 <= target <= 10^4",
    ],
    analogy: {
      title: "Sliding a Numbered Card Into a Sorted Hand",
      story:
        "You are holding a sorted hand of cards and want to either find card #2 or slide it into the exact slot where it belongs. That slot is simply the very first card in your hand that is >= 2 (or past the last card if #2 is bigger than all of them). Binary search narrows straight down to that exact boundary.",
      mapping: [
        { concept: "l = 0, r = len(nums)", realWorld: "Allowing insertion anywhere from slot 0 up to slot n (at the end)" },
        { concept: "nums[mid] < target -> l = mid + 1", realWorld: "Card is too small; insertion slot must be to the right" },
        { concept: "return l", realWorld: "The exact first index with value >= target" },
      ],
    },
    simpleSolution: {
      title: "Linear Scan for First Element >= Target",
      language: "python",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      intuition:
        "Return the first index i where nums[i] >= target; if none, return len(nums).",
      code: `def searchInsert(nums: list[int], target: int) -> int:
    for i, x in enumerate(nums):
        if x >= target:
            return i
    return len(nums)`,
    },
    optimalSolution: {
      title: "Lower-Bound Binary Search",
      language: "python",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      intuition:
        "Search the half-open interval [0, n). Whenever nums[mid] < target, discard [l..mid] with l = mid + 1; otherwise set r = mid. When l == r, l is the exact insert position.",
      code: `def searchInsert(nums: list[int], target: int) -> int:
    l, r = 0, len(nums)
    while l < r:
        mid = (l + r) // 2
        if nums[mid] < target:
            l = mid + 1
        else:
            r = mid
    return l`,
    },
    diagramSteps: [
      {
        title: "Step 1: Start with [0..4), mid = 2 (value 5)",
        explanation: "nums = [1, 3, 5, 6], target = 2. nums[2] = 5 >= 2, so insertion must be at or left of 2 -> r = 2.",
        array: {
          label: "nums (target = 2)",
          cells: [1, 3, 5, 6],
          window: [0, 3],
          highlights: [2],
          pointers: [
            { index: 0, label: "L" },
            { index: 2, label: "mid" },
          ],
        },
        state: [
          { label: "Range", value: "[0, 4)" },
          { label: "Update", value: "5 >= 2 -> r = 2" },
        ],
        callout: "Using r = len(nums) handles inserting past the last element automatically.",
      },
      {
        title: "Step 2: Check [0..2), mid = 1 (value 3)",
        explanation: "nums[1] = 3 >= 2, so shrink r = 1.",
        array: {
          label: "nums (target = 2)",
          cells: [1, 3, 5, 6],
          window: [0, 1],
          highlights: [1],
          pointers: [
            { index: 0, label: "L" },
            { index: 1, label: "mid" },
          ],
        },
        state: [
          { label: "Range", value: "[0, 2)" },
          { label: "Update", value: "3 >= 2 -> r = 1" },
        ],
        callout: "Still narrowing toward the first value >= 2.",
      },
      {
        title: "Step 3: Check [0..1), mid = 0 (value 1) -> return 1",
        explanation: "nums[0] = 1 < 2, so l = mid + 1 = 1. Now l == r == 1, loop ends -> return 1!",
        array: {
          label: "Insert 2 at index 1",
          cells: [1, 3, 5, 6],
          highlights: [1],
          pointers: [{ index: 1, label: "L=R" }],
        },
        state: [
          { label: "Return", value: "1" },
          { label: "Complexity", value: "O(log n)" },
        ],
        callout: "Index 1 is right between 1 and 3.",
      },
    ],
  },

  // #37: Sudoku Solver
  37: {
    leetcodeId: 37,
    description:
      "Write a program to solve a 9x9 Sudoku puzzle by filling the empty cells ('.'). Each digit 1-9 must appear exactly once in each row, each column, and each of the nine 3x3 sub-boxes. The input board is guaranteed to have a unique solution.",
    examples: [
      {
        input: 'board = [["5","3",".",...], ...] (standard 9x9 puzzle)',
        output: 'board modified in-place with all "." filled validly',
        explanation: "Every row, column, and 3x3 box contains digits 1-9 with no duplicates.",
      },
      {
        input: "board with 1 empty cell '.' at (0,2)",
        output: 'board[0][2] filled with the unique missing digit',
        explanation: "The single missing digit in row 0, col 2, and box 0 is placed directly.",
      },
    ],
    constraints: [
      "board.length == 9 and board[i].length == 9",
      "board[i][j] is a digit '1'-'9' or '.'.",
      "It is guaranteed that the input board has only one solution.",
    ],
    analogy: {
      title: "Pencil-and-Eraser Deduction With Three Checklists",
      story:
        "When solving a tough Sudoku by hand, you keep three quick checklists: which digits are already used in each row, each column, and each 3x3 box. For the next empty square, you pencil in a valid digit, check it off all three lists, and move on. If you later hit a dead end where no digit fits, you erase your last pencil mark, uncheck it from the three lists, and try the next candidate.",
      mapping: [
        { concept: "rows[r], cols[c], boxes[b]", realWorld: "Three instant O(1) checklists of already-used digits" },
        { concept: "box_id = (r // 3) * 3 + (c // 3)", realWorld: "Mapping any (r, c) cell to its 3x3 sub-box (0..8)" },
        { concept: "Place -> recurse -> undo", realWorld: "Penciling a digit in, exploring, and erasing on a dead end" },
      ],
    },
    simpleSolution: {
      title: "Backtracking With Row/Col/Box Linear Validation",
      language: "python",
      timeComplexity: "O(9^E)",
      spaceComplexity: "O(E)",
      intuition:
        "Find the next empty cell, try digits '1'-'9', scan its row, column, and 3x3 box each time to check validity, and backtrack if no digit leads to a solution.",
      code: `def solveSudoku(board: list[list[str]]) -> None:
    def valid(r: int, c: int, ch: str) -> bool:
        br, bc = (r // 3) * 3, (c // 3) * 3
        for k in range(9):
            if board[r][k] == ch or board[k][c] == ch:
                return False
            if board[br + k // 3][bc + k % 3] == ch:
                return False
        return True

    def dfs() -> bool:
        for r in range(9):
            for c in range(9):
                if board[r][c] == ".":
                    for ch in "123456789":
                        if valid(r, c, ch):
                            board[r][c] = ch
                            if dfs():
                                return True
                            board[r][c] = "."
                    return False
        return True

    dfs()`,
    },
    optimalSolution: {
      title: "Backtracking + O(1) Constraint Sets + MRV Heuristic",
      language: "python",
      timeComplexity: "O(9^E) worst-case, dramatically pruned",
      spaceComplexity: "O(E)",
      intuition:
        "Precompute row, column, and 3x3 box sets for O(1) validity checks, and collect empty cells. At each step pick the empty cell with the fewest legal candidates (Minimum Remaining Values) to fail fast and prune the search tree.",
      code: `def solveSudoku(board: list[list[str]]) -> None:
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empties = []

    for r in range(9):
        for c in range(9):
            ch = board[r][c]
            if ch == ".":
                empties.append((r, c))
            else:
                b = (r // 3) * 3 + (c // 3)
                rows[r].add(ch)
                cols[c].add(ch)
                boxes[b].add(ch)

    digits = set("123456789")

    def dfs(idx: int) -> bool:
        if idx == len(empties):
            return True
        # MRV: swap the most constrained cell to idx
        best_i = idx
        best_cands = None
        for i in range(idx, len(empties)):
            r, c = empties[i]
            b = (r // 3) * 3 + (c // 3)
            cands = digits - rows[r] - cols[c] - boxes[b]
            if not cands:
                return False
            if best_cands is None or len(cands) < len(best_cands):
                best_i, best_cands = i, cands
                if len(cands) == 1:
                    break

        empties[idx], empties[best_i] = empties[best_i], empties[idx]
        r, c = empties[idx]
        b = (r // 3) * 3 + (c // 3)
        for ch in best_cands:
            board[r][c] = ch
            rows[r].add(ch); cols[c].add(ch); boxes[b].add(ch)
            if dfs(idx + 1):
                return True
            board[r][c] = "."
            rows[r].remove(ch); cols[c].remove(ch); boxes[b].remove(ch)

        empties[idx], empties[best_i] = empties[best_i], empties[idx]
        return False

    dfs(0)`,
    },
    diagramSteps: [
      {
        title: "Step 1: Compute legal candidates via row/col/box sets",
        explanation: "On a mini 3x3 sub-box view, cell (0,2) is empty. Row 0, col 2, and box 0 eliminate all digits except {4}.",
        grid: {
          label: "Mini 3x3 box snapshot",
          rows: [
            ["5", "3", "."],
            ["6", ".", "9"],
            [".", "9", "8"],
          ],
          active: [0, 2],
          highlights: [[0, 2]],
          legend: [{ symbol: ".", meaning: "Empty cell" }],
        },
        state: [
          { label: "Cell", value: "(0, 2) -> box 0" },
          { label: "Candidates", value: "{4} (MRV = 1)" },
        ],
        callout: "MRV picks forced cells (1 candidate) first, eliminating branching.",
      },
      {
        title: "Step 2: Place digit and update all 3 constraint sets",
        explanation: "Write '4' at (0,2) and add '4' to rows[0], cols[2], boxes[0]. Recurse to the next most-constrained empty cell.",
        grid: {
          label: "Placed '4' at (0,2)",
          rows: [
            ["5", "3", "4"],
            ["6", ".", "9"],
            [".", "9", "8"],
          ],
          active: [1, 1],
          highlights: [[0, 2], [1, 1]],
        },
        state: [
          { label: "Placed", value: "board[0][2] = '4'" },
          { label: "Next cell", value: "(1, 1)" },
        ],
        callout: "Constraint sets make every legality check O(1).",
      },
      {
        title: "Step 3: Backtrack on dead end until all empties filled",
        explanation: "If any downstream cell has 0 legal candidates, immediately return False, erase the digit, remove from sets, and try the next candidate.",
        grid: {
          label: "Solved box after backtracking",
          rows: [
            ["5", "3", "4"],
            ["6", "7", "9"],
            ["1", "9", "8"],
          ],
          highlights: [[0, 2], [1, 1], [2, 0]],
        },
        state: [
          { label: "Remaining empties", value: "0" },
          { label: "Return", value: "True (board solved in-place)" },
        ],
        callout: "MRV + O(1) sets turns an exponential search into milliseconds.",
      },
    ],
  },

  // #39: Combination Sum
  39: {
    leetcodeId: 39,
    description:
      "Given an array of distinct integers candidates and a target integer target, return all unique combinations of candidates where the chosen numbers sum to target. The same number may be chosen an unlimited number of times.",
    examples: [
      {
        input: "candidates = [2, 3, 6, 7], target = 7",
        output: "[[2, 2, 3], [7]]",
        explanation: "2 + 2 + 3 = 7 and 7 = 7 are the only unique combinations.",
      },
      {
        input: "candidates = [2, 3, 5], target = 8",
        output: "[[2, 2, 2, 2], [2, 3, 3], [3, 5]]",
        explanation: "Each coin can be reused, and order does not matter.",
      },
    ],
    constraints: [
      "1 <= candidates.length <= 30",
      "2 <= candidates[i] <= 40",
      "All elements of candidates are distinct.",
      "1 <= target <= 40",
    ],
    analogy: {
      title: "Making Exact Change Without Repeating Orderings",
      story:
        "Imagine making 7 cents using sorted coins [2, 3, 6, 7]. If you allowed picking 2 then 3 AND 3 then 2, you'd list the same pile twice! To prevent duplicates, enforce one simple rule: once you move past the 2-cent bin to the 3-cent bin, you can keep taking more 3s, or move right to bigger coins, but you can never reach back into the 2-cent bin.",
      mapping: [
        { concept: "Pass start index i (not i + 1)", realWorld: "Allowing reuse of the current coin bin while forbidding earlier bins" },
        { concept: "Sort + if candidates[i] > rem: break", realWorld: "Stopping early once coins exceed the remaining amount" },
        { concept: "rem == 0 -> record copy of path", realWorld: "Exact change reached!" },
      ],
    },
    simpleSolution: {
      title: "Unsorted Backtracking (Start Index Prevents Duplicates)",
      language: "python",
      timeComplexity: "O(N^(T/M))",
      spaceComplexity: "O(T/M)",
      intuition:
        "At index start, try every candidate from start..n-1. Recurse with the same index i (allowing reuse) and subtract candidates[i] from rem; backtrack when rem < 0.",
      code: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:
    res = []
    path = []

    def dfs(start: int, rem: int) -> None:
        if rem == 0:
            res.append(path.copy())
            return
        if rem < 0:
            return
        for i in range(start, len(candidates)):
            path.append(candidates[i])
            dfs(i, rem - candidates[i])
            path.pop()

    dfs(0, target)
    return res`,
    },
    optimalSolution: {
      title: "Sorted Backtracking With Early Break Pruning",
      language: "python",
      timeComplexity: "O(N^(T/M)) (heavily pruned)",
      spaceComplexity: "O(T/M)",
      intuition:
        "Sort candidates first so that as soon as candidates[i] > rem, you can break out of the loop immediately instead of recursing into guaranteed-negative branches.",
      code: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    res = []
    path = []

    def dfs(start: int, rem: int) -> None:
        if rem == 0:
            res.append(path.copy())
            return
        for i in range(start, len(candidates)):
            val = candidates[i]
            if val > rem:
                break
            path.append(val)
            dfs(i, rem - val)
            path.pop()

    dfs(0, target)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Reuse 2 repeatedly from target = 7",
        explanation: "candidates = [2, 3, 6, 7]. Pick 2 (rem=5), pick 2 again (rem=3), pick 2 again (rem=1 -> next val 2 > 1, break!).",
        graph: {
          label: "DFS branch starting with 2",
          nodes: [
            { id: "r", label: "rem=7", x: 160, y: 20 },
            { id: "n1", label: "[2] rem=5", x: 100, y: 75, highlight: true },
            { id: "n2", label: "[2,2] rem=3", x: 100, y: 130, highlight: true },
            { id: "n3", label: "[2,2,2] X", x: 240, y: 130 },
          ],
          edges: [
            { from: "r", to: "n1", label: "+2", directed: true },
            { from: "n1", to: "n2", label: "+2", directed: true },
            { from: "n2", to: "n3", label: "+2 (prune)", directed: true },
          ],
        },
        state: [
          { label: "path", value: "[2, 2]" },
          { label: "rem", value: "3" },
        ],
        callout: "Sorting lets us break as soon as val > rem.",
      },
      {
        title: "Step 2: Try next candidate 3 under [2, 2] -> hit!",
        explanation: "From [2, 2] with rem = 3, pick 3 -> rem = 0! Record [2, 2, 3]. Next candidate 6 > 3 -> break.",
        graph: {
          label: "First valid combination found",
          nodes: [
            { id: "n2", label: "[2,2] rem=3", x: 100, y: 40 },
            { id: "hit", label: "[2,2,3] HIT", x: 230, y: 40, highlight: true },
          ],
          edges: [{ from: "n2", to: "hit", label: "+3", directed: true }],
        },
        state: [
          { label: "res", value: "[[2, 2, 3]]" },
          { label: "Next", value: "Backtrack to root" },
        ],
        callout: "Passing i (not 0) ensures [2, 3, 2] is never generated.",
      },
      {
        title: "Step 3: Explore branches starting at 3, 6, and 7",
        explanation: "Starting at 3: [3,3] rem=1 (pruned). Starting at 6: rem=1 (pruned). Starting at 7: rem=0 -> record [7]!",
        graph: {
          label: "Top-level branches",
          nodes: [
            { id: "r", label: "rem=7", x: 160, y: 25 },
            { id: "b3", label: "[3] X", x: 70, y: 95 },
            { id: "b6", label: "[6] X", x: 160, y: 95 },
            { id: "b7", label: "[7] HIT", x: 250, y: 95, highlight: true },
          ],
          edges: [
            { from: "r", to: "b3", directed: true },
            { from: "r", to: "b6", directed: true },
            { from: "r", to: "b7", directed: true },
          ],
        },
        state: [
          { label: "Return", value: "[[2, 2, 3], [7]]" },
          { label: "Duplicates", value: "0 (non-decreasing order)" },
        ],
        callout: "Recursion depth is at most target / min(candidates).",
      },
    ],
  },

  // #40: Combination Sum II
  40: {
    leetcodeId: 40,
    description:
      "Given a collection of candidate numbers (candidates) that may contain duplicates and a target number (target), find all unique combinations in candidates where the candidate numbers sum to target. Each number in candidates may only be used once in the combination.",
    examples: [
      {
        input: "candidates = [10, 1, 2, 7, 6, 1, 5], target = 8",
        output: "[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]",
        explanation: "Each element is used at most once, and duplicate combinations like [1,7] appear only once.",
      },
      {
        input: "candidates = [2, 5, 2, 1, 2], target = 5",
        output: "[[1, 2, 2], [5]]",
        explanation: "The two 2s in [1, 2, 2] come from two distinct elements in candidates.",
      },
    ],
    constraints: [
      "1 <= candidates.length <= 100",
      "1 <= candidates[i] <= 50",
      "1 <= target <= 30",
    ],
    analogy: {
      title: "Skipping Identical Twin Tickets at the Same Decision Step",
      story:
        "Suppose you have a sorted stack of single-use raffle tickets [1, 1, 2, 5] and want a subset summing to 8. You ARE allowed to use both '1' tickets together in the same hand (one on depth 1, the second on depth 2). What you must NOT do is try the first '1' at depth 1, finish exploring it, and then start a brand-new branch at depth 1 with the second identical '1' — that would replay the exact same combinations.",
      mapping: [
        { concept: "dfs(i + 1, rem - val)", realWorld: "Each ticket is single-use, so advance to i + 1" },
        { concept: "if i > start and c[i] == c[i-1]: continue", realWorld: "Skipping an identical twin ticket at the same tree level" },
        { concept: "c.sort() + if val > rem: break", realWorld: "Grouping twins together and pruning oversized tickets" },
      ],
    },
    simpleSolution: {
      title: "Subset Backtracking + Set Deduplication",
      language: "python",
      timeComplexity: "O(2^n * n)",
      spaceComplexity: "O(2^n)",
      intuition:
        "Sort candidates, explore every include/exclude combination summing to target, and store tuples in a set to strip duplicates (can TLE on inputs with many identical values).",
      code: `def combinationSum2(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    seen = set()
    path = []

    def dfs(i: int, rem: int) -> None:
        if rem == 0:
            seen.add(tuple(path))
            return
        if i == len(candidates) or rem < 0:
            return
        path.append(candidates[i])
        dfs(i + 1, rem - candidates[i])
        path.pop()
        dfs(i + 1, rem)

    dfs(0, target)
    return [list(t) for t in seen]`,
    },
    optimalSolution: {
      title: "Sorted Backtracking With Same-Level Duplicate Skipping",
      language: "python",
      timeComplexity: "O(2^n)",
      spaceComplexity: "O(n)",
      intuition:
        "Sort candidates. Inside the loop from start..n-1, skip i > start when candidates[i] == candidates[i - 1] so duplicate values are never picked twice at the same recursion level, while still allowing them on deeper levels via i + 1.",
      code: `def combinationSum2(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    res = []
    path = []

    def dfs(start: int, rem: int) -> None:
        if rem == 0:
            res.append(path.copy())
            return
        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue
            val = candidates[i]
            if val > rem:
                break
            path.append(val)
            dfs(i + 1, rem - val)
            path.pop()

    dfs(0, target)
    return res`,
    },
    diagramSteps: [
      {
        title: "Step 1: Sort candidates = [1, 1, 2, 5] (target = 4)",
        explanation: "Sorting puts duplicate 1s adjacent so same-level checks work in O(1). Pick index 0 (1), rem = 3.",
        array: {
          label: "Sorted candidates (target = 4)",
          cells: [1, 1, 2, 5],
          highlights: [0],
          pointers: [{ index: 0, label: "start=0, i=0" }],
        },
        state: [
          { label: "path", value: "[1]" },
          { label: "rem", value: "3" },
        ],
        callout: "Next call starts at start = 1, where index 1 (second '1') IS allowed!",
      },
      {
        title: "Step 2: Deeper level uses second '1' -> finds [1, 1, 2]",
        explanation: "At start=1, i=1 is NOT > start, so second '1' is picked -> [1, 1] (rem=2). Next level picks 2 -> [1, 1, 2] HIT!",
        array: {
          label: "Both 1s used across different depths",
          cells: [1, 1, 2, 5],
          highlights: [0, 1, 2],
          pointers: [
            { index: 1, label: "depth 2" },
            { index: 2, label: "depth 3" },
          ],
        },
        state: [
          { label: "res", value: "[[1, 1, 2]]" },
          { label: "Rule", value: "i == start allows twin on deeper level" },
        ],
        callout: "Duplicate values CAN appear together in one combination, just not as sibling branches.",
      },
      {
        title: "Step 3: Back at root (start = 0), skip duplicate index 1",
        explanation: "When root advances to i = 1, i > start (1 > 0) and candidates[1] == candidates[0] (1 == 1) -> SKIP! Then 2 -> rem=2 (5 > 2 break).",
        array: {
          label: "Same-level duplicate skipped at i = 1",
          cells: [1, 1, 2, 5],
          highlights: [1],
          pointers: [
            { index: 0, label: "start" },
            { index: 1, label: "i (SKIP)" },
          ],
        },
        state: [
          { label: "Skipped", value: "i=1 (duplicate of i=0 at depth 0)" },
          { label: "Return", value: "[[1, 1, 2]]" },
        ],
        callout: "One line (i > start and c[i] == c[i-1]) eliminates all duplicate branches.",
      },
    ],
  },
};
