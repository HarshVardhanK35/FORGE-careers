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
    expect(hasCastwiseNotes("castwise-design")).toBe(true);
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
    expect(parts.map((project) => project.id)).toEqual(["castwise-pitch", "castwise-how", "castwise-design", "castwise-ai-review", "castwise-interview", "castwise-lab"]);
  });

  it("opens the pitch as notes and counts its questions done", () => {
    const progress = emptyProgress();
    const row = () => buildView(progress).projects.find((project) => project.id === "castwise-pitch");
    expect(row()).toMatchObject({ notes: true, flowsStudied: 0, flowsTotal: 5, ready: false });
    for (const question of getPracticeItems("castwise-pitch")) progress.practice = addAttempt(progress.practice, question.id, 100, "x");
    expect(row()).toMatchObject({ flowsStudied: 5, ready: true });
  });
});

describe("the course AI-written code review", () => {
  const part = getCastwisePart("castwise-ai-review")!;
  const questions = getPracticeItems("castwise-ai-review");

  it("is a part of lessons, each on its own page, in the order of the course", () => {
    expect(part.chapters).toBe(true);
    expect(part.sections.map((section) => section.id)).toEqual(["m1-why", "m1-method", "m2-reading", "m3-mass-assignment", "m3-owner-check", "m3-secrets", "m3-tokens-sandbox", "m4-races", "m4-integrity", "m4-errors", "m5-structure", "m5-tests", "m5-dependencies", "m6-tools", "m6-react", "m6-process", "m6-capstone", "glossary"]);
    expect(hasCastwiseNotes("castwise-ai-review")).toBe(true);
    const lessons = part.sections.filter((section) => section.id !== "glossary");
    expect(lessons.every((section) => /^[1-6]. /.test(section.group ?? ""))).toBe(true); // every lesson names its module for the side navigation
    expect(lessons.every((section) => section.level === "core" || section.level === "deeper")).toBe(true);
    expect(lessons.filter((section) => section.level === "core").length).toBeGreaterThanOrEqual(8); // a real beginner path
  });

  it("gives every lesson a try-first question with a hidden answer and a sentence to say", () => {
    for (const section of part.sections) {
      if (section.id === "glossary") continue; // a reference page, not a lesson
      const reveals = section.blocks.filter((block) => block.type === "reveal");
      expect(reveals.length).toBeGreaterThanOrEqual(1);
      const inside = reveals.flatMap((block) => (block.type === "reveal" ? block.blocks : []));
      const say = [...section.blocks, ...inside].filter((block) => block.type === "say");
      expect(say.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("does not name a previous employer or claim the code was written by hand", () => {
    const text = JSON.stringify(part).toLowerCase();
    expect(text).not.toContain("device fleet");
    expect(text).not.toContain("hand-written");
    expect(text).not.toContain("i wrote the backend");
  });

  it("has typed questions in groups named after the modules, with 4 key points, 3 follow-ups and a spoken answer", () => {
    expect(questions.length).toBeGreaterThanOrEqual(5);
    for (const question of questions) {
      expect(question.group).toMatch(/^(Module [0-9]|Final test):/);
      expect(question.keyPoints).toHaveLength(4);
      expect(question.model.followUps).toHaveLength(3);
      expect(question.model.spoken.length).toBeGreaterThan(200);
    }
  });
});

describe("the part System design and decisions", () => {
  const part = getCastwisePart("castwise-design")!;
  const questions = getPracticeItems("castwise-design");
  const decisions = part.sections.filter((section) => /^d[0-9]+-/.test(section.id) && !["d0-start", "d12-scale", "d13-scratch"].includes(section.id));

  it("is a part of pages, each on its own page, with the start page first", () => {
    expect(part.chapters).toBe(true);
    expect(part.sections[0].id).toBe("d0-start");
    expect(part.sections).toHaveLength(14);
  });

  it("has the 11 decisions, each with the same interview material", () => {
    expect(decisions).toHaveLength(11);
    for (const section of decisions) {
      const headings = section.blocks.filter((block) => block.type === "h4").map((block) => (block.type === "h4" ? block.text : ""));
      for (const start of ["The problem", "The options", "What was chosen", "The trade-offs", "At 100 times", "In the interview"]) {
        expect(headings.some((text) => text.startsWith(start))).toBe(true);
      }
      expect(section.blocks.filter((block) => block.type === "reveal").length).toBeGreaterThanOrEqual(3); // the follow-ups
      expect(section.blocks.some((block) => block.type === "say")).toBe(true);
      expect(section.blocks.some((block) => block.type === "note" && block.label === "Say it honestly")).toBe(true);
    }
  });

  it("names a module and a level on every page", () => {
    for (const section of part.sections) {
      expect(section.group).toBeTruthy();
      expect(section.level === "core" || section.level === "deeper").toBe(true);
    }
  });

  it("does not name a previous employer or claim the code was written by hand", () => {
    const text = JSON.stringify(part).toLowerCase() + JSON.stringify(questions).toLowerCase();
    expect(text).not.toContain("device fleet");
    expect(text).not.toContain("hand-written");
  });

  it("has typed questions in groups named after the modules, with 4 key points, 3 follow-ups and a spoken answer", () => {
    expect(questions).toHaveLength(12);
    for (const question of questions) {
      expect(question.group).toMatch(/^[1-4]. /);
      expect(question.keyPoints).toHaveLength(4);
      expect(question.model.followUps).toHaveLength(3);
      expect(question.model.spoken.length).toBeGreaterThan(200);
    }
  });
});

describe("the part Trade-offs, interview questions and STAR stories", () => {
  const part = getCastwisePart("castwise-interview")!;
  const questions = getPracticeItems("castwise-interview");

  it("is a part of pages: five question pages, four STAR stories and four pages of the parts he built", () => {
    expect(part.chapters).toBe(true);
    expect(part.sections.map((section) => section.id)).toEqual([
      "q-project", "q-realtime", "q-security", "q-data", "q-quality",
      "star-1-signed-in", "star-3-old-tvs", "star-4-offline", "star-6-session-warning",
      "built-auth", "built-devices", "built-realtime", "built-client",
    ]);
    for (const section of part.sections) {
      expect(section.group).toMatch(/^[1-3]. /);
      expect(section.level === "core" || section.level === "deeper").toBe(true);
    }
  });

  it("has the 23 questions, each with a model answer, key points and three follow-ups behind a button", () => {
    const pages = part.sections.filter((section) => section.id.startsWith("q-"));
    expect(pages.flatMap((section) => section.blocks.filter((block) => block.type === "say"))).toHaveLength(23);
    expect(pages.flatMap((section) => section.blocks.filter((block) => block.type === "reveal"))).toHaveLength(69);
  });

  it("gives every STAR story the seven parts and a short version in four lines", () => {
    for (const section of part.sections.filter((item) => item.id.startsWith("star-"))) {
      const headings = section.blocks.filter((block) => block.type === "h4").map((block) => (block.type === "h4" ? block.text : ""));
      for (const start of ["How I noticed it", "How I tested it", "What I sent", "What the AI found", "What was changed", "How I re-tested", "How it ended"]) {
        expect(headings.some((text) => text.startsWith(start))).toBe(true);
      }
      const table = section.blocks.find((block) => block.type === "table");
      expect(table && table.type === "table" ? table.rows.map((row) => row[0]) : []).toEqual(["Situation", "Task", "Action", "Result"]);
    }
  });

  it("has 23 typed questions in the five groups, with 4 key points, 3 follow-ups and a spoken answer", () => {
    expect(questions).toHaveLength(23);
    for (const question of questions) {
      expect(question.group).toMatch(/^[A-E]. /);
      expect(question.keyPoints).toHaveLength(4);
      expect(question.model.followUps).toHaveLength(3);
      expect(question.model.spoken.length).toBeGreaterThan(200);
    }
  });

  it("does not name a previous employer, claim the code was written by hand or tell him to wait for a rebuild", () => {
    const text = JSON.stringify(part).toLowerCase() + JSON.stringify(questions).toLowerCase();
    expect(text).not.toContain("device fleet");
    expect(text).not.toContain("hand-written");
    expect(text).not.toContain("after the rebuild");
  });
});

describe("the section Behavioural and HR preparation", () => {
  const part = getCastwisePart("hr-prep")!;
  const questions = getPracticeItems("hr-prep");

  it("is a part of pages in the order of an HR round, with the salary page holding the salary questions", () => {
    expect(part.chapters).toBe(true);
    expect(part.sections.map((section) => section.id)).toEqual(["hr-start", "hr-about", "hr-story", "hr-behaviour", "hr-salary", "hr-ask", "hr-practice"]);
    for (const section of part.sections) {
      expect(section.group).toBeTruthy();
      expect(section.level === "core" || section.level === "deeper").toBe(true);
    }
    const salary = part.sections.find((section) => section.id === "hr-salary")!;
    expect(salary.blocks.filter((block) => block.type === "say")).toHaveLength(4);
  });

  it("sits in its own section of the Skills page", () => {
    const row = buildView(emptyProgress()).projects.find((project) => project.id === "hr-prep");
    expect(row).toMatchObject({ group: "behavioural", notes: true });
    expect(hasCastwiseNotes("hr-prep")).toBe(true);
  });

  it("gives every question a model answer, four key points and three follow-ups behind a button", () => {
    const pages = part.sections.filter((section) => section.id !== "hr-start" && section.id !== "hr-ask" && section.id !== "hr-practice");
    const answers = pages.flatMap((section) => section.blocks.filter((block) => block.type === "say"));
    expect(answers).toHaveLength(questions.length);
    expect(pages.flatMap((section) => section.blocks.filter((block) => block.type === "reveal"))).toHaveLength(questions.length * 3);
    for (const question of questions) {
      expect(question.keyPoints).toHaveLength(4);
      expect(question.model.followUps).toHaveLength(3);
      expect(question.model.spoken.length).toBeGreaterThan(200);
    }
  });

  it("names no company or person, and makes no claim that cannot be checked", () => {
    const text = JSON.stringify(part).toLowerCase() + JSON.stringify(questions).toLowerCase();
    for (const word of ["wipro", "yantranet", "kamal", "keerthi", "device fleet", "fired", "terminated"]) expect(text).not.toContain(word);
  });
});

describe("the section Job search tips", () => {
  const part = getCastwisePart("tips-jobs")!;

  it("is a part of pages in the order of a job search, with notes only", () => {
    expect(part.chapters).toBe(true);
    expect(part.sections.map((section) => section.id)).toEqual(["tips-where", "tips-companies", "tips-safety", "tips-apply", "tips-referral", "tips-cold", "tips-cheats", "tips-mistakes", "tips-learn", "tips-routine"]);
    expect(getPracticeItems("tips-jobs")).toHaveLength(0);
    for (const section of part.sections) {
      expect(section.group).toBeTruthy();
      expect(section.level === "core" || section.level === "deeper").toBe(true);
    }
  });

  it("sits in its own section of the Skills page", () => {
    const row = buildView(emptyProgress()).projects.find((project) => project.id === "tips-jobs");
    expect(row).toMatchObject({ group: "tips", notes: true, flowsTotal: 0 });
  });

  it("rates the sites from 1 to 10 and names no company he worked for or person", () => {
    const where = part.sections[0].blocks.find((block) => block.type === "table");
    const rows = where && where.type === "table" ? where.rows : [];
    expect(rows.length).toBeGreaterThanOrEqual(7);
    for (const row of rows) expect(Number(row[1])).toBeGreaterThanOrEqual(1);
    const text = JSON.stringify(part).toLowerCase();
    for (const word of ["wipro", "yantranet", "kamal", "keerthi", "device fleet"]) expect(text).not.toContain(word);
  });
});

describe("the practice project: the Components Lab", () => {
  const part = getCastwisePart("castwise-lab")!;

  it("inserts Google auth after the existing auth pages without changing saved chapter IDs", () => {
    const ids = part.sections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter((id) => id !== "lab-google-auth")).toEqual(
      Array.from({ length: 28 }, (_, index) => `lab-step-${index + 1}`),
    );
    const googleIndex = ids.indexOf("lab-google-auth");
    expect(googleIndex).toBeGreaterThan(0);
    expect(ids.slice(googleIndex - 1, googleIndex + 2)).toEqual([
      "lab-step-18", "lab-google-auth", "lab-step-19",
    ]);
  });

  it("is a part of pages, one for each step, in the order of the roadmap", () => {
    expect(part.chapters).toBe(true);
    expect(part.sections[0].id).toBe("lab-step-1");
    for (const section of part.sections) {
      expect(section.group).toBeTruthy();
      expect(section.level === "core" || section.level === "deeper").toBe(true);
    }
  });

  it("gives every step the same shape: a goal, the steps, a done-when test, an error table, questions and notes", () => {
    for (const section of part.sections) {
      const headings = section.blocks.filter((block) => block.type === "h4").map((block) => (block.type === "h4" ? block.text : ""));
      for (const start of ["Done when", "If it fails", "Check yourself", "Your notes"]) expect(headings.some((text) => text.startsWith(start))).toBe(true);
      expect(section.blocks.some((block) => block.type === "reveal")).toBe(true);
    }
  });

  it("never gives the finished code: a skeleton with blanks, and names no company or person", () => {
    const text = JSON.stringify(part);
    expect(text).toContain("____");
    for (const word of ["wipro", "yantranet", "kamal", "keerthi"]) expect(text.toLowerCase()).not.toContain(word);
  });
});

describe("the section Career growth", () => {
  const part = getCastwisePart("career-growth")!;

  it("is a part of pages: the five parts of the report, then five roles with a roadmap each", () => {
    expect(part.chapters).toBe(true);
    expect(part.sections.map((section) => section.id)).toEqual([
      "career-future", "career-pay", "career-plan", "career-rules", "career-roles",
      "career-role-fullstack", "career-role-ai", "career-role-fde", "career-role-platform", "career-role-security",
    ]);
    for (const section of part.sections) {
      expect(section.group).toBeTruthy();
      expect(section.level === "core" || section.level === "deeper").toBe(true);
    }
    expect(getPracticeItems("career-growth")).toHaveLength(0);
  });

  it("sits in its own section of the Skills page", () => {
    const row = buildView(emptyProgress()).projects.find((project) => project.id === "career-growth");
    expect(row).toMatchObject({ group: "career", notes: true, flowsTotal: 0 });
  });

  it("gives every role a roadmap table and the proof file page its template", () => {
    for (const section of part.sections.filter((item) => item.id.startsWith("career-role-"))) {
      const table = section.blocks.find((block) => block.type === "table");
      expect(table && table.type === "table" ? table.head : []).toEqual(["When", "What to do", "Proof to keep"]);
    }
    const rules = JSON.stringify(part.sections.find((item) => item.id === "career-rules"));
    expect(rules).toContain("The proof file");
    expect(rules).toContain("What must never go in the file");
  });

  it("names no company or person, and promises nothing", () => {
    const text = JSON.stringify(part).toLowerCase();
    for (const word of ["wipro", "yantranet", "kamal", "keerthi", "guaranteed", "you will earn"]) expect(text).not.toContain(word);
  });
});
