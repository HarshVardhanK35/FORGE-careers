import { DSA_PATTERNS, DSA_PROBLEM_IDS } from "../src/data/dsa/problems";
import { countSolved, setSolved } from "../src/services/dsa/rules";
import { buildView, emptyProgress } from "../src/services/roadmap/rules";

describe("the DSA problem list", () => {
  it("has 10 patterns with 3 problems each, 30 in all, none twice", () => {
    expect(DSA_PATTERNS).toHaveLength(10);
    for (const pattern of DSA_PATTERNS) expect(pattern.problems).toHaveLength(3);
    expect(DSA_PROBLEM_IDS).toHaveLength(30);
    expect(new Set(DSA_PROBLEM_IDS).size).toBe(30);
  });

  it("starts each pattern with an easy problem and ends it with a medium one, with a LeetCode link that matches the id", () => {
    for (const pattern of DSA_PATTERNS) {
      expect(pattern.problems[0].difficulty).toBe("easy");
      expect(pattern.problems[2].difficulty).toBe("medium");
      for (const problem of pattern.problems) expect(problem.url).toBe(`https://leetcode.com/problems/${problem.id}/`);
    }
  });

  it("keeps each problem with the idea it is usually solved by", () => {
    const hashing = DSA_PATTERNS.find((pattern) => pattern.id === "dsa-arrays-hashing")!;
    const sorting = DSA_PATTERNS.find((pattern) => pattern.id === "dsa-sorting-intervals")!;
    expect(hashing.problems.map((problem) => problem.id)).toContain("contains-duplicate");
    expect(sorting.problems.map((problem) => problem.id)).toContain("valid-anagram");
  });
});

describe("the DSA tracker rules", () => {
  it("ticks and unticks a problem without changing the list it was given", () => {
    const before = ["two-sum"];
    const after = setSolved(before, "valid-parentheses", true);
    expect(after).toEqual(["two-sum", "valid-parentheses"]);
    expect(before).toEqual(["two-sum"]);
    expect(setSolved(after, "two-sum", false)).toEqual(["valid-parentheses"]);
  });

  it("does not add the same problem twice", () => {
    expect(setSolved(["two-sum"], "two-sum", true)).toEqual(["two-sum"]);
  });

  it("counts only the problems that are in the list", () => {
    expect(countSolved(["two-sum", "not-a-problem"], DSA_PROBLEM_IDS)).toBe(1);
  });
});

describe("the DSA row of the Skills page", () => {
  it("counts the solved problems and is ready when all 30 are solved", () => {
    const progress = emptyProgress();
    const row = () => buildView(progress).projects.find((project) => project.id === "dsa-problems");
    expect(row()).toMatchObject({ flowsStudied: 0, flowsTotal: 30, ready: false });
    progress.dsaSolved = DSA_PROBLEM_IDS.slice(0, 5);
    expect(row()).toMatchObject({ flowsStudied: 5, flowsTotal: 30, ready: false });
    progress.dsaSolved = [...DSA_PROBLEM_IDS];
    expect(row()).toMatchObject({ flowsStudied: 30, ready: true });
  });

  it("has only the problem list in the DSA section", () => {
    const parts = buildView(emptyProgress()).projects.filter((project) => project.group === "dsa");
    expect(parts.map((project) => project.id)).toEqual(["dsa-problems"]);
  });
});
