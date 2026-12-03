// The part "Behavioural and HR preparation": how an HR round works, the questions about you and your story, the behavioural questions,
// salary, the questions to ask and the speaking practice. The questions with answers come from hrQuestions.ts (the same list feeds the
// typed tests); the pages that are written by hand are in hrPages.ts.

import { HR_ASK, HR_PRACTICE, HR_SALARY, HR_START } from "./hrPages";
import { HR_GROUPS, HR_QA } from "./hrQuestions";
import type { HrQa } from "./hrQuestions";
import type { CastwiseBlock, CastwisePart, CastwiseSection } from "./types";

function questionBlocks(qa: HrQa): CastwiseBlock[] {
  return [
    { type: "h4", text: qa.title },
    { type: "say", text: qa.spoken },
    { type: "p", text: "**A strong answer contains:**" },
    { type: "list", items: qa.key },
    { type: "note", label: "Trap", text: qa.trap },
    ...qa.followUps.map(([question, answer]): CastwiseBlock => ({ type: "reveal", summary: `Follow-up: ${question}`, blocks: [{ type: "p", text: answer }] })),
  ];
}

const blocksOf = (group: string): CastwiseBlock[] => HR_QA.filter((qa) => qa.group === group).flatMap(questionBlocks);

function page(id: string, module: string, level: "core" | "deeper", short: string, heading: string, intro: string, group: string): CastwiseSection {
  return { id, group: module, level, short, heading, blocks: [{ type: "p", text: intro }, ...blocksOf(group)] };
}

export const HR_PART: CastwisePart = {
  id: "hr-prep",
  title: "Behavioural and HR preparation",
  intro:
    "The rounds where you speak about yourself: the introduction, your story, behavioural questions and salary. Every answer is a short script in the first person, positive and true, with what a strong answer contains and the follow-ups behind \"Show the answer\". Read an answer once, say it aloud twice and record it once. The typed questions in the practice list mark what you say, not your voice, so the recording habit matters.",
  chapters: true,
  sections: [
    HR_START,
    page("hr-about", "2. About you and your story", "core", "About you", "About you: the introduction, strengths and your life outside work", "Start with the questions that open almost every HR round. Say each one in your own words, in under a minute.", HR_GROUPS.about),
    page("hr-story", "2. About you and your story", "core", "Your story", "Your story: the gap, your jobs and the switch to software", "These answers are true and positive. State each fact plainly, say what you learned, and move forward.", HR_GROUPS.story),
    page("hr-behaviour", "3. Behavioural questions", "core", "Behavioural questions", "Behavioural questions: feedback, pressure, teamwork and AI tools", "Each answer follows the same shape: the situation, what you did and the result. One real example and one number are enough.", HR_GROUPS.behaviour),
    { ...HR_SALARY, blocks: [...HR_SALARY.blocks, ...blocksOf(HR_GROUPS.salary)] },
    HR_ASK,
    HR_PRACTICE,
  ],
};
