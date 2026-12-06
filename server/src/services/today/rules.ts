import { z } from "zod";

export const TASK_CATEGORIES = ["Required skills", "Components Lab and CastWise", "Machine coding and DSA", "Behavioural and HR", "Moderate skills", "Other"] as const;
const IST_OFFSET = 330 * 60_000;

export function indiaDay(now = new Date()): string {
  return new Date(now.getTime() + IST_OFFSET).toISOString().slice(0, 10);
}

export const daySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((day) => {
  const parsed = new Date(`${day}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === day;
}, "Invalid date");

// Use a half-open interval so midnight belongs to exactly one day.
export function indiaDayRange(day: string) {
  const start = new Date(`${day}T00:00:00+05:30`);
  return { $gte: start, $lt: new Date(start.getTime() + 86_400_000) };
}

export const taskFields = {
  title: z.string().trim().min(1).max(120),
  category: z.enum(TASK_CATEGORIES),
  note: z.string().trim().max(500),
  estimateMinutes: z.number().int().min(1).max(1440).nullable(),
};

export const createTaskSchema = z.object({
  date: daySchema,
  title: taskFields.title,
  category: taskFields.category.default("Required skills"),
  note: taskFields.note.default(""),
  estimateMinutes: taskFields.estimateMinutes.default(null),
}).strict();

export const updateTaskSchema = z.object({
  ...taskFields,
  date: daySchema,
  done: z.boolean(),
}).partial().strict().refine((body) => Object.keys(body).length > 0);
