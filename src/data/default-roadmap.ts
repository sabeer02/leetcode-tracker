export type RoadmapTrack =
  | "Foundations"
  | "Linear & Greedy"
  | "Recursion & Backtracking"
  | "Trees & Tries"
  | "Graphs"
  | "Dynamic Programming";

export type SeedDifficulty = "EASY" | "MEDIUM" | "HARD";

export interface SeedProblemMeta {
  leetcodeId: number;
  title?: string;
  difficulty?: SeedDifficulty;
  whatItTeaches?: string;
  studyTip?: string;
}

export interface ConsolidatedPatternGroup {
  order: number;
  track: RoadmapTrack;
  topic: string;
  leetcodeIds: number[];
  /** Prerequisite topic orders for the interactive React Flow dependency graph */
  prerequisites: number[];
}

export const DEFAULT_USER_LIST_NAME = "Master DSA Roadmap (Consolidated)";

/**
 * Consolidated 34-topic master roadmap merging:
 * - Your 27-pattern core list
 * - The 6-page DSA Roadmap PDF (Recursion, DP Stages 1-7, Graphs Stages 1-6, Trees Stages 1-5, Tries, Heaps)
 *
 * Every problem is deduplicated in the Problem table while allowing a problem
 * to appear in multiple topic nodes if it bridges patterns (e.g., #347, #23, #70, #279).
 */
export const CONSOLIDATED_PATTERN_GROUPS: ConsolidatedPatternGroup[] = [
  // Track 1: Foundations
  {
    order: 1,
    track: "Foundations",
    topic: "Hashing / Frequency Maps",
    leetcodeIds: [1, 49, 128, 217, 242, 347],
    prerequisites: [],
  },
  {
    order: 2,
    track: "Foundations",
    topic: "Two Pointers",
    leetcodeIds: [11, 15, 16, 18, 42, 167],
    prerequisites: [1],
  },
  {
    order: 3,
    track: "Foundations",
    topic: "Sliding Window",
    leetcodeIds: [3, 76, 209, 424, 567, 904],
    prerequisites: [1, 2],
  },
  {
    order: 4,
    track: "Foundations",
    topic: "Prefix Sum / Running Sum",
    leetcodeIds: [303, 560, 724, 930, 974, 523],
    prerequisites: [1],
  },
  {
    order: 5,
    track: "Foundations",
    topic: "Difference Array / Range Updates",
    leetcodeIds: [370, 1094, 1109, 1893, 1943, 2381],
    prerequisites: [4],
  },
  {
    order: 6,
    track: "Foundations",
    topic: "Binary Search on Sorted Data",
    leetcodeIds: [33, 34, 35, 153, 162, 704],
    prerequisites: [2],
  },
  {
    order: 7,
    track: "Foundations",
    topic: "Binary Search on Answer",
    leetcodeIds: [875, 1011, 410, 774, 1283, 1482],
    prerequisites: [6],
  },
  {
    order: 8,
    track: "Foundations",
    topic: "Bit Manipulation",
    leetcodeIds: [136, 137, 191, 338, 268, 190],
    prerequisites: [1],
  },

  // Track 2: Linear & Greedy
  {
    order: 9,
    track: "Linear & Greedy",
    topic: "Monotonic Stack",
    leetcodeIds: [739, 496, 503, 84, 85, 901],
    prerequisites: [1],
  },
  {
    order: 10,
    track: "Linear & Greedy",
    topic: "Monotonic Queue / Deque",
    leetcodeIds: [239, 862, 1425, 1438, 1499, 1696],
    prerequisites: [3, 9],
  },
  {
    order: 11,
    track: "Linear & Greedy",
    topic: "Heap / Top K",
    leetcodeIds: [215, 1046, 973, 347, 692, 703, 23, 295],
    prerequisites: [1],
  },
  {
    order: 12,
    track: "Linear & Greedy",
    topic: "Intervals",
    leetcodeIds: [56, 57, 252, 253, 435, 452],
    prerequisites: [11],
  },
  {
    order: 13,
    track: "Linear & Greedy",
    topic: "Greedy Scheduling / Sorting",
    leetcodeIds: [45, 55, 406, 621, 763, 134],
    prerequisites: [11, 12],
  },
  {
    order: 14,
    track: "Linear & Greedy",
    topic: "Fast/Slow Pointers (Linked List)",
    leetcodeIds: [141, 142, 19, 876, 160, 234],
    prerequisites: [2],
  },
  {
    order: 15,
    track: "Linear & Greedy",
    topic: "Linked List Manipulation",
    leetcodeIds: [21, 23, 24, 25, 92, 138],
    prerequisites: [14],
  },

  // Track 3: Recursion & Backtracking
  {
    order: 16,
    track: "Recursion & Backtracking",
    topic: "Recursion Basics",
    leetcodeIds: [509, 50, 344, 21, 70],
    prerequisites: [15],
  },
  {
    order: 17,
    track: "Recursion & Backtracking",
    topic: "Backtracking Basics",
    leetcodeIds: [78, 46, 47, 77, 90, 39, 22],
    prerequisites: [16],
  },
  {
    order: 18,
    track: "Recursion & Backtracking",
    topic: "Backtracking with Constraints",
    leetcodeIds: [40, 17, 79, 131, 51, 52, 37],
    prerequisites: [17],
  },

  // Track 4: Trees & Tries
  {
    order: 19,
    track: "Trees & Tries",
    topic: "Tree DFS Basics",
    leetcodeIds: [104, 226, 100, 101, 112, 113, 543, 110, 572],
    prerequisites: [16],
  },
  {
    order: 20,
    track: "Trees & Tries",
    topic: "Tree BFS / Level Order",
    leetcodeIds: [102, 103, 199, 515, 637, 116, 987],
    prerequisites: [19],
  },
  {
    order: 21,
    track: "Trees & Tries",
    topic: "BST Problems",
    leetcodeIds: [700, 98, 701, 235, 230, 108, 450, 173, 99],
    prerequisites: [19],
  },
  {
    order: 22,
    track: "Trees & Tries",
    topic: "Tree Intermediate & Advanced",
    leetcodeIds: [236, 1448, 437, 105, 297, 124, 968],
    prerequisites: [19, 20, 21],
  },
  {
    order: 23,
    track: "Trees & Tries",
    topic: "Trie",
    leetcodeIds: [208, 648, 677, 720, 211, 212, 1268, 421],
    prerequisites: [21],
  },

  // Track 5: Graphs
  {
    order: 24,
    track: "Graphs",
    topic: "Grid BFS / DFS",
    leetcodeIds: [733, 695, 200, 994, 130, 417, 1020, 1254, 542, 463, 1905, 1091, 286],
    prerequisites: [19, 20],
  },
  {
    order: 25,
    track: "Graphs",
    topic: "Graph Adjacency & State BFS",
    leetcodeIds: [1971, 841, 797, 133, 785, 752, 127],
    prerequisites: [24],
  },
  {
    order: 26,
    track: "Graphs",
    topic: "Topological Sort / DAG",
    leetcodeIds: [207, 210, 802, 1462, 1203, 2115],
    prerequisites: [25],
  },
  {
    order: 27,
    track: "Graphs",
    topic: "Union Find / DSU",
    leetcodeIds: [547, 684, 1319, 1579, 990, 1202, 721, 947],
    prerequisites: [25],
  },
  {
    order: 28,
    track: "Graphs",
    topic: "Shortest Path",
    leetcodeIds: [743, 1631, 787, 1514, 1976, 1334, 2290, 1293],
    prerequisites: [11, 25],
  },
  {
    order: 29,
    track: "Graphs",
    topic: "MST & Advanced Graphs",
    leetcodeIds: [1584, 1135, 1168, 1489, 778, 1102, 332, 1192],
    prerequisites: [27, 28],
  },

  // Track 6: Dynamic Programming
  {
    order: 30,
    track: "Dynamic Programming",
    topic: "1D DP Basics",
    leetcodeIds: [70, 746, 198, 213, 53, 91, 322, 139, 279, 300, 55],
    prerequisites: [16, 17],
  },
  {
    order: 31,
    track: "Dynamic Programming",
    topic: "Grid DP",
    leetcodeIds: [62, 63, 64, 120, 221, 329],
    prerequisites: [24, 30],
  },
  {
    order: 32,
    track: "Dynamic Programming",
    topic: "Knapsack DP",
    leetcodeIds: [416, 494, 1049, 518, 377, 279],
    prerequisites: [30],
  },
  {
    order: 33,
    track: "Dynamic Programming",
    topic: "2D DP: Strings & Sequences",
    leetcodeIds: [1143, 5, 647, 72, 115, 97, 10],
    prerequisites: [31, 32],
  },
  {
    order: 34,
    track: "Dynamic Programming",
    topic: "State Machines & Advanced DP",
    leetcodeIds: [121, 122, 309, 188, 312, 698, 847, 337],
    prerequisites: [22, 28, 33],
  },
];

/**
 * Enriched metadata, study hints ("What it teaches"), and approach tips
 * extracted from your DSA Roadmap PDF (all problems start fresh as TODO / 0 attempts).
 */
export const SEED_PROBLEM_METADATA: Record<number, SeedProblemMeta> = {
  // Core Grid, Graph & Tree starters (all start as TODO)
  733: {
    leetcodeId: 733,
    title: "Flood Fill",
    difficulty: "EASY",
    whatItTeaches: "Grid DFS, paint as visited",
  },
  695: {
    leetcodeId: 695,
    title: "Max Area of Island",
    difficulty: "MEDIUM",
    whatItTeaches: "DFS that returns a value",
  },
  200: {
    leetcodeId: 200,
    title: "Number of Islands",
    difficulty: "MEDIUM",
    whatItTeaches: "Count components, sink land",
    studyTip: "Use clear rows and cols variables and watch grid bounds.",
  },
  994: {
    leetcodeId: 994,
    title: "Rotting Oranges",
    difficulty: "MEDIUM",
    whatItTeaches: "Multi-source BFS with level loop",
    studyTip: "Use BFS with a deque and level loop. Mark rotten when pushing, not popping.",
  },
  130: {
    leetcodeId: 130,
    title: "Surrounded Regions",
    difficulty: "MEDIUM",
    whatItTeaches: "Border DFS, then flip",
    studyTip: "DFS only from border O cells, mark S, then flip O to X and S to O.",
  },
  417: {
    leetcodeId: 417,
    title: "Pacific Atlantic Water Flow",
    difficulty: "MEDIUM",
    whatItTeaches: "Reverse DFS from both oceans",
    studyTip: "Use the two-ocean reverse DFS idea with the uphill-or-level rule.",
  },
  1020: {
    leetcodeId: 1020,
    title: "Number of Enclaves",
    difficulty: "MEDIUM",
    whatItTeaches: "Sink border land, count rest",
  },
  1254: {
    leetcodeId: 1254,
    title: "Number of Closed Islands",
    difficulty: "MEDIUM",
    whatItTeaches: "Border sink, then count islands",
  },
  542: {
    leetcodeId: 542,
    title: "01 Matrix",
    difficulty: "MEDIUM",
    whatItTeaches: "Multi-source BFS with distance grid",
    studyTip: "Initialize the distance grid with -1 and run multi-source BFS from all 0 cells.",
  },
  104: {
    leetcodeId: 104,
    title: "Maximum Depth of Binary Tree",
    difficulty: "EASY",
    whatItTeaches: "Tree DFS, 1 + max(left, right)",
  },
  98: {
    leetcodeId: 98,
    title: "Validate Binary Search Tree",
    difficulty: "MEDIUM",
    whatItTeaches: "Carry (low, high) range down",
    studyTip: "None returns True; node value out of (low, high) range returns False.",
  },
  700: {
    leetcodeId: 700,
    title: "Search in a Binary Search Tree",
    difficulty: "EASY",
    whatItTeaches: "Go left or right using BST rule",
    studyTip: "Try both the recursive and iterative loop versions.",
  },

  // Part 3: Recursion & DP
  509: { leetcodeId: 509, title: "Fibonacci Number", difficulty: "EASY", whatItTeaches: "Base case plus recursive case, see repeated work" },
  50: { leetcodeId: 50, title: "Pow(x, n)", difficulty: "MEDIUM", whatItTeaches: "Divide the problem in half" },
  344: { leetcodeId: 344, title: "Reverse String", difficulty: "EASY", whatItTeaches: "Shrink the input each call" },
  21: { leetcodeId: 21, title: "Merge Two Sorted Lists", difficulty: "EASY", whatItTeaches: "Recursion on linked lists" },
  70: { leetcodeId: 70, title: "Climbing Stairs", difficulty: "EASY", whatItTeaches: "First recursion that becomes DP" },
  78: { leetcodeId: 78, title: "Subsets", difficulty: "MEDIUM", whatItTeaches: "Include or skip each element" },
  46: { leetcodeId: 46, title: "Permutations", difficulty: "MEDIUM", whatItTeaches: "Used-array backtracking" },
  39: { leetcodeId: 39, title: "Combination Sum", difficulty: "MEDIUM", whatItTeaches: "Reuse elements, prune on sum" },
  17: { leetcodeId: 17, title: "Letter Combinations of a Phone Number", difficulty: "MEDIUM", whatItTeaches: "Branching per digit" },
  22: { leetcodeId: 22, title: "Generate Parentheses", difficulty: "MEDIUM", whatItTeaches: "Prune with open and close counts" },
  90: { leetcodeId: 90, title: "Subsets II", difficulty: "MEDIUM", whatItTeaches: "Skip duplicates after sorting" },
  131: { leetcodeId: 131, title: "Palindrome Partitioning", difficulty: "MEDIUM", whatItTeaches: "Backtracking plus a check" },
  79: { leetcodeId: 79, title: "Word Search", difficulty: "MEDIUM", whatItTeaches: "Grid DFS with undo, ties to your grid work" },
  51: { leetcodeId: 51, title: "N-Queens", difficulty: "HARD", whatItTeaches: "Constraint tracking with sets" },
  37: { leetcodeId: 37, title: "Sudoku Solver", difficulty: "HARD", whatItTeaches: "Backtracking with strong pruning" },
  746: { leetcodeId: 746, title: "Min Cost Climbing Stairs", difficulty: "EASY", whatItTeaches: "State is the step index" },
  198: { leetcodeId: 198, title: "House Robber", difficulty: "MEDIUM", whatItTeaches: "Take or skip" },
  213: { leetcodeId: 213, title: "House Robber II", difficulty: "MEDIUM", whatItTeaches: "Circular array, run twice" },
  53: { leetcodeId: 53, title: "Maximum Subarray", difficulty: "MEDIUM", whatItTeaches: "Best sum ending here" },
  91: { leetcodeId: 91, title: "Decode Ways", difficulty: "MEDIUM", whatItTeaches: "Count ways, check one and two digits" },
  322: { leetcodeId: 322, title: "Coin Change", difficulty: "MEDIUM", whatItTeaches: "Minimum coins, unbounded choices" },
  139: { leetcodeId: 139, title: "Word Break", difficulty: "MEDIUM", whatItTeaches: "Prefix reachability" },
  300: { leetcodeId: 300, title: "Longest Increasing Subsequence", difficulty: "MEDIUM", whatItTeaches: "O(n^2) DP, then binary search" },
  55: { leetcodeId: 55, title: "Jump Game", difficulty: "MEDIUM", whatItTeaches: "DP, then the greedy shortcut" },
  62: { leetcodeId: 62, title: "Unique Paths", difficulty: "MEDIUM", whatItTeaches: "dp[r][c] = top + left" },
  63: { leetcodeId: 63, title: "Unique Paths II", difficulty: "MEDIUM", whatItTeaches: "Obstacles set cells to 0" },
  64: { leetcodeId: 64, title: "Minimum Path Sum", difficulty: "MEDIUM", whatItTeaches: "Min of top and left" },
  120: { leetcodeId: 120, title: "Triangle", difficulty: "MEDIUM", whatItTeaches: "Bottom-up with one row" },
  221: { leetcodeId: 221, title: "Maximal Square", difficulty: "MEDIUM", whatItTeaches: "Min of three neighbours plus 1" },
  329: { leetcodeId: 329, title: "Longest Increasing Path in a Matrix", difficulty: "HARD", whatItTeaches: "DFS with memo, grid DFS meets DP" },
  416: { leetcodeId: 416, title: "Partition Equal Subset Sum", difficulty: "MEDIUM", whatItTeaches: "0/1 knapsack, can we reach target" },
  494: { leetcodeId: 494, title: "Target Sum", difficulty: "MEDIUM", whatItTeaches: "0/1 knapsack, count ways" },
  1049: { leetcodeId: 1049, title: "Last Stone Weight II", difficulty: "MEDIUM", whatItTeaches: "Knapsack in disguise" },
  518: { leetcodeId: 518, title: "Coin Change II", difficulty: "MEDIUM", whatItTeaches: "Unbounded, count combinations" },
  377: { leetcodeId: 377, title: "Combination Sum IV", difficulty: "MEDIUM", whatItTeaches: "Order matters, loop order flips" },
  279: { leetcodeId: 279, title: "Perfect Squares", difficulty: "MEDIUM", whatItTeaches: "Unbounded minimum count" },
  1143: { leetcodeId: 1143, title: "Longest Common Subsequence", difficulty: "MEDIUM", whatItTeaches: "Classic two-string table" },
  5: { leetcodeId: 5, title: "Longest Palindromic Substring", difficulty: "MEDIUM", whatItTeaches: "Expand from centre or table" },
  647: { leetcodeId: 647, title: "Palindromic Substrings", difficulty: "MEDIUM", whatItTeaches: "Count with the same idea" },
  72: { leetcodeId: 72, title: "Edit Distance", difficulty: "MEDIUM", whatItTeaches: "Insert, delete, replace transitions" },
  115: { leetcodeId: 115, title: "Distinct Subsequences", difficulty: "HARD", whatItTeaches: "Count matches in a table" },
  97: { leetcodeId: 97, title: "Interleaving String", difficulty: "MEDIUM", whatItTeaches: "Two pointers as DP state" },
  10: { leetcodeId: 10, title: "Regular Expression Matching", difficulty: "HARD", whatItTeaches: "Careful state transitions for *" },
  121: { leetcodeId: 121, title: "Best Time to Buy and Sell Stock", difficulty: "EASY", whatItTeaches: "Track the minimum so far" },
  122: { leetcodeId: 122, title: "Best Time to Buy and Sell Stock II", difficulty: "MEDIUM", whatItTeaches: "Greedy or two-state DP" },
  309: { leetcodeId: 309, title: "Best Time to Buy and Sell Stock with Cooldown", difficulty: "MEDIUM", whatItTeaches: "State machine DP" },
  188: { leetcodeId: 188, title: "Best Time to Buy and Sell Stock IV", difficulty: "HARD", whatItTeaches: "Add a transaction count to the state" },
  312: { leetcodeId: 312, title: "Burst Balloons", difficulty: "HARD", whatItTeaches: "Interval DP" },
  698: { leetcodeId: 698, title: "Partition to K Equal Sum Subsets", difficulty: "MEDIUM", whatItTeaches: "Bitmask DP" },
  847: { leetcodeId: 847, title: "Shortest Path Visiting All Nodes", difficulty: "HARD", whatItTeaches: "Bitmask plus BFS, ties to graphs" },
  337: { leetcodeId: 337, title: "House Robber III", difficulty: "MEDIUM", whatItTeaches: "Tree DP, return two values" },

  // Part 4: Graphs, Trees, Tries, Heaps
  463: { leetcodeId: 463, title: "Island Perimeter", difficulty: "EASY", whatItTeaches: "Count edges inside a grid loop" },
  1905: { leetcodeId: 1905, title: "Count Sub Islands", difficulty: "MEDIUM", whatItTeaches: "Two grids, DFS with a condition" },
  1091: { leetcodeId: 1091, title: "Shortest Path in Binary Matrix", difficulty: "MEDIUM", whatItTeaches: "BFS with 8 directions" },
  286: { leetcodeId: 286, title: "Walls and Gates", difficulty: "MEDIUM", whatItTeaches: "Multi-source BFS, like 01 Matrix" },
  1971: { leetcodeId: 1971, title: "Find if Path Exists in Graph", difficulty: "EASY", whatItTeaches: "Build adjacency list, then DFS or BFS" },
  547: { leetcodeId: 547, title: "Number of Provinces", difficulty: "MEDIUM", whatItTeaches: "Connected components on a graph" },
  841: { leetcodeId: 841, title: "Keys and Rooms", difficulty: "MEDIUM", whatItTeaches: "Reachability with DFS" },
  797: { leetcodeId: 797, title: "All Paths From Source to Target", difficulty: "MEDIUM", whatItTeaches: "DFS with backtracking" },
  133: { leetcodeId: 133, title: "Clone Graph", difficulty: "MEDIUM", whatItTeaches: "Node class plus hash map" },
  785: { leetcodeId: 785, title: "Is Graph Bipartite?", difficulty: "MEDIUM", whatItTeaches: "2-coloring with DFS or BFS" },
  207: { leetcodeId: 207, title: "Course Schedule", difficulty: "MEDIUM", whatItTeaches: "Cycle detection in a directed graph" },
  210: { leetcodeId: 210, title: "Course Schedule II", difficulty: "MEDIUM", whatItTeaches: "Topological sort (Kahn's algorithm)" },
  802: { leetcodeId: 802, title: "Find Eventual Safe States", difficulty: "MEDIUM", whatItTeaches: "Cycle detection with 3 states" },
  752: { leetcodeId: 752, title: "Open the Lock", difficulty: "MEDIUM", whatItTeaches: "BFS where nodes are lock states" },
  127: { leetcodeId: 127, title: "Word Ladder", difficulty: "HARD", whatItTeaches: "BFS where nodes are words" },
  684: { leetcodeId: 684, title: "Redundant Connection", difficulty: "MEDIUM", whatItTeaches: "Union-Find" },
  721: { leetcodeId: 721, title: "Accounts Merge", difficulty: "MEDIUM", whatItTeaches: "Union-Find with grouping" },
  947: { leetcodeId: 947, title: "Most Stones Removed with Same Row or Column", difficulty: "MEDIUM", whatItTeaches: "Union-Find on rows and columns" },
  743: { leetcodeId: 743, title: "Network Delay Time", difficulty: "MEDIUM", whatItTeaches: "Dijkstra with heapq" },
  1631: { leetcodeId: 1631, title: "Path With Minimum Effort", difficulty: "MEDIUM", whatItTeaches: "Dijkstra on a grid" },
  787: { leetcodeId: 787, title: "Cheapest Flights Within K Stops", difficulty: "MEDIUM", whatItTeaches: "Bellman-Ford or BFS with limit" },
  1584: { leetcodeId: 1584, title: "Min Cost to Connect All Points", difficulty: "MEDIUM", whatItTeaches: "Minimum spanning tree (Prim or Kruskal)" },
  778: { leetcodeId: 778, title: "Swim in Rising Water", difficulty: "HARD", whatItTeaches: "Dijkstra or binary search with DFS" },
  332: { leetcodeId: 332, title: "Reconstruct Itinerary", difficulty: "HARD", whatItTeaches: "Eulerian path (Hierholzer)" },
  1192: { leetcodeId: 1192, title: "Critical Connections in a Network", difficulty: "HARD", whatItTeaches: "Bridges with Tarjan's algorithm" },
  2290: { leetcodeId: 2290, title: "Minimum Obstacle Removal to Reach Corner", difficulty: "HARD", whatItTeaches: "0-1 BFS with a deque" },
  1293: { leetcodeId: 1293, title: "Shortest Path in a Grid with Obstacles Elimination", difficulty: "HARD", whatItTeaches: "BFS with extra state (row, col, k)" },
  1514: { leetcodeId: 1514, title: "Path with Maximum Probability", difficulty: "MEDIUM", whatItTeaches: "Dijkstra with a max-heap" },
  1976: { leetcodeId: 1976, title: "Number of Ways to Arrive at Destination", difficulty: "MEDIUM", whatItTeaches: "Dijkstra that also counts paths" },
  1334: { leetcodeId: 1334, title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", difficulty: "MEDIUM", whatItTeaches: "Floyd-Warshall, all pairs" },
  226: { leetcodeId: 226, title: "Invert Binary Tree", difficulty: "EASY", whatItTeaches: "Swap children recursively" },
  100: { leetcodeId: 100, title: "Same Tree", difficulty: "EASY", whatItTeaches: "Compare two trees at once" },
  101: { leetcodeId: 101, title: "Symmetric Tree", difficulty: "EASY", whatItTeaches: "Mirror comparison" },
  112: { leetcodeId: 112, title: "Path Sum", difficulty: "EASY", whatItTeaches: "Carry remaining sum down" },
  543: { leetcodeId: 543, title: "Diameter of Binary Tree", difficulty: "EASY", whatItTeaches: "Return height, update answer on the side" },
  110: { leetcodeId: 110, title: "Balanced Binary Tree", difficulty: "EASY", whatItTeaches: "Height check with early exit" },
  572: { leetcodeId: 572, title: "Subtree of Another Tree", difficulty: "EASY", whatItTeaches: "Same Tree inside a DFS" },
  102: { leetcodeId: 102, title: "Binary Tree Level Order Traversal", difficulty: "MEDIUM", whatItTeaches: "Level loop, same as Rotting Oranges" },
  199: { leetcodeId: 199, title: "Binary Tree Right Side View", difficulty: "MEDIUM", whatItTeaches: "Last node of each level" },
  103: { leetcodeId: 103, title: "Binary Tree Zigzag Level Order Traversal", difficulty: "MEDIUM", whatItTeaches: "Level order plus direction flip" },
  701: { leetcodeId: 701, title: "Insert into a Binary Search Tree", difficulty: "MEDIUM", whatItTeaches: "Search, then attach at None" },
  235: { leetcodeId: 235, title: "Lowest Common Ancestor of a Binary Search Tree", difficulty: "MEDIUM", whatItTeaches: "Left or right decision with two values" },
  230: { leetcodeId: 230, title: "Kth Smallest Element in a BST", difficulty: "MEDIUM", whatItTeaches: "Inorder traversal is sorted" },
  108: { leetcodeId: 108, title: "Convert Sorted Array to Binary Search Tree", difficulty: "EASY", whatItTeaches: "Pick the middle as root" },
  450: { leetcodeId: 450, title: "Delete Node in a BST", difficulty: "MEDIUM", whatItTeaches: "Three delete cases" },
  173: { leetcodeId: 173, title: "Binary Search Tree Iterator", difficulty: "MEDIUM", whatItTeaches: "Controlled inorder with a stack" },
  236: { leetcodeId: 236, title: "Lowest Common Ancestor of a Binary Tree", difficulty: "MEDIUM", whatItTeaches: "Return found nodes upward" },
  1448: { leetcodeId: 1448, title: "Count Good Nodes in Binary Tree", difficulty: "MEDIUM", whatItTeaches: "Carry the max so far down" },
  437: { leetcodeId: 437, title: "Path Sum III", difficulty: "MEDIUM", whatItTeaches: "Prefix sums on a tree" },
  105: { leetcodeId: 105, title: "Construct Binary Tree from Preorder and Inorder Traversal", difficulty: "MEDIUM", whatItTeaches: "Root from preorder, split by inorder" },
  297: { leetcodeId: 297, title: "Serialize and Deserialize Binary Tree", difficulty: "HARD", whatItTeaches: "Preorder with null markers" },
  124: { leetcodeId: 124, title: "Binary Tree Maximum Path Sum", difficulty: "HARD", whatItTeaches: "Return one branch, update answer with two" },
  99: { leetcodeId: 99, title: "Recover Binary Search Tree", difficulty: "MEDIUM", whatItTeaches: "Find two swapped nodes in inorder" },
  987: { leetcodeId: 987, title: "Vertical Order Traversal of a Binary Tree", difficulty: "HARD", whatItTeaches: "BFS with coordinates and sorting" },
  968: { leetcodeId: 968, title: "Binary Tree Cameras", difficulty: "HARD", whatItTeaches: "Greedy DFS with three states" },
  208: { leetcodeId: 208, title: "Implement Trie (Prefix Tree)", difficulty: "MEDIUM", whatItTeaches: "Node with children dict and is_end flag" },
  648: { leetcodeId: 648, title: "Replace Words", difficulty: "MEDIUM", whatItTeaches: "Shortest prefix lookup" },
  677: { leetcodeId: 677, title: "Map Sum Pairs", difficulty: "MEDIUM", whatItTeaches: "Store values on trie nodes" },
  720: { leetcodeId: 720, title: "Longest Word in Dictionary", difficulty: "MEDIUM", whatItTeaches: "Walk only through complete words" },
  211: { leetcodeId: 211, title: "Design Add and Search Words Data Structure", difficulty: "MEDIUM", whatItTeaches: "Trie plus DFS for the . wildcard" },
  212: { leetcodeId: 212, title: "Word Search II", difficulty: "HARD", whatItTeaches: "Trie plus grid DFS" },
  421: { leetcodeId: 421, title: "Maximum XOR of Two Numbers in an Array", difficulty: "MEDIUM", whatItTeaches: "Binary trie" },
  215: { leetcodeId: 215, title: "Kth Largest Element in an Array", difficulty: "MEDIUM", whatItTeaches: "Min-heap of size k" },
  1046: { leetcodeId: 1046, title: "Last Stone Weight", difficulty: "EASY", whatItTeaches: "Max-heap with negated values" },
  973: { leetcodeId: 973, title: "K Closest Points to Origin", difficulty: "MEDIUM", whatItTeaches: "Heap keyed by distance" },
  347: { leetcodeId: 347, title: "Top K Frequent Elements", difficulty: "MEDIUM", whatItTeaches: "Counter plus heap" },
  23: { leetcodeId: 23, title: "Merge k Sorted Lists", difficulty: "HARD", whatItTeaches: "Heap of list heads" },
  295: { leetcodeId: 295, title: "Find Median from Data Stream", difficulty: "HARD", whatItTeaches: "Two heaps" },
};
