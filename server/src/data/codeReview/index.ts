import { JAVASCRIPT_CODE_REVIEWS } from "../skills/javascript/codeReview";
import type { CodeReviewExercise } from "./types";

const BANKS = new Map<string, CodeReviewExercise[]>([
  ["javascript", JAVASCRIPT_CODE_REVIEWS],
]);

export function getCodeReviews(skillId: string): CodeReviewExercise[] {
  return BANKS.get(skillId) ?? [];
}
