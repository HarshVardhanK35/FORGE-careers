// The part "System design and decisions": the 11 decisions of CastWise, each on its own page with the same shape (problem, options,
// choice, trade-offs, what breaks at 100 times the size, and the interview material), then the scale of the system and the design round.
// The typed questions are the practice items of the part (data/practice/castwiseDesign.ts), shown in groups named after the modules.

import { DECISION_3, DECISION_6, DECISION_9 } from "./designDecisions2";
import { DECISION_4, DECISION_8, DECISION_10, DECISION_11 } from "./designDecisions3";
import { DECISION_1, DECISION_2, DECISION_5, DECISION_7 } from "./designDecisions1";
import { DESIGN_SCALE, DESIGN_SCRATCH, DESIGN_START } from "./designScale";
import type { CastwisePart } from "./types";

export const DESIGN_PART: CastwisePart = {
  id: "castwise-design",
  title: "System design and decisions",
  intro:
    "The 11 design decisions of CastWise, ready for an interview. Each page gives the problem, the options, what was chosen, what it costs, what breaks at 100 times the size, how the question is asked, what a strong answer contains, the traps and the follow-ups with answers. Two pages at the end cover the system at 10,000 screens and how to design a platform like it from a blank page. The AI wrote the code; the pages show you how to say honestly who decided what. Lessons marked Core are the beginner path. Each module ends with typed questions.",
  chapters: true,
  sections: [
    DESIGN_START,
    DECISION_1,
    DECISION_2,
    DECISION_5,
    DECISION_7,
    DECISION_3,
    DECISION_6,
    DECISION_9,
    DECISION_4,
    DECISION_8,
    DECISION_10,
    DECISION_11,
    DESIGN_SCALE,
    DESIGN_SCRATCH,
  ],
};
