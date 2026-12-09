import express from "express";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";

import router from "../src/routes/roadmap";
import { getCodeReviews } from "../src/data/codeReview";
import { ROADMAP_SKILLS } from "../src/data/roadmap";
import { buildView, emptyProgress } from "../src/services/roadmap/rules";

jest.mock("../src/middleware/protect", () => ({
  protect: (req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (!req.headers["x-test-user"]) { res.status(401).json({ message: "Please sign in" }); return; }
    next();
  },
}));

describe("read-only code review content", () => {
  it("provides ordered, unique exercises with valid topic references and browser fixtures", () => {
    const exercises = getCodeReviews("javascript");
    expect(exercises).toHaveLength(25);
    expect(new Set(exercises.map((e) => e.id)).size).toBe(25);
    expect(exercises.map((e) => e.order)).toEqual(Array.from({ length: 25 }, (_, i) => i + 1));
    expect(["easy", "medium", "hard"].map((level) => exercises.filter((e) => e.difficulty === level).length)).toEqual([5, 10, 10]);
    const topics = new Set(ROADMAP_SKILLS.find((s) => s.id === "javascript")!.topics.map((t) => t.id));
    for (const e of exercises) {
      expect(e.topicIds.every((id) => topics.has(id))).toBe(true);
      if (e.environment === "browser") expect(e.html).toBeTruthy();
      expect(e.solution.checks.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("advertises only available practice without changing completion or AI project-only scope", () => {
    const progress = emptyProgress();
    const original = structuredClone(progress);
    const skills = buildView(progress).skills;
    expect(skills.filter((s) => s.codeReviewCount > 0).map((s) => [s.id, s.codeReviewCount])).toEqual([["javascript", 25]]);
    expect(skills.find((s) => s.id === "reviewing-ai-code")?.codeReviewCount).toBe(0);
    expect(getCodeReviews("unknown")).toEqual([]);
    expect(getCodeReviews("constructor")).toEqual([]);
    expect(progress).toEqual(original);
  });
});

describe("code review API", () => {
  let server: Server;
  let base: string;
  beforeAll(async () => {
    const app = express();
    app.use("/roadmap", router);
    server = await new Promise<Server>((resolve) => { const running = app.listen(0, "127.0.0.1", () => resolve(running)); });
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/roadmap/skills`;
  });
  afterAll(async () => { await new Promise<void>((resolve, reject) => server.close((err) => err ? reject(err) : resolve())); });
  it("requires authentication before returning practice", async () => {
    expect((await fetch(`${base}/javascript/code-review`)).status).toBe(401);
  });
  it("returns all exercises with nested reveals and rejects unavailable skills", async () => {
    const response = await fetch(`${base}/javascript/code-review`, { headers: { "x-test-user": "reader" } });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(getCodeReviews("javascript"));
    for (const id of ["react", "unknown", "constructor", "reviewing-ai-code"]) {
      expect((await fetch(`${base}/${id}/code-review`, { headers: { "x-test-user": "reader" } })).status).toBe(404);
    }
  });
});
