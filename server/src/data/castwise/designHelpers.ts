// The part "System design and decisions": every decision page is built from the same pieces, so each one has the same shape and
// the same interview material (how the question is asked, what a strong answer contains, the traps, the follow-ups with answers).

import type { CastwiseBlock, CastwiseSection } from "./types";

export interface DecisionLesson {
  id: string;
  group: string;
  level: "core" | "deeper";
  short: string;
  heading: string;
  problem: string[]; // paragraphs
  options: [string, string, string][]; // option, for, against
  choice: string[]; // what was chosen and how it works
  tradeoffs: string[];
  scale: string[]; // what changes at about 100 times the size
  asked: string[]; // how the interviewer may ask it
  strong: string[]; // what a strong answer contains, in order
  traps: string[];
  followUps: [string, string][]; // a follow-up question and its answer
  say: string;
}

const HONEST =
  "The AI assistant wrote the code. This decision was weighed in the project's decision notes, so use the sentence that is true for you: **\"I chose X over Y because...\"** if you picked between the options, or **\"the assistant proposed X; I checked it against Y and kept it because...\"** if it proposed it. Never say \"I built it\" for something you only directed.";

export function decisionLesson(d: DecisionLesson): CastwiseSection {
  const blocks: CastwiseBlock[] = [
    { type: "h4", text: "The problem" },
    ...d.problem.map((text): CastwiseBlock => ({ type: "p", text })),

    { type: "h4", text: "The options that were on the table" },
    { type: "table", head: ["Option", "For", "Against"], rows: d.options.map(([option, forText, against]) => [option, forText, against]) },

    { type: "h4", text: "What was chosen, and how it works" },
    { type: "list", items: d.choice },

    { type: "h4", text: "The trade-offs: what it costs" },
    { type: "list", items: d.tradeoffs },

    { type: "h4", text: "At 100 times the size (about 10,000 screens)" },
    { type: "p", text: "A design answer is not finished until you say **what would break first** and **what you would change**. Here is that answer for this decision:" },
    { type: "list", items: d.scale },

    { type: "h4", text: "In the interview" },
    { type: "p", text: "**How the question may be asked:**" },
    { type: "list", items: d.asked },
    { type: "p", text: "**What a strong answer contains, in this order:**" },
    { type: "steps", items: d.strong },
    { type: "p", text: "**Traps to avoid:**" },
    { type: "list", items: d.traps },
    { type: "p", text: "**Follow-ups they may ask.** Answer each aloud first, then open it:" },
    ...d.followUps.map(
      ([question, answer]): CastwiseBlock => ({
        type: "reveal",
        summary: question,
        blocks: [{ type: "p", text: answer }],
      })
    ),
    { type: "say", text: d.say },
    { type: "note", label: "Say it honestly", text: HONEST },
  ];
  return { id: d.id, group: d.group, level: d.level, heading: d.heading, short: d.short, blocks };
}
