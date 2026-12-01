// The rules of the practice items, as plain functions (no database, so they are easy to test).
// He explains in his own words how he built an item; one AI call says which key points the answer covers; the code does the rest.

export const PRACTICE_PASS_PERCENT = 85;
export const ANSWER_MIN = 30; // characters: a shorter text is not an explanation
export const ANSWER_MAX = 1500;
export const TRIES_BEFORE_MODEL = 2; // the model answer opens after this many tries, even without passing

// what is stored for one item
export interface PracticeProgress {
  itemId: string;
  attempts: number;
  bestScore: number; // a percent
  passed: boolean;
  lastAnswer: string;
}

// the share of the key points the answer covered, as a whole percent
export function scorePercent(covered: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((Math.min(covered, total) / total) * 100);
}

export function isPass(percent: number): boolean {
  return percent >= PRACTICE_PASS_PERCENT;
}

// the model answer opens after he passes, or after his second try (so a low score never locks it for ever)
export function modelAnswerUnlocked(progress: PracticeProgress | undefined): boolean {
  if (!progress) return false;
  return progress.passed || progress.attempts >= TRIES_BEFORE_MODEL;
}

// the stored progress with this try added (a new list; nothing is changed in place)
export function addAttempt(list: PracticeProgress[], itemId: string, percent: number, answer: string): PracticeProgress[] {
  const before = list.find((item) => item.itemId === itemId);
  const next: PracticeProgress = {
    itemId,
    attempts: (before?.attempts ?? 0) + 1,
    bestScore: Math.max(before?.bestScore ?? 0, percent),
    passed: (before?.passed ?? false) || isPass(percent), // a pass is kept even if a later try scores lower
    lastAnswer: answer,
  };
  return [...list.filter((item) => item.itemId !== itemId), next];
}

// how many of these items he has passed
export function passedCount(list: PracticeProgress[], itemIds: string[]): number {
  return itemIds.filter((id) => list.some((item) => item.itemId === id && item.passed)).length;
}
