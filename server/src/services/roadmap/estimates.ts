import { getNotes } from "../../data/content";
import type { RoadmapTopic } from "../../data/roadmap";

export interface TimeRange {
  learningMin: number;
  learningMax: number;
  practiceMin: number;
  practiceMax: number;
}
export interface StudyEstimate extends TimeRange {
  basis: "content" | "provisional";
}

// Planning budgets for a first pass, not measured reading times or promises of mastery.
// Learning includes understanding examples and explaining the idea; practice means writing it independently.
const LIGHT: TimeRange = { learningMin: 10, learningMax: 20, practiceMin: 10, practiceMax: 20 };
const NORMAL: TimeRange = { learningMin: 20, learningMax: 35, practiceMin: 20, practiceMax: 40 };
const DEEP: TimeRange = { learningMin: 35, learningMax: 55, practiceMin: 40, practiceMax: 65 };

// These skills have no agreed topic list yet: replace their broad budgets when topics arrive.
const PROVISIONAL: Record<string, TimeRange> = {
  "redux-toolkit": { learningMin: 180, learningMax: 300, practiceMin: 240, practiceMax: 420 },
  accessibility: { learningMin: 180, learningMax: 300, practiceMin: 180, practiceMax: 360 },
  "reviewing-ai-code": { learningMin: 120, learningMax: 240, practiceMin: 180, practiceMax: 360 },
  playwright: { learningMin: 240, learningMax: 360, practiceMin: 300, practiceMax: 480 },
  nextjs: { learningMin: 360, learningMax: 600, practiceMin: 420, practiceMax: 720 },
};

export function defaultTopicEstimate(topic: RoadmapTopic): StudyEstimate {
  const notes = getNotes(topic.id);
  if (!notes) return { ...(topic.priority === "must" ? NORMAL : LIGHT), basis: "provisional" };
  const words = notes.explanation.flatMap((section) => section.points).join(" ").split(/\s+/).length;
  const budget = words >= 550 || notes.examples.length >= 3 ? DEEP : words < 250 ? LIGHT : NORMAL;
  return { ...budget, basis: "content" };
}

export function skillEstimate(skillId: string, topics: StudyEstimate[]): StudyEstimate {
  if (!topics.length) return { ...(PROVISIONAL[skillId] ?? { learningMin: 120, learningMax: 240, practiceMin: 120, practiceMax: 240 }), basis: "provisional" };
  return {
    learningMin: topics.reduce((sum, topic) => sum + topic.learningMin, 0),
    learningMax: topics.reduce((sum, topic) => sum + topic.learningMax, 0),
    practiceMin: topics.reduce((sum, topic) => sum + topic.practiceMin, 0),
    practiceMax: topics.reduce((sum, topic) => sum + topic.practiceMax, 0),
    basis: topics.some((topic) => topic.basis === "provisional") ? "provisional" : "content",
  };
}

