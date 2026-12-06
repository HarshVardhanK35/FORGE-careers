import { Schema, model, Types } from "mongoose";
import { TASK_CATEGORIES } from "../services/today/rules";

interface IDailyTask {
  userId: Types.ObjectId;
  date: string;
  title: string;
  category: typeof TASK_CATEGORIES[number];
  note: string;
  estimateMinutes: number | null;
  done: boolean;
  expiresAt: Date;
}

const schema = new Schema<IDailyTask>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true },
  title: { type: String, required: true, maxlength: 120 },
  category: { type: String, enum: TASK_CATEGORIES, required: true },
  note: { type: String, default: "", maxlength: 500 },
  estimateMinutes: { type: Number, default: null, min: 1, max: 1440 },
  done: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true },
}, { timestamps: true });

schema.index({ userId: 1, date: 1, createdAt: 1 });
schema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Only manual study tasks are stored. Application completion is calculated from applications.
export const DailyTask = model<IDailyTask>("DailyTask", schema);
