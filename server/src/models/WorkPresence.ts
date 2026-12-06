import { Schema, model, Types } from "mongoose";

export type PresenceState = "active" | "idle" | "unavailable" | "connection" | "closed";
export interface PresenceEvent { at: Date; state: PresenceState }
export interface WorkPresenceData {
  userId: Types.ObjectId;
  tabId: string;
  seq: number;
  startedAt: Date;
  lastSeen: Date;
  closedAt: Date | null;
  events: PresenceEvent[];
  expiresAt: Date;
}

const event = new Schema<PresenceEvent>({
  at: { type: Date, required: true },
  state: { type: String, enum: ["active", "idle", "unavailable", "connection", "closed"], required: true },
}, { _id: false });
const schema = new Schema<WorkPresenceData>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  tabId: { type: String, required: true },
  seq: { type: Number, required: true },
  startedAt: { type: Date, required: true },
  lastSeen: { type: Date, required: true },
  closedAt: { type: Date, default: null },
  events: { type: [event], default: [] },
  expiresAt: { type: Date, required: true },
});
schema.index({ userId: 1, tabId: 1 }, { unique: true });
schema.index({ userId: 1, lastSeen: 1 });
schema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
export const WorkPresence = model<WorkPresenceData>("WorkPresence", schema);

// Only connection gaps can be reclassified. Original evidence is never rewritten.
const correctionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true },
  intervalId: { type: String, required: true },
  worked: { type: Boolean, required: true },
  expiresAt: { type: Date, required: true },
}, { timestamps: true });
correctionSchema.index({ userId: 1, date: 1, intervalId: 1 }, { unique: true });
correctionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
export const WorkCorrection = model("WorkCorrection", correctionSchema);
