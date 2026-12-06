export const TASK_CATEGORIES = ["Required skills", "Components Lab and CastWise", "Machine coding and DSA", "Behavioural and HR", "Moderate skills", "Other"] as const;
export type TaskCategory = typeof TASK_CATEGORIES[number];

export interface TaskDraft {
  title: string;
  category: TaskCategory;
  note: string;
  estimateMinutes: number | null;
}

export interface DailyTask extends TaskDraft {
  _id: string;
  date: string;
  done: boolean;
}

export interface DayChecklist {
  date: string;
  today: string;
  tasks: DailyTask[];
  applications: { count: number; goal: number; done: boolean };
}

export function nextDay(date: string, offset = 1): string {
  const day = new Date(`${date}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + offset);
  return day.toISOString().slice(0, 10);
}

export const TASK_ACTIONS = ["Learn", "Practise", "Revise"] as const;
export const TASK_SECTIONS = [
  { value: "required", label: "Required skills", category: "Required skills" },
  { value: "moderate", label: "Moderate skills", category: "Moderate skills" },
  { value: "skippable", label: "Skippable skills", category: "Other" },
  { value: "castwise", label: "CastWise and Components Lab", category: "Components Lab and CastWise" },
  { value: "machine-coding", label: "Machine coding", category: "Machine coding and DSA" },
  { value: "system-design", label: "System design", category: "Other" },
  { value: "behavioural", label: "Behavioural and HR", category: "Behavioural and HR" },
  { value: "dsa", label: "DSA", category: "Machine coding and DSA" },
  { value: "tips", label: "Job search tips", category: "Other" },
  { value: "career", label: "Career growth", category: "Other" },
] satisfies { value: string; label: string; category: TaskCategory }[];
