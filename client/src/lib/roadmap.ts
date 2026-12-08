// Small helpers for the Skills page: the wait countdown, the level state right now,
// and the one-line status of a skill. The server decides what is open; this only reads its answer.

import type { LevelState, RoadmapLevel, RoadmapProject, RoadmapSkill, SkillTier } from "./types";
import { Binary, Briefcase, Code2, Compass, Layers, MessageSquare, MonitorPlay, Target, TrendingUp, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const TIER_LABELS: Record<SkillTier, string> = {
  required: "REQUIRED",
  moderate: "MODERATE",
  skippable: "SKIPPABLE",
};

export const TIERS: SkillTier[] = ["required", "moderate", "skippable"];

export const TIER_DETAILS: Record<SkillTier, { icon: LucideIcon; description: string; mobileDescription: string }> = {
  required: { icon: Target, description: "Your interview foundations. Start here and build confidence through practice.", mobileDescription: "Build interview foundations." },
  moderate: { icon: Layers, description: "Strengthen your testing, debugging, security and delivery skills.", mobileDescription: "Strengthen supporting skills." },
  skippable: { icon: Compass, description: "Explore these after your core preparation is comfortable.", mobileDescription: "Explore after the essentials." },
};

// the sections after the skills, in order (their parts come from the server; the content of each part comes later)
export const PROJECT_SECTIONS: { group: RoadmapProject["group"]; title: string; note: string; mobileNote: string; icon: LucideIcon }[] = [
  { group: "castwise", title: "CASTWISE", icon: MonitorPlay, note: "Understand your project, explain its decisions and rebuild the core parts.", mobileNote: "Explain and rebuild CastWise." },
  { group: "machine-coding", title: "MACHINE CODING", icon: Code2, note: "Build common components from a blank file under interview conditions.", mobileNote: "Build interview components." },
  { group: "system-design", title: "SYSTEM DESIGN", icon: Workflow, note: "Practise requirements, architecture and the trade-offs behind a design.", mobileNote: "Practise design decisions." },
  { group: "behavioural", title: "BEHAVIOURAL AND HR", icon: MessageSquare, note: "Prepare your story, practise speaking and handle salary conversations.", mobileNote: "Prepare your interview story." },
  { group: "tips", title: "JOB SEARCH TIPS", icon: Briefcase, note: "Find opportunities, ask for referrals and improve your applications.", mobileNote: "Improve your job search." },
  { group: "career", title: "CAREER GROWTH", icon: TrendingUp, note: "Explore future roles and plan the skills that support your next steps.", mobileNote: "Plan your next career steps." },
  { group: "dsa", title: "DSA", icon: Binary, note: "Practise core patterns and keep track of the problems you solve.", mobileNote: "Practise problem-solving." },
];

// "2 h 40 min" (at least 1 min), from the time left in milliseconds
export function formatWait(msLeft: number): string {
  const minutes = Math.max(1, Math.ceil(msLeft / 60_000));
  const hours = Math.floor(minutes / 60);
  return hours > 0 ? `${hours} h ${minutes % 60} min` : `${minutes} min`;
}

// A level that was waiting becomes open when its time has come (the server says "waiting" until the page reloads).
export function stateNow(level: RoadmapLevel, now: number): LevelState {
  if (level.state === "waiting" && level.nextAttemptAt && new Date(level.nextAttemptAt).getTime() <= now) {
    return "open";
  }
  return level.state;
}

// the little mark of a level: locked, open, in progress, passed or skipped
export type MarkKind = "locked" | "open" | "progress" | "passed" | "skipped";

export function markOf(level: RoadmapLevel, now: number): MarkKind {
  const state = stateNow(level, now);
  if (state === "waiting") return "progress";
  if (state === "open" && level.attempts > 0) return "progress";
  return state;
}

export type StatusKind = "locked" | "passed" | "skipped" | "waiting" | "ready" | "soon" | "progress" | "new";

export interface SkillStatus {
  kind: StatusKind;
  text: string;
  tone: "muted" | "ok" | "warn" | "accent";
  // a small link in the row: "Unlock anyway" or "Take it now"
  action: "unlock" | "open" | null;
}

export function skillStatus(skill: RoadmapSkill, now: number): SkillStatus {
  const states = skill.levels.map((level) => stateNow(level, now));
  const skipped = skill.levels.find((_, index) => states[index] === "skipped");
  const waiting = skill.levels.find((_, index) => states[index] === "waiting");
  const open = skill.levels.find((_, index) => states[index] === "open");

  if (!skill.unlocked) return { kind: "locked", text: "Locked", tone: "muted", action: "unlock" };
  if (skill.notesOnly) {
    if (skill.topicsTotal > 0 && skill.topicsDone === skill.topicsTotal) {
      return { kind: "passed", text: "Notes completed", tone: "ok", action: null };
    }
    return { kind: skill.topicsDone > 0 ? "progress" : "new", text: "Notes only - questions later", tone: "accent", action: null };
  }
  if (states.every((state) => state === "passed")) return { kind: "passed", text: "All levels passed", tone: "ok", action: null };
  if (skipped) return { kind: "skipped", text: `L${skipped.level} skipped`, tone: "warn", action: "open" };
  if (waiting && waiting.nextAttemptAt) {
    const left = new Date(waiting.nextAttemptAt).getTime() - now;
    return { kind: "waiting", text: `L${waiting.level} · Next attempt in ${formatWait(left)}`, tone: "warn", action: null };
  }
  if (open) return { kind: "ready", text: `L${open.level} test ready`, tone: "accent", action: null };
  if (skill.topicsTotal === 0) return { kind: "soon", text: "Topics coming soon", tone: "muted", action: null };
  if (skill.topicsDone === skill.topicsTotal && skill.levels.every((level) => level.reason === "Questions coming soon")) {
    return { kind: "soon", text: "Questions coming soon", tone: "muted", action: null };
  }
  if (skill.topicsDone > 0) return { kind: "progress", text: "Topics in progress", tone: "accent", action: null };
  return { kind: "new", text: "Not started", tone: "accent", action: null };
}
