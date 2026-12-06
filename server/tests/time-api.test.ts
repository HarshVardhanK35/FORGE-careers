import express from "express";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import router from "../src/routes/time";
import { WorkPresence, WorkCorrection } from "../src/models/WorkPresence";
import { indiaDay } from "../src/services/today/rules";
import { timeExpiry, timeWindow } from "../src/services/time/retention";
import { TIME_CONFIG } from "../src/services/time/config";

jest.mock("../src/middleware/protect", () => ({ protect: (req: express.Request & { userId?: string }, res: express.Response, next: express.NextFunction) => {
  if (!req.headers["x-test-user"]) { res.sendStatus(401); return; }
  req.userId = String(req.headers["x-test-user"]); next();
} }));
jest.mock("../src/models/WorkPresence", () => ({
  WorkPresence: { findOne: jest.fn(), find: jest.fn(), create: jest.fn(), updateOne: jest.fn() },
  WorkCorrection: { find: jest.fn(), findOneAndUpdate: jest.fn() },
}));
describe("work time API boundaries", () => {
  let server: Server, base: string;
  const user = "507f1f77bcf86cd799439012";
  const tabId = "2ae834f6-113c-4af8-a294-e24358f66f1d";
  const date = indiaDay(new Date(Date.now() - 86_400_000));
  const at = (time: string) => new Date(`${date}T${time}:00+05:30`);
  const record = { _id: "507f1f77bcf86cd799439011", userId: user, tabId, seq: 4, startedAt: at("09:00"), lastSeen: at("09:40"), closedAt: at("09:40"), events: [
    { at: at("09:00"), state: "active" }, { at: at("09:10"), state: "connection" }, { at: at("09:30"), state: "active" }, { at: at("09:40"), state: "closed" },
  ] };
  beforeAll(async () => {
    const app = express(); app.use(express.json()); app.use("/time", router);
    server = await new Promise<Server>((resolve) => { const running = app.listen(0, "127.0.0.1", () => resolve(running)); });
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/time`;
  });
  afterAll(async () => { await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); });
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(WorkPresence.findOne).mockReturnValue({ lean: async () => null } as never);
    jest.mocked(WorkPresence.find).mockReturnValue({ lean: async () => [record] } as never);
    jest.mocked(WorkCorrection.find).mockReturnValue({ lean: async () => [] } as never);
    jest.mocked(WorkPresence.updateOne).mockResolvedValue({ matchedCount: 1 } as never);
  });
  const request = (path: string, method = "GET", body?: unknown) => fetch(base + path, { method, headers: { "x-test-user": user, "Content-Type": "application/json" }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  it("rejects unauthenticated signals before storage", async () => {
    expect((await fetch(base + "/presence", { method: "POST" })).status).toBe(401);
    expect(WorkPresence.create).not.toHaveBeenCalled();
  });
  it("provides the authoritative tracking settings only after authentication", async () => {
    expect((await fetch(base + "/config")).status).toBe(401);
    const response = await request("/config");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(TIME_CONFIG);
    expect(WorkPresence.find).not.toHaveBeenCalled();
  });
  it("rejects forged owners, client timestamps and malformed signals", async () => {
    for (const patch of [{ userId: "other" }, { at: "2020-01-01" }, { state: "work" }, { seq: -1 }, { idleForMs: 999999 }]) {
      expect((await request("/presence", "POST", { tabId, seq: 1, state: "active", ...patch })).status).toBe(400);
    }
    expect(WorkPresence.create).not.toHaveBeenCalled();
  });
  it("creates owned presence using server dates", async () => {
    expect((await request("/presence", "POST", { tabId, seq: 1, state: "active" })).status).toBe(204);
    expect(WorkPresence.create).toHaveBeenCalledWith(expect.objectContaining({ userId: user, tabId, seq: 1, startedAt: expect.any(Date), lastSeen: expect.any(Date), closedAt: null }));
  });
  it("ignores stale signals instead of reopening a closed tab", async () => {
    jest.mocked(WorkPresence.findOne).mockReturnValue({ lean: async () => record } as never);
    expect((await request("/presence", "POST", { tabId, seq: 3, state: "active" })).status).toBe(204);
    expect(WorkPresence.updateOne).not.toHaveBeenCalled();
    expect(WorkPresence.findOne).toHaveBeenCalledWith({ userId: user, tabId });
  });
  it("uses compare-and-swap and ownership for updates", async () => {
    jest.mocked(WorkPresence.findOne).mockReturnValue({ lean: async () => record } as never);
    expect((await request("/presence", "POST", { tabId, seq: 5, state: "active" })).status).toBe(204);
    expect(WorkPresence.updateOne).toHaveBeenCalledWith({ _id: record._id, userId: user, seq: 4 }, expect.any(Object));
  });
  it("returns an India-day view and scopes all reads to the owner", async () => {
    const response = await request(`/day?date=${date}`);
    const view = await response.json();
    expect(response.status).toBe(200); expect(view.timezone).toBe("Asia/Kolkata");
    expect(WorkPresence.find).toHaveBeenCalledWith(expect.objectContaining({ userId: user }));
    expect(WorkCorrection.find).toHaveBeenCalledWith({ userId: user, date });
    expect((await request("/day?date=2026-02-30")).status).toBe(400);
  });
  it("permits only existing completed connection gaps to be corrected", async () => {
    const id = `${at("09:10").getTime()}-${at("09:30").getTime()}`;
    expect((await request("/connection-gap", "PATCH", { date, intervalId: id, worked: true })).status).toBe(200);
    expect(WorkCorrection.findOneAndUpdate).toHaveBeenCalledWith({ userId: user, date, intervalId: id }, { $set: { worked: true, expiresAt: timeExpiry(date) } }, expect.any(Object));
    expect((await request("/connection-gap", "PATCH", { date, intervalId: `${at("09:00").getTime()}-${at("09:10").getTime()}`, worked: true })).status).toBe(409);
    expect((await request("/connection-gap", "PATCH", { date, intervalId: id, worked: true, userId: "other" })).status).toBe(400);
  });
  it("rejects older and future dates on reads and correction writes before storage", async () => {
    for (const date of [indiaDay(new Date(Date.now() - 7 * 86_400_000)), indiaDay(new Date(Date.now() + 86_400_000))]) {
      expect((await request(`/day?date=${date}`)).status).toBe(400);
      expect((await request("/connection-gap", "PATCH", { date, intervalId: "1760000000000-1760000060000", worked: true })).status).toBe(400);
    }
    expect(WorkPresence.find).not.toHaveBeenCalled();
    expect(WorkCorrection.findOneAndUpdate).not.toHaveBeenCalled();
  });
  it("accepts the oldest retained India date", async () => {
    expect((await request(`/day?date=${timeWindow().earliest}`)).status).toBe(200);
  });
});
