// The part "Trade-offs, interview questions and STAR stories": module 1 holds the 23 questions with model answers (the same list that
// feeds the typed questions), module 2 the four STAR stories, module 3 the answers about the parts he built from a blank file.

import { BUILT_SECTIONS } from "./interviewBuilt";
import { INTERVIEW_QA, QA_GROUPS } from "./interviewQuestions";
import type { InterviewQa } from "./interviewQuestions";
import { STORY_SECTIONS } from "./interviewStories";
import type { CastwiseBlock, CastwisePart, CastwiseSection } from "./types";

function questionBlocks(qa: InterviewQa): CastwiseBlock[] {
  return [
    { type: "h4", text: qa.title },
    { type: "say", text: qa.spoken },
    { type: "p", text: "**A strong answer contains:**" },
    { type: "list", items: qa.key },
    { type: "note", label: "Trap", text: qa.trap },
    ...qa.followUps.map(([question, answer]): CastwiseBlock => ({ type: "reveal", summary: `Follow-up: ${question}`, blocks: [{ type: "p", text: answer }] })),
  ];
}

function questionPage(id: string, short: string, group: string, level: "core" | "deeper", intro: string): CastwiseSection {
  const items = INTERVIEW_QA.filter((qa) => qa.group === group);
  return {
    id,
    group: "1. Interview questions",
    level,
    short,
    heading: `${group} (${items.length} questions)`,
    blocks: [{ type: "p", text: intro }, ...items.flatMap(questionBlocks)],
  };
}

export const INTERVIEW_PART: CastwisePart = {
  id: "castwise-interview",
  title: "Trade-offs, interview questions and STAR stories",
  intro:
    "The 23 questions that interviewers ask about CastWise, each with a model answer to say aloud, what a strong answer contains and the follow-ups; then four STAR stories from the real build; then the answers about the parts you built from a blank file. The AI wrote the code and you directed, reviewed, tested and deployed it: say exactly that. Each question in module 1 also has a typed test.",
  chapters: true,
  sections: [
    questionPage("q-project", "A. The project", QA_GROUPS.A, "core", "The first questions of almost every interview: what it is, your role, why you built it and how it fits together."),
    questionPage("q-realtime", "B. Real time and MQTT", QA_GROUPS.B, "core", "How a change reaches a screen, why MQTT, and how you know a screen is alive. The trade-off is the answer: say what each choice costs."),
    questionPage("q-security", "C. Authentication and security", QA_GROUPS.C, "core", "Sign-in, token storage, pairing a TV, the issues you found and the proxy that guards against server-side request forgery."),
    questionPage("q-data", "D. Data, server and client", QA_GROUPS.D, "deeper", "The data model, ownership checks, a race condition, the React client and offline playback."),
    questionPage("q-quality", "E. Quality, scale and honesty", QA_GROUPS.E, "deeper", "Testing, scaling to 10,000 screens (reasoned, not measured), what you would improve first and your view of AI-written code."),
    ...STORY_SECTIONS,
    ...BUILT_SECTIONS,
  ],
};
