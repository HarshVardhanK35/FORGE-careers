import { buildTimeDay, transitionEvents } from "../src/services/time/rules";
import type { PresenceEvent, PresenceState } from "../src/models/WorkPresence";

const at = (clock: string, day = "2026-12-06") => new Date(`${day}T${clock}:00+05:30`);
function presence(start: string, seen: string, close = false, events?: PresenceEvent[], day = "2026-12-06") {
  return { tabId: `${start}-${seen}`, startedAt: at(start, day), lastSeen: at(seen, day), closedAt: close ? at(seen, day) : null,
    events: events ?? [{ at: at(start, day), state: "active" as PresenceState }, ...(close ? [{ at: at(seen, day), state: "closed" as PresenceState }] : [])] };
}
const minutes = (value: number) => value / 60_000;

describe("work time accounting", () => {
  it("adds ten minutes after the final explicit tab close", () => {
    const view = buildTimeDay("2026-12-06", [presence("09:00", "09:10", true)], [], at("10:00"));
    expect(minutes(view.workMs)).toBe(20);
    expect(view.signOff).toBe(at("09:20").toISOString());
    expect(view.status).toBe("signed-off");
  });
  it("accrues only elapsed grace while sign-off is still pending", () => {
    const view = buildTimeDay("2026-12-06", [presence("09:00", "09:10", true)], [], at("09:15"));
    expect(minutes(view.workMs)).toBe(15);
    expect(view.status).toBe("closing");
    expect(view.signOff).toBeNull();
  });
  it.each([["09:15", 5], ["09:25", 15]])("turns the full closure gap into a break on return at %s", (time, gap) => {
    const view = buildTimeDay("2026-12-06", [presence("09:00", "09:10", true), presence(time, "10:00")], [], at("10:00"));
    expect(minutes(view.breakMs)).toBe(gap);
    expect(minutes(view.workMs)).toBe(60 - gap);
    expect(view.intervals.find((item) => item.reason === "closed")?.editable).toBe(false);
  });
  it("unions concurrent tabs rather than adding their durations", () => {
    const view = buildTimeDay("2026-12-06", [presence("09:00", "10:00", true), presence("09:10", "10:30")], [], at("10:30"));
    expect(minutes(view.workMs)).toBe(90);
    expect(view.breakMs).toBe(0);
  });
  it("does not sign off while any other tab is still reporting", () => {
    const view = buildTimeDay("2026-12-06", [presence("09:00", "09:59"), presence("09:10", "10:00", true)], [], at("10:00"));
    expect(view.status).toBe("working");
    expect(view.signOff).toBeNull();
  });
  it("backdates five-minute idle detection to the estimated last activity", () => {
    const events = transitionEvents([{ at: at("09:00"), state: "active" }], "idle", at("09:20"), at("09:19"));
    expect(events.at(-1)).toEqual({ at: at("09:15"), state: "idle" });
    events.push({ at: at("09:40"), state: "active" });
    const view = buildTimeDay("2026-12-06", [presence("09:00", "10:00", false, events)], [], at("10:00"));
    expect(minutes(view.breakMs)).toBe(25);
    expect(minutes(view.workMs)).toBe(35);
  });
  it("does not subtract ten worked minutes when the screen is locked immediately", () => {
    const events = transitionEvents([{ at: at("09:00"), state: "active" }], "idle", at("09:20"), at("09:19"), null, 0);
    expect(events.at(-1)?.at).toEqual(at("09:20"));
  });
  it("marks a lost-signal gap as break, permitting only that completed gap to be corrected", () => {
    const events = transitionEvents([{ at: at("09:00"), state: "active" }], "active", at("09:30"), at("09:10"));
    const row = presence("09:00", "10:00", false, events);
    const view = buildTimeDay("2026-12-06", [row], [], at("10:00"));
    const gap = view.intervals.find((item) => item.reason === "connection")!;
    expect(minutes(view.breakMs)).toBe(20);
    expect(gap.editable).toBe(true);
    const corrected = buildTimeDay("2026-12-06", [row], [{ intervalId: gap.id, worked: true }], at("10:00"));
    expect(minutes(corrected.workMs)).toBe(60);
    expect(corrected.intervals.find((item) => item.id === gap.id)?.corrected).toBe(true);
    expect(row.events).toEqual(events);
  });
  it("does not count an unrecovered outage as active work", () => {
    const view = buildTimeDay("2026-12-06", [presence("09:00", "09:10")], [], at("09:30"));
    expect(minutes(view.workMs)).toBe(10);
    expect(view.intervals.find((item) => item.reason === "connection")?.editable).toBe(false);
  });
  it("does not allow a correction to change ordinary idle time", () => {
    const record = presence("09:00", "10:00", false, [{ at: at("09:00"), state: "idle" }]);
    const first = buildTimeDay("2026-12-06", [record], [], at("10:00"));
    const view = buildTimeDay("2026-12-06", [record], [{ intervalId: first.intervals[0].id, worked: true }], at("10:00"));
    expect(view.workMs).toBe(0);
    expect(view.intervals[0].editable).toBe(false);
  });
  it("excludes unavailable device detection from verified work", () => {
    const view = buildTimeDay("2026-12-06", [presence("09:00", "10:00", false, [{ at: at("09:00"), state: "unavailable" }])], [], at("10:00"));
    expect(view.workMs).toBe(0);
    expect(view.status).toBe("permission");
  });
  it("splits work at India midnight and records the seven-hour overnight gap", () => {
    const first = presence("12:00", "00:05", true);
    first.lastSeen = at("00:05", "2026-12-07"); first.closedAt = first.lastSeen;
    first.events = [{ at: first.startedAt, state: "active" }, { at: first.lastSeen, state: "closed" }];
    const second = presence("07:05", "07:30", false, undefined, "2026-12-07");
    const rows = [first, second];
    const day1 = buildTimeDay("2026-12-06", rows, [], at("07:30", "2026-12-07"));
    const day2 = buildTimeDay("2026-12-07", rows, [], at("07:30", "2026-12-07"));
    expect(minutes(day1.workMs)).toBe(720);
    expect(day1.signOff).toBe(at("00:00", "2026-12-07").toISOString());
    expect(minutes(day2.workMs)).toBe(30);
    expect(minutes(day2.breakMs)).toBe(420);
    expect(day2.signIn).toBe(at("00:00", "2026-12-07").toISOString());
  });
  it("returns empty days without inventing past records", () => {
    const view = buildTimeDay("2026-12-05", [], [], at("10:00"));
    expect(view.intervals).toEqual([]);
    expect(view.signIn).toBeNull(); expect(view.workMs).toBe(0);
  });
  it("keeps yesterday's final sign-off when a new visit starts the next morning", () => {
    const rows = [presence("09:00", "09:10", true), presence("07:00", "07:30", false, undefined, "2026-12-07")];
    const view = buildTimeDay("2026-12-06", rows, [], at("07:30", "2026-12-07"));
    expect(minutes(view.workMs)).toBe(20);
    expect(view.breakMs).toBe(0);
    expect(view.signOff).toBe(at("09:20").toISOString());
  });
  it("starts a new day at the morning visit when yesterday ended before midnight", () => {
    const rows = [presence("09:00", "09:10", true), presence("07:00", "07:30", false, undefined, "2026-12-07")];
    const view = buildTimeDay("2026-12-07", rows, [], at("07:30", "2026-12-07"));
    expect(view.signIn).toBe(at("07:00", "2026-12-07").toISOString());
    expect(minutes(view.workMs)).toBe(30);
    expect(view.breakMs).toBe(0);
  });
});
