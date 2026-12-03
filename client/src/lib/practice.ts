// Small helpers for the practice screens (Machine coding): the names of the parts, the level labels and the timer text.

import type { PracticeLevel } from "./types";

// the part ids are the ones of the server (data/roadmap.ts)
export const PART_NAMES: Record<string, string> = {
  "mc-classic": "Classic tasks with a time box",
  "sd-designs": "Common designs",
  "castwise-pitch": "Pitch and architecture: questions",
  "castwise-ai-review": "AI-written code review: questions",
  "castwise-design": "System design and decisions: questions",
  "castwise-interview": "Interview questions: typed tests",
  "hr-prep": "Behavioural and HR: questions",
};

// the section of the Skills page that a practice part belongs to, so that the back link returns to it
export const SKILLS_SECTION: Record<string, string> = {
  "mc-classic": "machine-coding",
  "sd-designs": "system-design",
};

// the CastWise parts that are read as notes: their practice list goes back to the notes, not to the Skills page
export const NOTES_NAMES: Record<string, string> = {
  "castwise-pitch": "Pitch and architecture",
  "castwise-ai-review": "AI-written code review",
  "castwise-design": "System design and decisions",
  "castwise-interview": "Trade-offs, interview questions and STAR stories",
  "hr-prep": "Behavioural and HR preparation",
};

// the CastWise questions are talked through as an interview answer, not built or designed
export function isTalk(partId: string): boolean {
  return partId.startsWith("castwise-") || partId.startsWith("hr-");
}

// the system design items are explained as a design, not as code that was built
export function isDesign(partId: string): boolean {
  return partId.startsWith("sd-");
}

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
