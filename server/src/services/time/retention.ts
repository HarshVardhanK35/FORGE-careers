import type { PresenceEvent } from "../../models/WorkPresence";
import { daySchema, indiaDay, indiaDayRange } from "../today/rules";
import { TIME_CONFIG } from "./config";

const DAY_MS = 86_400_000;
export const RETAINED_DAYS = TIME_CONFIG.retentionDays;

export function timeWindow(now = new Date()) {
  const latest = indiaDay(now);
  const earliest = indiaDay(new Date(now.getTime() - (RETAINED_DAYS - 1) * DAY_MS));
  return { earliest, latest, cutoff: indiaDayRange(earliest).$gte };
}
export function timeExpiry(date: string): Date {
  return new Date(indiaDayRange(date).$gte.getTime() + RETAINED_DAYS * DAY_MS);
}
export const retainedDaySchema = daySchema.refine((date) => {
  const { earliest, latest } = timeWindow();
  return date >= earliest && date <= latest;
}, `Only the last ${RETAINED_DAYS} India dates are available`);

// Preserve the state at the retention boundary, not the expired event history.
export function trimTimeEvents(events: PresenceEvent[], cutoff: Date): PresenceEvent[] {
  const kept = events.filter((event) => new Date(event.at).getTime() >= cutoff.getTime());
  const preceding = events.filter((event) => new Date(event.at).getTime() < cutoff.getTime()).at(-1);
  return preceding && (!kept.length || new Date(kept[0].at).getTime() > cutoff.getTime())
    ? [{ at: cutoff, state: preceding.state }, ...kept] : kept;
}
