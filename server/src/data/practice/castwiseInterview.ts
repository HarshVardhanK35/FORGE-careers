// The typed questions of the part "Trade-offs, interview questions and STAR stories": the 23 interview questions of
// data/castwise/interviewQuestions.ts, one typed test each. His answer is marked by one AI call against the four key points
// (85 percent passes). The notes and these tests come from the same list, so they never disagree.

import { INTERVIEW_QA } from "../castwise/interviewQuestions";
import type { PracticeItem } from "./types";

export const CASTWISE_INTERVIEW_QUESTIONS: PracticeItem[] = INTERVIEW_QA.map((qa) => ({
  id: qa.id,
  partId: "castwise-interview",
  group: qa.group,
  title: qa.title,
  level: qa.level,
  requirements: ["The interviewer asks this question.", "Answer aloud in about a minute, in the first person.", "Be honest about what the AI wrote and what you did."],
  mustHave: qa.key,
  niceToHave: ["Say what it costs, not only what it gives.", "Give one concrete number or name from CastWise."],
  plan: ["Answer in one sentence first.", "Give the reason and the cost.", "Add one real detail from CastWise.", "Stop, and let them ask the follow-up."],
  keyPoints: qa.key,
  model: {
    explanation: ["Start with the answer, then the reason, then the cost.", "Use names and numbers from the real project.", "Keep it to about a minute and stop."],
    commonMistakes: [qa.trap, "Answering in general words without a detail from CastWise.", "Going on after the answer is complete."],
    followUps: qa.followUps.map(([question, answer]) => ({ question, answer })),
    selfCheck: ["Did I answer in the first sentence?", "Did I say the cost or the limit?", "Did I use one real detail?", "Did I stay honest about the AI?"],
    spoken: qa.spoken,
  },
}));
