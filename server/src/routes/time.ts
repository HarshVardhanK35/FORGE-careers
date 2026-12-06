import { Router } from "express";
import { z } from "zod";
import { protect, type AuthRequest } from "../middleware/protect";
import { WorkCorrection, WorkPresence } from "../models/WorkPresence";
import { buildTimeDay, IDLE_MS, transitionEvents } from "../services/time/rules";
import { indiaDay, indiaDayRange } from "../services/today/rules";
import { retainedDaySchema, timeExpiry, timeWindow, trimTimeEvents } from "../services/time/retention";
import { TIME_CONFIG } from "../services/time/config";

const router = Router();
router.use(protect);
router.get("/config", (_req, res) => { res.json(TIME_CONFIG); });
const signalSchema = z.object({
  tabId: z.string().uuid(), seq: z.number().int().min(1).max(Number.MAX_SAFE_INTEGER),
  state: z.enum(["active", "idle", "unavailable"]), close: z.boolean().default(false),
  idleForMs: z.number().int().min(0).max(IDLE_MS).default(IDLE_MS),
}).strict();

// Server timestamps are authoritative. Sequence checks ignore delayed/repeated requests.
router.post("/presence", async (req: AuthRequest, res) => {
  const parsed = signalSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ message: "Invalid tracking signal" }); return; }
  const { tabId, seq, state, close, idleForMs } = parsed.data;
  for (let attempt = 0; attempt < 4; attempt++) {
    const old = await WorkPresence.findOne({ userId: req.userId, tabId }).lean();
    if (old && old.seq >= seq) { res.sendStatus(204); return; }
    const now = new Date(Math.max(Date.now(), old?.lastSeen.getTime() ?? 0));
    const { cutoff } = timeWindow(now);
    const events = trimTimeEvents(transitionEvents(old?.events ?? [], state, now, old?.lastSeen, old?.closedAt, idleForMs), cutoff);
    const expiresAt = timeExpiry(indiaDay(now));
    if (close) events.push({ at: now, state: "closed" });
    if (!old) {
      try {
        await WorkPresence.create({ userId: req.userId, tabId, seq, startedAt: now, lastSeen: now, closedAt: close ? now : null, events, expiresAt });
        res.sendStatus(204); return;
      } catch (error) {
        if ((error as { code?: number }).code === 11000) continue;
        throw error;
      }
    }
    const updated = await WorkPresence.updateOne({ _id: old._id, userId: req.userId, seq: old.seq }, {
      $set: { seq, lastSeen: now, closedAt: close ? now : null, events, expiresAt, startedAt: new Date(Math.max(old.startedAt.getTime(), cutoff.getTime())) },
    });
    if (updated.matchedCount) { res.sendStatus(204); return; }
  }
  res.status(409).json({ message: "Tracking changed; the next signal will retry." });
});

async function dayView(userId: string | undefined, date: string) {
  const range = indiaDayRange(date);
  // Include neighbouring days for midnight splits and overnight gaps, without reading all history.
  const records = await WorkPresence.find({ userId, startedAt: { $lt: new Date(range.$lt.getTime() + 86_400_000) }, lastSeen: { $gte: new Date(range.$gte.getTime() - 86_400_000) } }).lean();
  const corrections = await WorkCorrection.find({ userId, date }).lean();
  return buildTimeDay(date, records, corrections);
}
router.get("/day", async (req: AuthRequest, res) => {
  const parsed = retainedDaySchema.safeParse(req.query.date ?? indiaDay());
  if (!parsed.success) { res.status(400).json({ message: `Choose one of the last ${TIME_CONFIG.retentionDays} India dates, including today.` }); return; }
  res.json(await dayView(req.userId, parsed.data));
});
const correctionSchema = z.object({ date: retainedDaySchema, intervalId: z.string().regex(/^\d{13}-\d{13}$/), worked: z.boolean() }).strict();
router.patch("/connection-gap", async (req: AuthRequest, res) => {
  const parsed = correctionSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ message: "Invalid gap correction" }); return; }
  const { date, intervalId, worked } = parsed.data;
  const view = await dayView(req.userId, date);
  if (!view.intervals.some((item) => item.id === intervalId && item.editable)) {
    res.status(409).json({ message: "Only a completed connection gap can be corrected. Refresh the log." }); return;
  }
  await WorkCorrection.findOneAndUpdate({ userId: req.userId, date, intervalId }, { $set: { worked, expiresAt: timeExpiry(date) } }, { upsert: true, runValidators: true });
  res.json(await dayView(req.userId, date));
});
export default router;
