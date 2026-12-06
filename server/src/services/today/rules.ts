import { z } from "zod";
import { taskWindow } from "./retention";
import { todayKeyIst } from "../../utils/dates";
export { todayKeyIst as indiaDay, indiaDayRange } from "../../utils/dates";

export const TASK_CATEGORIES = ["Required skills", "Components Lab and CastWise", "Machine coding and DSA", "Behavioural and HR", "Moderate skills", "Other"] as const;

export const daySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((day) => {
  const parsed = new Date(`${day}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === day;
}, "Invalid date");


export const taskDaySchema = daySchema.refine((date) => {
  const { earliest, latest } = taskWindow();
  return date >= earliest && date <= latest;
}, "Choose two days ago, yesterday, today or tomorrow.");

export const taskFields = {
  title: z.string().trim().min(1).max(120),
  category: z.enum(TASK_CATEGORIES),
  note: z.string().trim().max(500),
  estimateMinutes: z.number().int().min(1).max(1440).nullable(),
};

export const createTaskSchema = z.object({
  date: taskDaySchema.refine((date) => date >= todayKeyIst(), "New tasks can only be added for today or tomorrow."),
  title: taskFields.title,
  category: taskFields.category.default("Required skills"),
  note: taskFields.note.default(""),
  estimateMinutes: taskFields.estimateMinutes.default(null),
}).strict();

export const updateTaskSchema = z.object({
  ...taskFields,
  date: taskDaySchema,
  done: z.boolean(),
}).partial().strict().refine((body) => Object.keys(body).length > 0);
