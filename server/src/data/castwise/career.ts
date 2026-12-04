// The part "Career growth: the next five years": a report on how software work is changing, the skills that keep a first job, what raises pay, a five-year
// plan, the rules and the proof file that protect a salary, and five roles that can grow, each with a casual roadmap. Notes only: no typed questions.

import {
  CAREER_FUTURE,
  CAREER_PAY,
  CAREER_PLAN,
  CAREER_ROLES,
  CAREER_RULES,
  ROLE_AI,
  ROLE_FDE,
  ROLE_FULLSTACK,
  ROLE_PLATFORM,
  ROLE_SECURITY,
} from "./careerPages";
import type { CastwisePart } from "./types";

export const CAREER_PART: CastwisePart = {
  id: "career-growth",
  title: "Career growth: the next five years",
  intro:
    "A detailed report for the long run: how software development is likely to change in five years and which skills keep your first job, what raises pay, a five-year plan, the rules and the proof file that protect your salary, and five roles that can grow, each with a casual roadmap. It was written on 4 December 2026 from public reports, guides and career posts, and each page says what is evidence and what is my judgement. Nothing here is a promise: check the pay figures and the demand against live job posts every six months.",
  chapters: true,
  sections: [CAREER_FUTURE, CAREER_PAY, CAREER_PLAN, CAREER_RULES, CAREER_ROLES, ROLE_FULLSTACK, ROLE_AI, ROLE_FDE, ROLE_PLATFORM, ROLE_SECURITY],
};
