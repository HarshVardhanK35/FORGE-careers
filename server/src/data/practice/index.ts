// Lookups for the practice items of the Machine coding section (more parts can be added the same way).

import { CLASSIC_TASKS } from "./classic";
import { CASTWISE_AI_REVIEW_QUESTIONS } from "./castwiseAiReview";
import { CASTWISE_DESIGN_QUESTIONS } from "./castwiseDesign";
import { CASTWISE_INTERVIEW_QUESTIONS } from "./castwiseInterview";
import { CASTWISE_PITCH_QUESTIONS } from "./castwisePitch";
import { HR_QUESTIONS } from "./hrPractice";
import { SYSTEM_DESIGN_HINT } from "./framework";
import type { PartHint } from "./framework";
import { SYSTEM_DESIGN_ITEMS } from "./systemDesign";
import type { PracticeItem, PracticePartId } from "./types";

const ITEMS: PracticeItem[] = [...CLASSIC_TASKS, ...SYSTEM_DESIGN_ITEMS, ...CASTWISE_PITCH_QUESTIONS, ...CASTWISE_AI_REVIEW_QUESTIONS, ...CASTWISE_DESIGN_QUESTIONS, ...CASTWISE_INTERVIEW_QUESTIONS, ...HR_QUESTIONS];

export function getPracticeItems(partId: string): PracticeItem[] {
  return ITEMS.filter((item) => item.partId === partId);
}

// a hint that a part shows above its list (the answer framework on the Common designs page), or null
export function getPartHint(partId: string): PartHint | null {
  return partId === "sd-designs" ? SYSTEM_DESIGN_HINT : null;
}

export function getPracticeItem(itemId: string): PracticeItem | undefined {
  return ITEMS.find((item) => item.id === itemId);
}

// the parts that have practice items (these parts count "done" tasks instead of studied flows)
export function practicePartIds(): PracticePartId[] {
  return [...new Set(ITEMS.map((item) => item.partId))];
}

export type { PartHint } from "./framework";
export type { PracticeItem, PracticePartId } from "./types";
