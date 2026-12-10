import { z } from "zod";

import { allNotes, getNotes, hasNotes } from "../src/data/content";
import { ROADMAP_SKILLS } from "../src/data/roadmap";
import { buildView, emptyProgress } from "../src/services/roadmap/rules";

// the shape every notes entry must have (a light entry may have fewer sections, terms and examples)
const notesSchema = z.object({
  topicId: z.string().min(1),
  summary: z.string().min(10),
  syntax: z
    .array(
      z.object({
        title: z.string().min(1),
        language: z.enum(["javascript", "jsx", "html", "css", "typescript", "tsx", "json"]),
        code: z.string().min(3),
        parts: z.array(z.object({ part: z.string().min(1), meaning: z.string().min(5) })).min(1),
      })
    )
    .min(1)
    .max(3)
    .optional(),
  explanation: z.array(z.object({ heading: z.string().min(1), points: z.array(z.string().min(5)).min(1) })).min(1),
  terms: z.array(z.object({ term: z.string().min(1), meaning: z.string().min(5) })),
  examples: z
    .array(
      z.object({
        title: z.string().min(1),
        environment: z.enum(["node", "browser"]),
        language: z.enum(["javascript", "html", "css", "jsx", "typescript", "tsx", "json"]).optional(),
        html: z.string().optional(),
        code: z.string().min(1),
        files: z.array(z.object({
          name: z.string().min(1),
          language: z.enum(["javascript", "html", "css", "jsx", "typescript", "tsx", "json"]),
          code: z.string().min(1),
        })).min(1).optional(),
        walkthrough: z.array(z.string().min(3)).min(1),
        output: z.string(),
      })
    )
    .min(1),
  keyPoints: z.array(z.string().min(3)).min(1),
  commonMistakes: z.array(z.string().min(3)),
  links: z.array(z.object({ title: z.string(), url: z.string().url(), kind: z.enum(["article", "video", "docs"]), why: z.string() }).passthrough()),
});

const topicIds = ROADMAP_SKILLS.flatMap((skill) => skill.topics.map((topic) => topic.id));

describe("topic notes", () => {
  it("covers Building with AI APIs once, with all reviewed topics and examples", () => {
    const skill = ROADMAP_SKILLS.find((item) => item.id === "reviewing-ai-code")!;
    expect(skill).toMatchObject({ name: "Building with AI APIs", tier: "moderate", notesOnly: true });
    expect(skill.topics).toHaveLength(12);
    expect(ROADMAP_SKILLS.some((item) => item.name === "Reviewing AI-written code")).toBe(false);
    const notes = allNotes().filter((item) => item.topicId.startsWith("ai-"));
    expect(notes.map((item) => item.topicId)).toEqual(skill.topics.map((topic) => topic.id));
    expect(notes.flatMap((item) => item.examples)).toHaveLength(21);
    const view = buildView(emptyProgress()).skills.find((item) => item.id === skill.id)!;
    expect(view.topics.every((topic) => topic.hasNotes && topic.estimate.basis === "content")).toBe(true);
    expect(view.estimate.basis).toBe("content");
  });
  it("covers Accessibility in learning order, including the interleaved light topics", () => {
    const skill = ROADMAP_SKILLS.find((item) => item.id === "accessibility")!;
    expect(skill.tier).toBe("moderate");
    expect(skill.topics).toHaveLength(17);
    const notes = allNotes().filter((item) => item.topicId.startsWith("a11y-"));
    expect(notes.map((item) => item.topicId)).toEqual(skill.topics.map((topic) => topic.id));
    expect(notes.flatMap((item) => item.examples)).toHaveLength(34);
    expect(buildView(emptyProgress()).skills.find((item) => item.id === skill.id)?.topics.every((topic) => topic.hasNotes)).toBe(true);
  });
  it("covers Vue in roadmap order with complete browser fixtures and no duplicate displayed numbering", () => {
    const vue = ROADMAP_SKILLS.find((skill) => skill.id === "vue")!;
    expect(vue.topics).toHaveLength(24);
    expect(allNotes().filter((notes) => notes.topicId.startsWith("vue-")).map((notes) => notes.topicId))
      .toEqual(vue.topics.map((topic) => topic.id));
    for (const topic of vue.topics) {
      const notes = getNotes(topic.id)!;
      expect(notes.explanation.flatMap((section) => section.points).some((point) => /^\d+\. /.test(point))).toBe(false);
      for (const example of notes.examples) {
        expect(example.environment).toBe("browser");
        expect(example.html).toContain('id="app"');
        expect(example.code).toContain(".mount('#app')");
      }
    }
  });
  it("has a valid shape for every entry", () => {
    for (const notes of allNotes()) {
      const result = notesSchema.safeParse(notes);
      if (!result.success) throw new Error(`${notes.topicId}: ${result.error.message}`);
    }
  });

  it("belongs to a real topic, once", () => {
    const ids = allNotes().map((notes) => notes.topicId);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(topicIds).toContain(id);
  });

  it("covers every JavaScript topic", () => {
    const javascript = ROADMAP_SKILLS.find((skill) => skill.id === "javascript");
    for (const topic of javascript?.topics ?? []) expect(hasNotes(topic.id)).toBe(true);
  });

  it("covers every HTML+CSS topic", () => {
    const htmlCss = ROADMAP_SKILLS.find((skill) => skill.id === "css");
    expect(htmlCss?.topics.length).toBe(29);
    for (const topic of htmlCss?.topics ?? []) expect(hasNotes(topic.id)).toBe(true);
  });

  it("covers every React topic, with a defined App in every example", () => {
    const react = ROADMAP_SKILLS.find((skill) => skill.id === "react");
    expect(react?.topics.length).toBe(30);
    for (const topic of react?.topics ?? []) {
      expect(hasNotes(topic.id)).toBe(true);
      for (const example of getNotes(topic.id)?.examples ?? []) {
        expect(example.language).toBe("jsx");
        expect(example.code).toMatch(/function App|const App/);
      }
    }
  });

  it("covers every TypeScript topic, with the language of every example and syntax form set", () => {
    const typescript = ROADMAP_SKILLS.find((skill) => skill.id === "typescript");
    expect(typescript?.topics.length).toBe(34);
    for (const topic of typescript?.topics ?? []) {
      expect(hasNotes(topic.id)).toBe(true);
      for (const example of getNotes(topic.id)?.examples ?? []) expect(["typescript", "tsx"]).toContain(example.language);
      for (const form of getNotes(topic.id)?.syntax ?? []) {
        expect(topic.id === "ts-tsconfig" ? ["json"] : ["typescript", "tsx"]).toContain(form.language);
        if (form.language === "json") expect(() => JSON.parse(form.code)).not.toThrow();
      }
    }
  });

  it("covers every TanStack Query topic, with React code in every example", () => {
    const query = ROADMAP_SKILLS.find((skill) => skill.id === "tanstack-query");
    expect(query?.topics.length).toBe(16);
    for (const topic of query?.topics ?? []) {
      expect(hasNotes(topic.id)).toBe(true);
      for (const example of getNotes(topic.id)?.examples ?? []) expect(["jsx", "tsx", "javascript"]).toContain(example.language);
    }
  });

  it("covers every Node and Express topic, with a Node example in each", () => {
    const node = ROADMAP_SKILLS.find((skill) => skill.id === "node-express");
    expect(node?.topics.length).toBe(29);
    for (const topic of node?.topics ?? []) {
      expect(hasNotes(topic.id)).toBe(true);
      for (const example of getNotes(topic.id)?.examples ?? []) {
        expect(example.language).toBe("javascript");
        expect(example.environment).toBe("node");
      }
    }
  });

  it("covers every REST topic, with a Node example in each", () => {
    const rest = ROADMAP_SKILLS.find((skill) => skill.id === "rest");
    expect(rest?.topics.length).toBe(24);
    for (const topic of rest?.topics ?? []) {
      expect(hasNotes(topic.id)).toBe(true);
      for (const example of getNotes(topic.id)?.examples ?? []) {
        expect(example.language).toBe("javascript");
        expect(example.environment).toBe("node");
      }
    }
  });

  it("covers every MongoDB and Mongoose topic, with a Node example in each", () => {
    const mongo = ROADMAP_SKILLS.find((skill) => skill.id === "mongodb-mongoose");
    expect(mongo?.topics.length).toBe(26);
    for (const topic of mongo?.topics ?? []) {
      expect(hasNotes(topic.id)).toBe(true);
      for (const example of getNotes(topic.id)?.examples ?? []) {
        expect(["javascript", "typescript"]).toContain(example.language);
        expect(example.environment).toBe("node");
      }
    }
  });

  it("covers every JWT authentication topic, with a Node or React example in each", () => {
    const jwt = ROADMAP_SKILLS.find((skill) => skill.id === "jwt-auth");
    expect(jwt?.topics.length).toBe(28);
    for (const topic of jwt?.topics ?? []) {
      expect(hasNotes(topic.id)).toBe(true);
      for (const example of getNotes(topic.id)?.examples ?? []) {
        expect(["javascript", "jsx"]).toContain(example.language);
        expect(["node", "browser"]).toContain(example.environment);
      }
    }
  });

  it("gives a browser example the page it runs on (except an HTML example, which is the page)", () => {
    for (const notes of allNotes()) {
      for (const example of notes.examples) {
        // an HTML example is the page itself and a React example is one file that defines App; every other browser example needs its page
        if (example.environment === "browser" && example.language !== "html" && example.language !== "jsx" && example.language !== "tsx") expect(example.html).toBeTruthy();
      }
    }
  });

  it("links only to written pages, never to MDN or a video", () => {
    for (const notes of allNotes()) {
      for (const link of notes.links) {
        expect(link.kind).toBe("article");
        expect(link.url).not.toContain("developer.mozilla.org");
      }
    }
  });

  it("is found by topic id", () => {
    expect(getNotes("js-closures")?.topicId).toBe("js-closures");
    expect(getNotes("nope")).toBeUndefined();
  });

  it("tells the roadmap which topics have notes", () => {
    const view = buildView(emptyProgress(), new Date());
    expect(view.skills[0].topics.every((topic) => topic.hasNotes)).toBe(true);
  });
});
