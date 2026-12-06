import type { PresenceEvent, PresenceState, WorkPresenceData } from "../../models/WorkPresence";
import { indiaDayRange } from "../today/rules";
import { TIME_CONFIG } from "./config";

export const IDLE_MS = TIME_CONFIG.idleMs;
export const GRACE_MS = TIME_CONFIG.signOffGraceMs;
export const SIGNAL_TIMEOUT_MS = TIME_CONFIG.signalTimeoutMs;
type Presence = Pick<WorkPresenceData, "tabId" | "startedAt" | "lastSeen" | "closedAt" | "events">;
type SpanState = PresenceState | "grace";
type Span = { start: number; end: number; state: SpanState };
export interface TimeInterval {
  id: string;
  start: string;
  end: string;
  kind: "work" | "break";
  reason: "active" | "idle" | "unavailable" | "connection" | "closed" | "grace";
  corrected: boolean;
  editable: boolean;
}

// Backdate idle to the estimated last device activity, without rewriting an earlier gap.
export function transitionEvents(previous: PresenceEvent[], state: "active" | "idle" | "unavailable", now: Date, lastSeen?: Date, closedAt?: Date | null, idleForMs = IDLE_MS): PresenceEvent[] {
  const events = previous.map((event) => ({ at: new Date(event.at), state: event.state }));
  if (lastSeen && !closedAt && now.getTime() - lastSeen.getTime() > SIGNAL_TIMEOUT_MS) {
    events.push({ at: new Date(lastSeen), state: "connection" });
  }
  const last = events.at(-1);
  if (!last || last.state !== state) {
    const at = state === "idle" && last?.state === "active"
      ? Math.max(last.at.getTime(), now.getTime() - idleForMs)
      : now.getTime();
    events.push({ at: new Date(at), state });
  }
  return events;
}

export function buildTimeDay(date: string, records: Presence[], corrections: { intervalId: string; worked: boolean }[] = [], now = new Date()) {
  const bounds = indiaDayRange(date);
  const dayStart = bounds.$gte.getTime();
  const dayEnd = Math.min(bounds.$lt.getTime(), now.getTime());
  const spans: Span[] = [];
  let first = Infinity;
  let last = -Infinity;
  let live = false;
  let latest: Presence | undefined;
  for (const record of records) {
    const start = new Date(record.startedAt).getTime();
    const seen = new Date(record.lastSeen).getTime();
    const closed = record.closedAt ? new Date(record.closedAt).getTime() : null;
    if (start > now.getTime()) continue;
    first = Math.min(first, start);
    last = Math.max(last, seen);
    if (!latest || seen > new Date(latest.lastSeen).getTime() || (seen === new Date(latest.lastSeen).getTime() && !closed)) latest = record;
    const running = closed === null && now.getTime() - seen <= SIGNAL_TIMEOUT_MS;
    live ||= running;
    const end = closed ?? (running ? now.getTime() : seen);
    const events = record.events;
    events.forEach((event, index) => {
      const a = new Date(event.at).getTime();
      const b = index + 1 < events.length ? new Date(events[index + 1].at).getTime() : end;
      if (b > a) spans.push({ start: a, end: b, state: event.state });
    });
  }

  let signOff: number | null = null;
  let status: "working" | "idle" | "permission" | "closing" | "signed-off" | "disconnected" | "empty" = "empty";
  if (latest) {
    const close = latest.closedAt ? new Date(latest.closedAt).getTime() : null;
    if (live) {
      const current = spans.filter((span) => span.end === now.getTime()).map((span) => span.state);
      status = current.includes("active") ? "working" : current.includes("idle") ? "idle" : "permission";
    } else if (close !== null) {
      signOff = close + GRACE_MS;
      status = now.getTime() < signOff ? "closing" : "signed-off";
      const beforeClose = latest.events.filter((event) => event.state !== "closed").at(-1)?.state;
      // A return on any tab removes this provisional grace: only the latest closure gets it.
      if (beforeClose === "active") spans.push({ start: close, end: Math.min(now.getTime(), signOff), state: "grace" });
    } else {
      signOff = last + GRACE_MS;
      status = "disconnected";
    }
  }
  let observationEnd = live ? now.getTime() : signOff === null ? last : Math.min(now.getTime(), signOff);
  if (bounds.$lt.getTime() <= now.getTime()) {
    const closeTimes = records.flatMap((record) => record.events.filter((event) => event.state === "closed")
      .map((event) => new Date(event.at).getTime())).filter((time) => time < bounds.$lt.getTime());
    const finalClose = Math.max(...closeTimes);
    const otherPresence = spans.some((span) => !["closed", "connection"].includes(span.state)
      && span.end > finalClose && span.start < bounds.$lt.getTime());
    // A return on the following date does not turn yesterday's final sign-off into a day-long break.
    if (Number.isFinite(finalClose) && !otherPresence) {
      observationEnd = Math.min(observationEnd, finalClose + GRACE_MS);
      const beforeClose = records.flatMap((record) => record.events)
        .filter((event) => new Date(event.at).getTime() <= finalClose && event.state !== "closed")
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())[0];
      if (beforeClose?.state === "active") spans.push({ start: finalClose, end: finalClose + GRACE_MS, state: "grace" });
    }
  }
  let from = Math.max(first, dayStart);
  if (first < dayStart && !spans.some((span) => !["closed", "connection"].includes(span.state) && span.start <= dayStart && span.end > dayStart)) {
    const starts = records.flatMap((record) => [new Date(record.startedAt).getTime(), ...record.events
      .filter((event) => !["closed", "connection"].includes(event.state)).map((event) => new Date(event.at).getTime())])
      .filter((time) => time >= dayStart && time <= dayEnd);
    from = Math.min(...starts);
  }
  const to = Math.min(observationEnd, dayEnd);
  const points = new Set<number>([from, to]);
  for (const span of spans) {
    if (span.end > from && span.start < to) {
      points.add(Math.max(from, span.start));
      points.add(Math.min(to, span.end));
    }
  }
  const sorted = [...points].filter(Number.isFinite).sort((a, b) => a - b);
  const raw: Span[] = [];
  for (let i = 0; i + 1 < sorted.length; i++) {
    const start = sorted[i], end = sorted[i + 1];
    if (end <= start || start < from || end > to) continue;
    const covering = spans.filter((span) => span.start <= start && span.end >= end);
    const states = covering.map((span) => span.state);
    let state: SpanState;
    if (states.includes("active")) state = "active";
    else if (states.includes("grace")) state = "grace";
    else if (states.includes("idle")) state = "idle";
    else if (states.includes("unavailable")) state = "unavailable";
    else if (states.includes("connection")) state = "connection";
    else {
      const previous = records.filter((record) => new Date(record.lastSeen).getTime() <= start)
        .sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime())[0];
      state = previous?.closedAt || states.includes("closed") ? "closed" : "connection";
    }
    const previous = raw.at(-1);
    if (previous?.state === state && previous.end === start) previous.end = end;
    else raw.push({ start, end, state });
  }
  const intervals: TimeInterval[] = raw.map((span) => {
    const id = `${span.start}-${span.end}`;
    const corrected = span.state === "connection" && corrections.some((item) => item.intervalId === id && item.worked);
    return {
      id, start: new Date(span.start).toISOString(), end: new Date(span.end).toISOString(),
      kind: span.state === "active" || span.state === "grace" || corrected ? "work" : "break",
      reason: span.state, corrected,
      // Only completed connection gaps can be corrected; idle and tab-close breaks stay strict.
      editable: span.state === "connection" && span.end <= last,
    };
  });
  const duration = (kind: "work" | "break") => intervals.filter((item) => item.kind === kind)
    .reduce((sum, item) => sum + new Date(item.end).getTime() - new Date(item.start).getTime(), 0);
  const present = intervals.length > 0;
  return {
    date, timezone: TIME_CONFIG.timezone, status: present ? (dayEnd < now.getTime() ? "signed-off" : status) : "empty",
    signIn: present ? new Date(from).toISOString() : null,
    signOff: present && bounds.$lt.getTime() <= now.getTime() ? new Date(to).toISOString()
      : present && !live && signOff !== null && now.getTime() >= signOff ? new Date(Math.min(signOff, bounds.$lt.getTime())).toISOString() : null,
    workMs: duration("work"), breakMs: duration("break"), intervals,
    approximate: true,
  };
}
