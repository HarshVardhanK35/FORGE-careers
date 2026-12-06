import express from "express";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { DailyTask } from "../src/models/DailyTask";
import { Application } from "../src/models/Application";
import { Settings } from "../src/models/Settings";
import { taskExpiry, taskWindow } from "../src/services/today/retention";
import router from "../src/routes/today";
import { createTaskSchema, daySchema, indiaDay, indiaDayRange, updateTaskSchema } from "../src/services/today/rules";

jest.mock("../src/middleware/protect", () => ({
  protect: (req: express.Request & { userId?: string }, res: express.Response, next: express.NextFunction) => {
    if (!req.headers["x-test-user"]) { res.sendStatus(401); return; }
    req.userId = String(req.headers["x-test-user"]);
    next();
  },
}));
jest.mock("../src/models/DailyTask", () => ({ DailyTask: { find: jest.fn(), create: jest.fn(), findOneAndUpdate: jest.fn(), findOneAndDelete: jest.fn() } }));
jest.mock("../src/models/Application", () => ({ Application: { countDocuments: jest.fn() } }));
jest.mock("../src/models/Settings", () => ({ Settings: { findOne: jest.fn() } }));

describe("daily checklist rules", () => {
  it("switches days at India midnight, independently of the machine timezone", () => {
    expect(indiaDay(new Date("2026-12-06T18:29:59.999Z"))).toBe("2026-12-06");
    expect(indiaDay(new Date("2026-12-06T18:30:00Z"))).toBe("2026-12-07");
    expect(indiaDayRange("2026-12-07")).toEqual({ $gte: new Date("2026-12-06T18:30:00Z"), $lt: new Date("2026-12-07T18:30:00Z") });
  });
  it("rejects impossible dates, unexpected fields and invalid estimates", () => {
    expect(daySchema.safeParse("2026-02-29").success).toBe(false);
    expect(daySchema.safeParse("2028-02-29").success).toBe(true);
    expect(createTaskSchema.safeParse({ date: "2026-12-06", title: "Read", done: true }).success).toBe(false);
    expect(createTaskSchema.safeParse({ date: "2026-12-06", title: "  " }).success).toBe(false);
    expect(updateTaskSchema.safeParse({ estimateMinutes: 0 }).success).toBe(false);
    expect(updateTaskSchema.safeParse({ estimateMinutes: 1.5 }).success).toBe(false);
    expect(updateTaskSchema.safeParse({ userId: "another-user" }).success).toBe(false);
    expect(updateTaskSchema.safeParse({}).success).toBe(false);
  });
});

// HTTP tests use a stubbed database to verify the route's access filters and automatic task contract.
describe("daily checklist API", () => {
  const date = indiaDay();
  const tomorrow = taskWindow().latest;
  const dateFilter = { $gte: taskWindow().earliest, $lte: tomorrow };
  let server: Server;
  let base: string;
  const id = "507f1f77bcf86cd799439011";
  const user = "507f1f77bcf86cd799439012";
  beforeAll(async () => {
    const app = express();
    app.use(express.json());
    app.use("/today", router);
    server = await new Promise<Server>((resolve) => { const running = app.listen(0, "127.0.0.1", () => resolve(running)); });
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/today`;
  });
  afterAll(async () => { await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); });
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(DailyTask.find).mockReturnValue({ select: () => ({ sort: () => ({ lean: async () => [] }) }) } as never);
    jest.mocked(Application.countDocuments).mockResolvedValue(0);
    jest.mocked(Settings.findOne).mockReturnValue({ select: () => ({ lean: async () => null }) } as never);
  });
  function request(path = "", method = "GET", body?: unknown) {
    return fetch(base + path, { method, headers: { "x-test-user": user, "Content-Type": "application/json" }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  }
  it("requires authentication before reaching storage", async () => {
    expect((await fetch(base)).status).toBe(401);
    expect(DailyTask.find).not.toHaveBeenCalled();
  });
  it("defaults to ten applications and completes at the target, including beyond it", async () => {
    for (const count of [9, 10, 12]) {
      jest.mocked(Application.countDocuments).mockResolvedValue(count);
      const response = await request(`?date=${date}`);
      expect((await response.json()).applications).toEqual({ count, goal: 10, done: count >= 10 });
    }
    expect(Application.countDocuments).toHaveBeenCalledWith({ userId: user, appliedAt: indiaDayRange(date) });
    expect(DailyTask.find).toHaveBeenCalledWith({ userId: user, date: date });
    expect(DailyTask.create).not.toHaveBeenCalled();
  });
  it("uses the saved goal rather than the default", async () => {
    jest.mocked(Settings.findOne).mockReturnValue({ select: () => ({ lean: async () => ({ dailyApplicationGoal: 5 }) }) } as never);
    jest.mocked(Application.countDocuments).mockResolvedValue(5);
    expect((await (await request(`?date=${date}`)).json()).applications).toEqual({ count: 5, goal: 5, done: true });
  });
  it("accepts exactly the four allowed dates and rejects requests outside them", async () => {
    const shift = (offset: number) => indiaDay(new Date(Date.now() + offset * 86_400_000));
    for (const offset of [-2, -1, 0, 1]) {
      expect((await request(`?date=${shift(offset)}`)).status).toBe(200);
    }
    jest.clearAllMocks();
    for (const offset of [-3, 2]) {
      const outside = shift(offset);
      expect((await request(`?date=${outside}`)).status).toBe(400);
      expect((await request("", "POST", { date: outside, title: "Study" })).status).toBe(400);
      expect((await request(`/${id}`, "PATCH", { date: outside })).status).toBe(400);
    }
    expect(DailyTask.find).not.toHaveBeenCalled();
    expect(DailyTask.create).not.toHaveBeenCalled();
    expect(DailyTask.findOneAndUpdate).not.toHaveBeenCalled();
  });
  it("cannot create or manually update the automatic applications task", async () => {
    expect((await request("", "POST", { date: date, title: "Applications", category: "Applications", done: true })).status).toBe(400);
    expect((await request("/applications", "PATCH", { done: true })).status).toBe(400);
    expect(DailyTask.create).not.toHaveBeenCalled();
    expect(DailyTask.findOneAndUpdate).not.toHaveBeenCalled();
  });
  it("allows new tasks only today or tomorrow, while keeping past tasks completable and movable", async () => {
    jest.mocked(DailyTask.create).mockResolvedValue({ _id: id } as never);
    for (const offset of [-2, -1]) {
      const past = indiaDay(new Date(Date.now() + offset * 86_400_000));
      expect((await request("", "POST", { date: past, title: "Study" })).status).toBe(400);
    }
    expect(DailyTask.create).not.toHaveBeenCalled();
    for (const day of [date, tomorrow]) {
      expect((await request("", "POST", { date: day, title: "Study" })).status).toBe(201);
    }
    jest.mocked(DailyTask.findOneAndUpdate).mockResolvedValue({ _id: id } as never);
    expect((await request(`/${id}`, "PATCH", { done: true })).status).toBe(200);
    expect((await request(`/${id}`, "PATCH", { date })).status).toBe(200);
    expect(DailyTask.findOneAndUpdate).toHaveBeenLastCalledWith(
      { _id: id, userId: user, date: dateFilter, done: false },
      { $set: { date, expiresAt: taskExpiry(date) } }, expect.any(Object),
    );
  });
  it("creates only an owned, unfinished manual task with validated values", async () => {
    jest.mocked(DailyTask.create).mockResolvedValue({ _id: id } as never);
    expect((await request("", "POST", { date: date, title: " Learn closures " })).status).toBe(201);
    expect(DailyTask.create).toHaveBeenCalledWith({ userId: user, date: date, title: "Learn closures", category: "Required skills", note: "", estimateMinutes: null, done: false, expiresAt: taskExpiry(date) });
  });
  it("moves only this user's unfinished task when explicitly requested", async () => {
    jest.mocked(DailyTask.findOneAndUpdate).mockResolvedValue({ _id: id } as never);
    expect((await request(`/${id}`, "PATCH", { date: tomorrow })).status).toBe(200);
    expect(DailyTask.findOneAndUpdate).toHaveBeenCalledWith({ _id: id, userId: user, date: dateFilter, done: false }, { $set: { date: tomorrow, expiresAt: taskExpiry(tomorrow) } }, expect.any(Object));
    expect((await request(`/${id}`, "PATCH", { date: tomorrow, done: true })).status).toBe(400);
  });
  it("cannot update or delete a task outside the user's records", async () => {
    jest.mocked(DailyTask.findOneAndUpdate).mockResolvedValue(null);
    jest.mocked(DailyTask.findOneAndDelete).mockResolvedValue(null);
    expect((await request(`/${id}`, "PATCH", { done: true })).status).toBe(404);
    expect((await request(`/${id}`, "DELETE")).status).toBe(404);
    expect(DailyTask.findOneAndDelete).toHaveBeenCalledWith({ _id: id, userId: user, date: dateFilter });
  });
});
