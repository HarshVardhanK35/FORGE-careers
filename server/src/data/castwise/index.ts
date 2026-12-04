// Lookups for the CastWise parts that are read as notes (more parts are added the same way).

import { AI_REVIEW_PART } from "./aiReview";
import { CAREER_PART } from "./career";
import { DESIGN_PART } from "./design";
import { HOW_PART } from "./how";
import { HR_PART } from "./hr";
import { INTERVIEW_PART } from "./interview";
import { LAB_PART } from "./lab";
import { PITCH_PART } from "./pitch";
import { TIPS_PART } from "./tips";
import type { CastwisePart } from "./types";

const PARTS: CastwisePart[] = [PITCH_PART, HOW_PART, AI_REVIEW_PART, DESIGN_PART, INTERVIEW_PART, LAB_PART, HR_PART, TIPS_PART, CAREER_PART];

export function getCastwisePart(partId: string): CastwisePart | undefined {
  return PARTS.find((part) => part.id === partId);
}

export function hasCastwiseNotes(partId: string): boolean {
  return PARTS.some((part) => part.id === partId);
}

export type { CastwiseBlock, CastwisePart, CastwiseSection } from "./types";
