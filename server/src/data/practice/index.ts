// Lookups for the practice items of the Machine coding section (more parts can be added the same way).

import { CLASSIC_TASKS } from "./classic";
import type { PracticeItem, PracticePartId } from "./types";

const ITEMS: PracticeItem[] = [...CLASSIC_TASKS];

export function getPracticeItems(partId: string): PracticeItem[] {
  return ITEMS.filter((item) => item.partId === partId);
}

export function getPracticeItem(itemId: string): PracticeItem | undefined {
  return ITEMS.find((item) => item.id === itemId);
}

// the parts that have practice items (these parts count "done" tasks instead of studied flows)
export function practicePartIds(): PracticePartId[] {
  return [...new Set(ITEMS.map((item) => item.partId))];
}

export type { PracticeItem, PracticePartId } from "./types";
