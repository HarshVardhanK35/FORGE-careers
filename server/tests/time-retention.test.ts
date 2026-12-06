import { WorkCorrection, WorkPresence } from "../src/models/WorkPresence";
import { timeWindow, timeExpiry, trimTimeEvents } from "../src/services/time/retention";
import type { PresenceEvent } from "../src/models/WorkPresence";

describe("seven India-date work log retention", () => {
  it("keeps today and six previous dates, rolling over at India midnight", () => {
    const before = timeWindow(new Date("2026-12-06T18:29:59Z"));
    expect(before.earliest).toBe("2026-11-30"); expect(before.latest).toBe("2026-12-06");
    const after = timeWindow(new Date("2026-12-06T18:30:00Z"));
    expect(after.earliest).toBe("2026-12-01"); expect(after.latest).toBe("2026-12-07");
    expect(after.cutoff.toISOString()).toBe("2026-11-30T18:30:00.000Z");
  });
  it("expires a date at midnight after its seventh retained calendar day", () => {
    expect(timeExpiry("2026-12-06").toISOString()).toBe("2026-12-12T18:30:00.000Z");
    expect(timeExpiry("2026-12-31").toISOString()).toBe("2027-01-06T18:30:00.000Z");
  });
  it("prunes long-running session history while preserving the state at the boundary", () => {
    const cutoff = new Date("2026-12-01T00:00:00+05:30");
    const events: PresenceEvent[] = [{ at: new Date("2026-11-28T10:00:00+05:30"), state: "active" }, { at: new Date("2026-12-02T10:00:00+05:30"), state: "idle" }];
    const copy = structuredClone(events);
    expect(trimTimeEvents(events, cutoff)).toEqual([{ at: cutoff, state: "active" }, events[1]]);
    expect(events).toEqual(copy);
  });
  it("does not duplicate an existing boundary event", () => {
    const cutoff = new Date("2026-12-01T00:00:00+05:30");
    const events: PresenceEvent[] = [{ at: new Date(cutoff.getTime() - 1000), state: "active" }, { at: cutoff, state: "idle" }];
    expect(trimTimeEvents(events, cutoff)).toEqual([events[1]]);
  });
  it("defines separate absolute-expiration TTL indexes on presence and corrections", () => {
    for (const model of [WorkPresence, WorkCorrection]) {
      expect(model.schema.indexes()).toContainEqual([expect.objectContaining({ expiresAt: 1 }), expect.objectContaining({ expireAfterSeconds: 0 })]);
      expect(model.schema.path("expiresAt").instance).toBe("Date");
    }
  });
});
