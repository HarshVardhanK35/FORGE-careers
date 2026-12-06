import { WorkPresence, WorkCorrection } from "../src/models/WorkPresence";
import { cleanTimeHistory, startTimeRetention } from "../src/services/time/maintenance";
import { timeWindow } from "../src/services/time/retention";

jest.mock("../src/models/WorkPresence", () => ({
  WorkPresence: { createIndexes: jest.fn(), updateMany: jest.fn(), deleteMany: jest.fn(), find: jest.fn(), bulkWrite: jest.fn() },
  WorkCorrection: { createIndexes: jest.fn(), updateMany: jest.fn(), deleteMany: jest.fn() },
}));
describe("automatic tracking history maintenance", () => {
  beforeEach(() => {
    jest.clearAllMocks(); jest.useFakeTimers();
    jest.mocked(WorkPresence.find).mockReturnValue({ lean: async () => [] } as never);
  });
  afterEach(() => { jest.clearAllTimers(); jest.useRealTimers(); });
  it("creates TTL indexes and backfills both legacy collections before periodic cleanup", async () => {
    // Construct real Mongoose queries without executing them against MongoDB.
    // Plain mocks otherwise hide Mongoose's required pipeline opt-in.
    const realModels = jest.requireActual<typeof import("../src/models/WorkPresence")>("../src/models/WorkPresence");
    for (const name of ["WorkPresence", "WorkCorrection"] as const) {
      jest.mocked(({ WorkPresence, WorkCorrection })[name].updateMany).mockImplementationOnce((...args: unknown[]) => {
        Reflect.apply(realModels[name].updateMany, realModels[name], args);
        return Promise.resolve({ acknowledged: true, matchedCount: 0, modifiedCount: 0, upsertedCount: 0, upsertedId: null }) as never;
      });
    }
    await startTimeRetention();
    expect(WorkPresence.createIndexes).toHaveBeenCalledTimes(1);
    expect(WorkCorrection.createIndexes).toHaveBeenCalledTimes(1);
    for (const model of [WorkPresence, WorkCorrection]) {
      expect(model.updateMany).toHaveBeenCalledWith({ expiresAt: { $exists: false } }, expect.arrayContaining([expect.objectContaining({ $set: expect.objectContaining({ expiresAt: expect.any(Object) }) })]), { updatePipeline: true });
      expect(model.deleteMany).toHaveBeenCalledWith({ expiresAt: { $lte: expect.any(Date) } });
    }
    await jest.advanceTimersByTimeAsync(60 * 60_000);
    expect(WorkPresence.deleteMany).toHaveBeenCalledTimes(2);
  });
  it("trims embedded history without overwriting a concurrently updated session", async () => {
    const now = new Date("2026-12-07T10:00:00+05:30"), { cutoff } = timeWindow(now);
    const record = { _id: "old", seq: 8, startedAt: new Date("2026-11-01"), events: [{ at: new Date("2026-11-01"), state: "active" }] };
    jest.mocked(WorkPresence.find).mockReturnValue({ lean: async () => [record] } as never);
    await cleanTimeHistory(now);
    expect(WorkPresence.bulkWrite).toHaveBeenCalledWith([{ updateOne: { filter: { _id: "old", seq: 8 }, update: { $set: { startedAt: cutoff, events: [{ at: cutoff, state: "active" }] } } } }]);
  });
});
