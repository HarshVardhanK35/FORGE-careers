import { getPartHint, getPracticeItem, getPracticeItems } from "../src/data/practice";
import { buildPracticePrompt, coveredNumbers } from "../src/services/practice/mark";
import { addAttempt, isPass, modelAnswerUnlocked, passedCount, scorePercent } from "../src/services/practice/rules";
import type { PracticeProgress } from "../src/services/practice/rules";
import { buildView, emptyProgress } from "../src/services/roadmap/rules";

describe("the classic machine coding tasks", () => {
  const tasks = getPracticeItems("mc-classic");

  it("has the 15 tasks, 5 basic, 7 intermediate and 3 hard", () => {
    expect(tasks).toHaveLength(15);
    expect(tasks.filter((task) => task.level === "basic")).toHaveLength(5);
    expect(tasks.filter((task) => task.level === "intermediate")).toHaveLength(7);
    expect(tasks.filter((task) => task.level === "hard")).toHaveLength(3);
  });

  it("gives every task a time box, 3 or 4 key points, a build plan and a verified model solution", () => {
    for (const task of tasks) {
      expect(task.timeMinutes).toBeGreaterThanOrEqual(30);
      expect(task.keyPoints.length).toBeGreaterThanOrEqual(3);
      expect(task.keyPoints.length).toBeLessThanOrEqual(4);
      expect(task.plan.length).toBeGreaterThanOrEqual(5);
      expect(task.model.code).toContain("export default function App");
      expect(task.model.followUps).toHaveLength(3);
      expect(task.model.spoken.split(/(?<=[.!?])\s+/).filter(Boolean)).toHaveLength(4);
    }
  });

  it("finds one item by its id", () => {
    expect(getPracticeItem("mc-todo")?.title).toBe("Todo list");
    expect(getPracticeItem("nothing")).toBeUndefined();
  });
});

describe("the system design items", () => {
  it("has six designs and the answer framework as a hint of the page, not as an item", () => {
    expect(getPracticeItems("sd-designs")).toHaveLength(6);
    expect(getPracticeItem("sd-framework")).toBeUndefined();
    const hint = getPartHint("sd-designs");
    expect(hint?.steps).toHaveLength(7);
    expect(hint?.timeSplit).toContain("Clarify");
    expect(getPartHint("mc-classic")).toBeNull();
  });

  it("gives every design a 45 minute time box, the 7 framework steps, 3 or 4 key points, a diagram and a four sentence opening", () => {
    for (const item of getPracticeItems("sd-designs")) {
      expect(item.timeMinutes).toBe(45);
      expect(item.plan).toHaveLength(7);
      item.plan.forEach((step, index) => expect(step.startsWith(`${index + 1}. `)).toBe(true));
      expect(item.keyPoints.length).toBeGreaterThanOrEqual(3);
      expect(item.keyPoints.length).toBeLessThanOrEqual(4);
      expect(item.model.code?.split("\n").length).toBeGreaterThanOrEqual(8);
      expect(Math.max(...(item.model.code ?? "").split("\n").map((line) => line.length))).toBeLessThanOrEqual(70);
      expect(item.model.followUps).toHaveLength(3);
      expect(item.model.spoken.split(/(?<=[.!?])\s+/).filter(Boolean)).toHaveLength(4);
    }
  });

  it("keeps the weak points of the signage design out of its key points and its spoken answer", () => {
    const signage = getPracticeItem("sd-signage")!;
    const said = [...signage.keyPoints, signage.model.spoken].join(" ").toLowerCase();
    expect(said).not.toContain("shared broker");
    expect(said).not.toContain("anyone holding");
  });
});

describe("the practice rules", () => {
  it("scores the share of key points covered", () => {
    expect(scorePercent(3, 4)).toBe(75);
    expect(scorePercent(4, 4)).toBe(100);
    expect(scorePercent(2, 3)).toBe(67);
    expect(scorePercent(0, 0)).toBe(0);
  });

  it("passes at 85 percent or more", () => {
    expect(isPass(84)).toBe(false);
    expect(isPass(85)).toBe(true);
    expect(isPass(100)).toBe(true);
  });

  it("opens the model answer after a pass or after the second try, never before", () => {
    expect(modelAnswerUnlocked(undefined)).toBe(false);
    const one: PracticeProgress = { itemId: "a", attempts: 1, bestScore: 50, passed: false, lastAnswer: "" };
    expect(modelAnswerUnlocked(one)).toBe(false);
    expect(modelAnswerUnlocked({ ...one, attempts: 2 })).toBe(true);
    expect(modelAnswerUnlocked({ ...one, passed: true })).toBe(true);
  });

  it("adds a try, keeps the best score and keeps a pass even when a later try scores lower", () => {
    let list = addAttempt([], "a", 100, "first");
    list = addAttempt(list, "a", 25, "second");
    expect(list).toHaveLength(1);
    expect(list[0]).toEqual({ itemId: "a", attempts: 2, bestScore: 100, passed: true, lastAnswer: "second" });
  });

  it("does not change the list it was given", () => {
    const before: PracticeProgress[] = [{ itemId: "a", attempts: 1, bestScore: 50, passed: false, lastAnswer: "x" }];
    addAttempt(before, "a", 75, "y");
    expect(before[0].attempts).toBe(1);
  });

  it("counts the passed items", () => {
    const list = addAttempt(addAttempt([], "a", 100, "x"), "b", 50, "y");
    expect(passedCount(list, ["a", "b", "c"])).toBe(1);
  });
});

describe("marking an explanation", () => {
  const task = getPracticeItem("mc-todo")!;

  it("builds a prompt with the key points and the answer as data", () => {
    const prompt = buildPracticePrompt(task, "I kept the tasks in one state array.");
    expect(prompt.user).toContain("1. ");
    expect(prompt.user).toContain(task.keyPoints[0]);
    expect(prompt.user).toContain("<answer>");
    expect(prompt.system).toContain("DATA");
  });

  it("counts only valid, distinct key point numbers", () => {
    expect(coveredNumbers({ covered: [3, 1, 1, 9, 2] }, 3)).toEqual([1, 2, 3]);
    expect(coveredNumbers({ covered: [] }, 3)).toEqual([]);
  });
});

describe("the Machine coding part rows", () => {
  it("counts the tasks he passed and is ready only when every task is passed", () => {
    const progress = emptyProgress();
    const classic = buildView(progress).projects.find((project) => project.id === "mc-classic");
    expect(classic).toMatchObject({ flowsStudied: 0, flowsTotal: 15, ready: false });

    for (const task of getPracticeItems("mc-classic")) progress.practice = addAttempt(progress.practice, task.id, 100, "x");
    const done = buildView(progress).projects.find((project) => project.id === "mc-classic");
    expect(done).toMatchObject({ flowsStudied: 15, flowsTotal: 15, ready: true });
  });

  it("leaves the parts without items as coming soon", () => {
    const castwise = buildView(emptyProgress()).projects.find((project) => project.id === "castwise-client");
    expect(castwise).toMatchObject({ flowsTotal: 0, ready: false });
  });

  it("has only the classic tasks in the Machine coding section", () => {
    const parts = buildView(emptyProgress()).projects.filter((project) => project.group === "machine-coding");
    expect(parts.map((project) => project.id)).toEqual(["mc-classic"]);
  });
});
