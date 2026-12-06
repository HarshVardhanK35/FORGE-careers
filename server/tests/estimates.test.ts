import { ROADMAP_SKILLS } from "../src/data/roadmap";
import { defaultTopicEstimate } from "../src/services/roadmap/estimates";
import { buildView, emptyProgress } from "../src/services/roadmap/rules";

describe("default skill study time estimates", () => {
  it("covers all three tiers, sums topic ranges and excludes project sections", () => {
    const view = buildView(emptyProgress());
    expect(new Set(view.skills.map((skill) => skill.tier))).toEqual(new Set(["required", "moderate", "skippable"]));
    for (const skill of view.skills) {
      for (const topic of skill.topics) {
        const range = topic.estimate;
        expect(range.basis).toMatch(/^(content|provisional)$/);
        expect(range.learningMin).toBeGreaterThan(0);
        expect(range.practiceMin).toBeGreaterThanOrEqual(0);
        expect(range.learningMax).toBeGreaterThanOrEqual(range.learningMin);
        expect(range.practiceMax).toBeGreaterThanOrEqual(range.practiceMin);
      }
      if (skill.topics.length) {
        for (const key of ["learningMin", "learningMax", "practiceMin", "practiceMax"] as const) {
          expect(skill.estimate[key]).toBe(skill.topics.reduce((sum, topic) => sum + topic.estimate[key], 0));
        }
      } else {
        expect(skill.estimate.basis).toBe("provisional");
        expect(skill.estimate.learningMin + skill.estimate.practiceMin).toBeGreaterThan(0);
      }
    }
    for (const project of view.projects) expect(project).not.toHaveProperty("estimate");
  });
  it("uses broader budgets for deeper notes rather than the skill tier alone", () => {
    const topics = ROADMAP_SKILLS.flatMap((skill) => skill.topics);
    const deep = defaultTopicEstimate(topics.find((topic) => topic.id === "react-useeffect")!);
    const light = defaultTopicEstimate(topics.find((topic) => topic.id === "js-map-set")!);
    expect(deep.learningMax + deep.practiceMax).toBeGreaterThan(light.learningMax + light.practiceMax);
  });
  it("ignores legacy custom values and uses the original default ranges", () => {
    const progress = Object.assign(emptyProgress(), {
      timeEstimates: [{ topicId: "js-closures", learningMin: 1, learningMax: 2, practiceMin: 1, practiceMax: 2 }],
    });
    expect(buildView(progress).skills).toEqual(buildView(emptyProgress()).skills);
  });
  it("does not change completion, unlocks or attempts when calculating estimates", () => {
    const progress = emptyProgress();
    const previous = structuredClone(progress);
    buildView(progress);
    expect(progress).toEqual(previous);
  });
  it("provides provisional topic ranges while notes are missing", () => {
    const estimate = defaultTopicEstimate({ id: "future-topic", title: "Future topic", category: "Basics", priority: "must" });
    expect(estimate.basis).toBe("provisional");
    expect(estimate.learningMin + estimate.practiceMin).toBeGreaterThan(0);
  });
});
