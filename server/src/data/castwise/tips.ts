// The part "Job search tips": where to apply, the safety checks, how to apply and get calls, referrals, cold messages and recruiters,
// honest shortcuts, mistakes, and how to learn and take notes. Notes only: it has no typed questions.

import {
  TIPS_APPLY,
  TIPS_CHEATS,
  TIPS_COLD,
  TIPS_COMPANIES,
  TIPS_LEARN,
  TIPS_MISTAKES,
  TIPS_REFERRAL,
  TIPS_ROUTINE,
  TIPS_SAFETY,
  TIPS_WHERE,
} from "./tipsPages";
import type { CastwisePart } from "./types";

export const TIPS_PART: CastwisePart = {
  id: "tips-jobs",
  title: "Job search tips",
  intro:
    "Everything about finding the job itself: where to apply and how each site rates, how to stay safe, how to apply and get calls, referrals in detail, cold messages, recruiters, honest shortcuts, mistakes to avoid, and how to learn and write notes. The ratings and the tips come from public guides, reviews and candidate posts, and each page says what is certain and what is not. Test one idea at a time for a week, and keep what works.",
  chapters: true,
  sections: [TIPS_WHERE, TIPS_COMPANIES, TIPS_SAFETY, TIPS_APPLY, TIPS_REFERRAL, TIPS_COLD, TIPS_CHEATS, TIPS_MISTAKES, TIPS_LEARN, TIPS_ROUTINE],
};
