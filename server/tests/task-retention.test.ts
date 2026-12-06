import { DailyTask } from "../src/models/DailyTask";
import { taskExpiry, taskWindow } from "../src/services/today/retention";
import { startTaskRetention } from "../src/services/today/maintenance";

afterEach(() => jest.restoreAllMocks());

it("rolls the four-date task window over at India midnight", () => {
  expect(taskWindow(new Date("2026-12-06T18:29:59Z"))).toEqual({ earliest: "2026-12-04", latest: "2026-12-07" });
  expect(taskWindow(new Date("2026-12-06T18:30:00Z"))).toEqual({ earliest: "2026-12-05", latest: "2026-12-08" });
});

it("expires tasks when their date becomes older than two days ago", () => {
  expect(taskExpiry("2026-12-06").toISOString()).toBe("2026-12-08T18:30:00.000Z");
  expect(taskExpiry("2026-12-31").toISOString()).toBe("2027-01-02T18:30:00.000Z");
  expect(DailyTask.schema.indexes()).toContainEqual([{ expiresAt: 1 }, expect.objectContaining({ expireAfterSeconds: 0 })]);
});

it("creates the TTL index and backfills legacy task expiry using a valid Mongoose pipeline", async () => {
  jest.spyOn(DailyTask, "createIndexes").mockResolvedValue([]);
  const realUpdate = DailyTask.updateMany;
  const backfill = jest.spyOn(DailyTask, "updateMany").mockImplementation((...args: unknown[]) => {
    // Construct the actual query, without executing against a database.
    Reflect.apply(realUpdate, DailyTask, args);
    return Promise.resolve({ acknowledged: true, matchedCount: 0, modifiedCount: 0, upsertedCount: 0, upsertedId: null }) as never;
  });
  await startTaskRetention();
  expect(DailyTask.createIndexes).toHaveBeenCalledTimes(1);
  expect(backfill).toHaveBeenCalledWith({ expiresAt: { $exists: false } }, [{ $set: {
    expiresAt: { $dateAdd: {
      startDate: { $dateFromString: { dateString: "$date", format: "%Y-%m-%d", timezone: "Asia/Kolkata" } },
      unit: "day", amount: 3, timezone: "Asia/Kolkata",
    } },
  } }], { updatePipeline: true });
});
