// The typed questions of "Behavioural and HR preparation": the questions of data/castwise/hrQuestions.ts, one typed test each. His answer is
// marked by one AI call against the four key points (85 percent passes). The notes and these tests come from the same list.

import { HR_QA } from "../castwise/hrQuestions";
import type { PracticeItem } from "./types";

export const HR_QUESTIONS: PracticeItem[] = HR_QA.map((qa) => ({
  id: qa.id,
  partId: "hr-prep",
  group: qa.group,
  title: qa.title,
  level: qa.level,
  requirements: ["The interviewer or HR asks this question.", "Answer aloud in under a minute, in the first person.", "Be positive and true, and stay calm."],
  mustHave: qa.key,
  niceToHave: ["Give one real example or number.", "Stop when the answer is complete."],
  plan: ["Pause for two seconds.", "Answer in the first sentence.", "Give one real example.", "Stop, and let them ask."],
  keyPoints: qa.key,
  model: {
    explanation: ["Answer first, then the reason or the example.", "Use your own facts and one number.", "Stay under a minute and stop."],
    commonMistakes: [qa.trap, "A long story that never answers the question.", "Speaking badly of a person or a company."],
    followUps: qa.followUps.map(([question, answer]) => ({ question, answer })),
    selfCheck: ["Did I answer in the first sentence?", "Did I use a real example?", "Was I positive and true?", "Did I stay under a minute?"],
    spoken: qa.spoken,
  },
}));
