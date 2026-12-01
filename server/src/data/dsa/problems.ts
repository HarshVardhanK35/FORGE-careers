// The DSA practice list: 10 patterns with 3 free LeetCode problems each (easy to medium, natural to solve in JavaScript). Only the list is here:
// he solves each problem on the free site and ticks it in the app (Solved or not). Written with Codex, links opened by him.
// "Contains Duplicate" and "Valid Anagram" were swapped so that each sits with the idea it is usually solved by.

export interface DsaProblem {
  id: string; // the LeetCode slug
  title: string;
  url: string;
  difficulty: "easy" | "medium";
}

export interface DsaPattern {
  id: string;
  name: string;
  whenToUse: string; // the clue in a problem that points to this pattern
  problems: DsaProblem[];
}

export const DSA_PATTERNS: DsaPattern[] = [
    {
      "id": "dsa-arrays-hashing",
      "name": "Arrays and hashing",
      "whenToUse": "The problem asks whether values have appeared before, how often they occur, or which items belong together.",
      "problems": [
        {
          "id": "two-sum",
          "title": "Two Sum",
          "url": "https://leetcode.com/problems/two-sum/",
          "difficulty": "easy"
        },
        {
          "id": "contains-duplicate",
          "title": "Contains Duplicate",
          "url": "https://leetcode.com/problems/contains-duplicate/",
          "difficulty": "easy"
        },
        {
          "id": "group-anagrams",
          "title": "Group Anagrams",
          "url": "https://leetcode.com/problems/group-anagrams/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-two-pointers",
      "name": "Two pointers",
      "whenToUse": "The problem involves pairs in an ordered list or comparisons between the two ends of a sequence.",
      "problems": [
        {
          "id": "valid-palindrome",
          "title": "Valid Palindrome",
          "url": "https://leetcode.com/problems/valid-palindrome/",
          "difficulty": "easy"
        },
        {
          "id": "two-sum-ii-input-array-is-sorted",
          "title": "Two Sum II - Input Array Is Sorted",
          "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
          "difficulty": "medium"
        },
        {
          "id": "container-with-most-water",
          "title": "Container With Most Water",
          "url": "https://leetcode.com/problems/container-with-most-water/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-sliding-window",
      "name": "Sliding window",
      "whenToUse": "The problem asks about a continuous stretch of a string or list whose boundaries depend on a condition.",
      "problems": [
        {
          "id": "best-time-to-buy-and-sell-stock",
          "title": "Best Time to Buy and Sell Stock",
          "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
          "difficulty": "easy"
        },
        {
          "id": "longest-substring-without-repeating-characters",
          "title": "Longest Substring Without Repeating Characters",
          "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
          "difficulty": "medium"
        },
        {
          "id": "permutation-in-string",
          "title": "Permutation in String",
          "url": "https://leetcode.com/problems/permutation-in-string/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-stack",
      "name": "Stack",
      "whenToUse": "The problem involves nested pairs, unfinished operations, or earlier items that must be handled in reverse arrival order.",
      "problems": [
        {
          "id": "valid-parentheses",
          "title": "Valid Parentheses",
          "url": "https://leetcode.com/problems/valid-parentheses/",
          "difficulty": "easy"
        },
        {
          "id": "evaluate-reverse-polish-notation",
          "title": "Evaluate Reverse Polish Notation",
          "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
          "difficulty": "medium"
        },
        {
          "id": "daily-temperatures",
          "title": "Daily Temperatures",
          "url": "https://leetcode.com/problems/daily-temperatures/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-binary-search",
      "name": "Binary search",
      "whenToUse": "The problem asks you to locate a value in ordered data where a comparison can rule out half the remaining positions.",
      "problems": [
        {
          "id": "binary-search",
          "title": "Binary Search",
          "url": "https://leetcode.com/problems/binary-search/",
          "difficulty": "easy"
        },
        {
          "id": "search-a-2d-matrix",
          "title": "Search a 2D Matrix",
          "url": "https://leetcode.com/problems/search-a-2d-matrix/",
          "difficulty": "medium"
        },
        {
          "id": "search-in-rotated-sorted-array",
          "title": "Search in Rotated Sorted Array",
          "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-linked-list",
      "name": "Linked list",
      "whenToUse": "The input consists of items connected by next links, and the task asks you to change their order or connections.",
      "problems": [
        {
          "id": "reverse-linked-list",
          "title": "Reverse Linked List",
          "url": "https://leetcode.com/problems/reverse-linked-list/",
          "difficulty": "easy"
        },
        {
          "id": "merge-two-sorted-lists",
          "title": "Merge Two Sorted Lists",
          "url": "https://leetcode.com/problems/merge-two-sorted-lists/",
          "difficulty": "easy"
        },
        {
          "id": "reorder-list",
          "title": "Reorder List",
          "url": "https://leetcode.com/problems/reorder-list/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-trees",
      "name": "Trees (depth first and breadth first)",
      "whenToUse": "The input has parents and children, and the task concerns branches, depths, or levels.",
      "problems": [
        {
          "id": "invert-binary-tree",
          "title": "Invert Binary Tree",
          "url": "https://leetcode.com/problems/invert-binary-tree/",
          "difficulty": "easy"
        },
        {
          "id": "maximum-depth-of-binary-tree",
          "title": "Maximum Depth of Binary Tree",
          "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
          "difficulty": "easy"
        },
        {
          "id": "binary-tree-level-order-traversal",
          "title": "Binary Tree Level Order Traversal",
          "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-recursion-backtracking",
      "name": "Recursion and backtracking",
      "whenToUse": "The problem repeats the same task on smaller parts or asks you to explore possible choices and paths.",
      "problems": [
        {
          "id": "flood-fill",
          "title": "Flood Fill",
          "url": "https://leetcode.com/problems/flood-fill/",
          "difficulty": "easy"
        },
        {
          "id": "combination-sum",
          "title": "Combination Sum",
          "url": "https://leetcode.com/problems/combination-sum/",
          "difficulty": "medium"
        },
        {
          "id": "word-search",
          "title": "Word Search",
          "url": "https://leetcode.com/problems/word-search/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-sorting-intervals",
      "name": "Sorting and intervals",
      "whenToUse": "The problem concerns equal values or overlapping ranges whose relationships become clear when placed in order.",
      "problems": [
        {
          "id": "valid-anagram",
          "title": "Valid Anagram",
          "url": "https://leetcode.com/problems/valid-anagram/",
          "difficulty": "easy"
        },
        {
          "id": "merge-intervals",
          "title": "Merge Intervals",
          "url": "https://leetcode.com/problems/merge-intervals/",
          "difficulty": "medium"
        },
        {
          "id": "insert-interval",
          "title": "Insert Interval",
          "url": "https://leetcode.com/problems/insert-interval/",
          "difficulty": "medium"
        }
      ]
    },
    {
      "id": "dsa-dynamic-programming",
      "name": "Basic dynamic programming (one dimension only)",
      "whenToUse": "The problem asks for a count or best total along a sequence, with each position depending on answers for earlier positions.",
      "problems": [
        {
          "id": "climbing-stairs",
          "title": "Climbing Stairs",
          "url": "https://leetcode.com/problems/climbing-stairs/",
          "difficulty": "easy"
        },
        {
          "id": "min-cost-climbing-stairs",
          "title": "Min Cost Climbing Stairs",
          "url": "https://leetcode.com/problems/min-cost-climbing-stairs/",
          "difficulty": "easy"
        },
        {
          "id": "house-robber",
          "title": "House Robber",
          "url": "https://leetcode.com/problems/house-robber/",
          "difficulty": "medium"
        }
      ]
    }
  ];

export const DSA_PROBLEM_IDS: string[] = DSA_PATTERNS.flatMap((pattern) => pattern.problems.map((problem) => problem.id));
