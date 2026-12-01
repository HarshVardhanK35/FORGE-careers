// Small helpers for the practice screens (Machine coding): the names of the parts, the level labels and the timer text.

import type { PracticeLevel } from "./types";

// the part ids are the ones of the server (data/roadmap.ts)
export const PART_NAMES: Record<string, string> = {
  "mc-classic": "Classic tasks with a time box",
};

export const LEVEL_LABELS: Record<PracticeLevel, string> = {
  basic: "Basic",
  intermediate: "Mid",
  hard: "Hard",
};

export const LEVEL_FILTERS: { value: PracticeLevel | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "basic", label: "Basic" },
  { value: "intermediate", label: "Mid" },
  { value: "hard", label: "Hard" },
];

// "45:00" from a number of seconds
export function formatClock(totalSeconds: number): string {
  const seconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
