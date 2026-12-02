// The course "AI-written code review": the lessons, in order. Each lesson is a page of its own (chapters: true). The typed questions of each
// module are the practice items of the part (data/practice/castwiseAiReview.ts), shown in groups named after the modules.

import { GLOSSARY } from "./aiReviewGlossary";
import { LESSON_1_1, LESSON_1_2, LESSON_2_1 } from "./aiReview1";
import { LESSON_6_1, LESSON_6_2, LESSON_6_3, LESSON_6_4 } from "./aiReview5";
import { LESSON_5_1, LESSON_5_2, LESSON_5_3 } from "./aiReview4";
import { LESSON_4_1, LESSON_4_2, LESSON_4_3 } from "./aiReview3";
import { LESSON_3_1, LESSON_3_2, LESSON_3_3, LESSON_3_4 } from "./aiReview2";
import type { CastwisePart } from "./types";

export const AI_REVIEW_PART: CastwisePart = {
  id: "castwise-ai-review",
  title: "AI-written code review: a course",
  intro:
    "A short course on a skill that interviewers now ask about: reviewing code that an AI wrote. Every lesson teaches one idea, shows a short piece of real CastWise code, asks you to find the problem yourself (try first), and then shows the answer behind a button. In CastWise, the AI wrote the code from your instructions; you designed, directed, reviewed, tested and deployed it. Lessons marked Core are the beginner path: start with those, and read the Going deeper lessons later. A glossary at the end explains every new word. Each module ends with typed questions, and a final test puts it all together.",
  chapters: true,
  sections: [LESSON_1_1, LESSON_1_2, LESSON_2_1, LESSON_3_1, LESSON_3_2, LESSON_3_3, LESSON_3_4, LESSON_4_1, LESSON_4_2, LESSON_4_3, LESSON_5_1, LESSON_5_2, LESSON_5_3, LESSON_6_1, LESSON_6_2, LESSON_6_3, LESSON_6_4, GLOSSARY],
};
