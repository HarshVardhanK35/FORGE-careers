import { WorkCorrection, WorkPresence } from "../../models/WorkPresence";
import { RETAINED_DAYS, timeWindow, trimTimeEvents } from "./retention";
import { TIME_CONFIG } from "./config";

export async function cleanTimeHistory(now = new Date()) {
  const { cutoff } = timeWindow(now);
  // TTL is asynchronous; this also clears expired legacy records on startup.
  await Promise.all([
    WorkPresence.deleteMany({ expiresAt: { $lte: now } }),
    WorkCorrection.deleteMany({ expiresAt: { $lte: now } }),
  ]);
  const longSessions = await WorkPresence.find({ startedAt: { $lt: cutoff }, expiresAt: { $gt: now } }).lean();
  if (longSessions.length) await WorkPresence.bulkWrite(longSessions.map((record) => ({ updateOne: {
    filter: { _id: record._id, seq: record.seq },
    update: { $set: { startedAt: cutoff, events: trimTimeEvents(record.events, cutoff) } },
  } })));
}

export async function prepareTimeRetention() {
  await Promise.all([WorkPresence.createIndexes(), WorkCorrection.createIndexes()]);
  // Existing tracking documents predate expiresAt. Backfill automatically; no manual migration needed.
  await WorkPresence.updateMany({ expiresAt: { $exists: false } }, [{ $set: { expiresAt: {
    $dateAdd: { startDate: { $dateTrunc: { date: "$lastSeen", unit: "day", timezone: TIME_CONFIG.timezone } }, unit: "day", amount: RETAINED_DAYS, timezone: TIME_CONFIG.timezone },
  } } }], { updatePipeline: true });
  await WorkCorrection.updateMany({ expiresAt: { $exists: false } }, [{ $set: { expiresAt: {
    $dateAdd: { startDate: { $dateFromString: { dateString: "$date", format: "%Y-%m-%d", timezone: TIME_CONFIG.timezone } }, unit: "day", amount: RETAINED_DAYS, timezone: TIME_CONFIG.timezone },
  } } }], { updatePipeline: true });
  await cleanTimeHistory();
}

export async function startTimeRetention() {
  await prepareTimeRetention();
  const timer = setInterval(() => { void cleanTimeHistory().catch(() => console.error("Time history cleanup failed; it will retry.")); }, 60 * 60_000);
  timer.unref();
}
