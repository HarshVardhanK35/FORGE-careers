import { getCastwisePart, hasCastwiseNotes } from "../src/data/castwise";
import type { CastwiseBlock } from "../src/data/castwise";
import { getPracticeItems } from "../src/data/practice";
import { addAttempt } from "../src/services/practice/rules";
import { buildView, emptyProgress } from "../src/services/roadmap/rules";

describe("the pitch and architecture notes", () => {
  const part = getCastwisePart("castwise-pitch")!;
  const blocks: CastwiseBlock[] = part.sections.flatMap((section) => section.blocks);

  it("has the sections of the pitch: who wrote what, the pitches, the architecture, the data models and the three flows", () => {
    expect(part.sections.map((section) => section.id)).toEqual([
      "who-wrote-what",
      "one-line",
      "thirty-seconds",
      "two-minutes",
      "architecture",
      "data-models",
      "flows",
    ]);
  });

  it("has the seven data models and three flows of steps", () => {
    const table = blocks.find((block) => block.type === "table");
    expect(table && table.type === "table" ? table.rows : []).toHaveLength(7);
    expect(blocks.filter((block) => block.type === "steps")).toHaveLength(3);
  });

  it("draws the diagrams no wider than 70 characters", () => {
    for (const block of blocks) {
      if (block.type !== "diagram") continue;
      expect(Math.max(...block.text.split("\n").map((line) => line.length))).toBeLessThanOrEqual(70);
    }
  });

  it("does not name a previous employer or claim the code was written by hand", () => {
    const text = JSON.stringify(part).toLowerCase();
    expect(text).not.toContain("device fleet");
    expect(text).not.toContain("hand-written");
  });

  it("knows which parts are notes", () => {
    expect(hasCastwiseNotes("castwise-pitch")).toBe(true);
    expect(hasCastwiseNotes("castwise-how")).toBe(true);
    expect(hasCastwiseNotes("castwise-design")).toBe(false);
  });
});

describe("the How CastWise works notes", () => {
  const part = getCastwisePart("castwise-how")!;

  it("starts with the chapters on authentication, the data models, pairing, the screen connection, MQTT, offline playback, publishing, logs, the apps and deployment", () => {
    expect(part.sections.map((section) => section.id).slice(0, 10)).toEqual(["auth", "data", "pairing", "screens", "mqtt", "offline", "publish", "logs", "apps", "deploy"]);
    expect(part.sections[0].short).toBe("1. Authentication");
  });

  it("shows each chapter on its own page, while the pitch stays one long page", () => {
    expect(part.chapters).toBe(true);
    expect(getCastwisePart("castwise-pitch")!.chapters).toBeUndefined();
  });

  it("draws every diagram no wider than 70 characters", () => {
    for (const block of part.sections.flatMap((section) => section.blocks)) {
      if (block.type !== "diagram") continue;
      expect(Math.max(...block.text.split("\n").map((line) => line.length))).toBeLessThanOrEqual(70);
    }
  });

  it("gives every chapter what to learn, the issues, the improvements and interview questions with answers", () => {
    for (const section of part.sections) {
      const headings = section.blocks.filter((block) => block.type === "h4").map((block) => (block.type === "h4" ? block.text : ""));
      expect(headings.some((text) => text.startsWith("What you can learn"))).toBe(true);
      expect(headings.some((text) => text.startsWith("Issues I can find"))).toBe(true);
      expect(headings.some((text) => text.startsWith("How I would improve"))).toBe(true);
      expect(headings.some((text) => text.startsWith("Questions the interviewer may ask"))).toBe(true);
      const answers = section.blocks.filter((block) => block.type === "say");
      expect(answers.length).toBeGreaterThanOrEqual(8);
    }
  });

  it("keeps the facts of the sign-in system: the token lives, the lock, the cookie flags", () => {
    const text = JSON.stringify(part);
    expect(text).toContain("30 minutes");
    expect(text).toContain("1 day");
    expect(text).toContain("423");
    expect(text).toContain("sameSite: strict");
    expect(text).toContain("REFRESH_TOKEN_SECRET");
  });
});

describe("the five typed questions of the pitch part", () => {
  const questions = getPracticeItems("castwise-pitch");

  it("has five questions with 4 key points, 3 follow-ups and a spoken answer each", () => {
    expect(questions).toHaveLength(5);
    for (const question of questions) {
      expect(question.keyPoints).toHaveLength(4);
      expect(question.model.followUps).toHaveLength(3);
      expect(question.model.spoken.length).toBeGreaterThan(200);
    }
  });

  it("keeps the facts of the notes: the numbers of the app", () => {
    const text = JSON.stringify(questions);
    expect(text).toContain("30-minute");
    expect(text).toContain("15 minutes");
    expect(text).toContain("3 screens");
    expect(text).toContain("every 10 seconds");
  });
});

describe("the CastWise rows of the Skills page", () => {
  it("has the five parts in order, without the old Client and Server parts", () => {
    const parts = buildView(emptyProgress()).projects.filter((project) => project.group === "castwise");
    expect(parts.map((project) => project.id)).toEqual(["castwise-pitch", "castwise-how", "castwise-design", "castwise-ai-review", "castwise-interview"]);
  });

  it("opens the pitch as notes and counts its questions done", () => {
    const progress = emptyProgress();
    const row = () => buildView(progress).projects.find((project) => project.id === "castwise-pitch");
    expect(row()).toMatchObject({ notes: true, flowsStudied: 0, flowsTotal: 5, ready: false });
    for (const question of getPracticeItems("castwise-pitch")) progress.practice = addAttempt(progress.practice, question.id, 100, "x");
    expect(row()).toMatchObject({ flowsStudied: 5, ready: true });
  });
});
