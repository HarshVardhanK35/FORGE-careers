export const CODE_REVIEW_LEVELS = [
  { id: "easy", label: "Basic" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
] as const;

export type CodeReviewDifficulty = typeof CODE_REVIEW_LEVELS[number]["id"];

// The read-only practice response from /roadmap/skills/:skillId/code-review.
export interface CodeReviewExercise {
  id: string;
  skillId: string;
  order: number;
  difficulty: "easy" | "medium" | "hard";
  title: string;
  topicIds: string[];
  scenario: string;
  environment: "node" | "browser";
  language: "javascript";
  html?: string;
  code: string;
  hint: { expectedBehavior: string[] };
  solution: {
    rootCause: string[];
    fixedCode: string;
    explanation: string[];
    checks: { action: string; expected: string }[];
  };
}
