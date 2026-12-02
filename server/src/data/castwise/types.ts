// The CastWise study parts that are read as notes (the pitch, how CastWise works, and so on): a part is a list of sections,
// each section a list of simple blocks. The typed questions of a part are practice items (data/practice), shown at the bottom.

export type CastwiseBlock =
  | { type: "p"; text: string } // a paragraph
  | { type: "h4"; text: string } // a sub-heading inside a chapter
  | { type: "note"; label: string; text: string } // a highlighted note (a warning, a limit, a "why")
  | { type: "say"; text: string } // words to say aloud, shown in a box
  | { type: "list"; items: string[] }
  | { type: "steps"; title?: string; items: string[] } // a numbered flow
  | { type: "diagram"; label: string; text: string } // a text picture, never longer than 70 characters wide
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "relations"; label: string; rows: { from: string; field: string; to: string; note?: string }[] } // who holds whose id: each row is a small card
  | { type: "sequence"; label: string; steps: { from: string; to: string; text: string }[] } // the steps of a conversation as a numbered list, with a coloured badge for who acts
  | { type: "graph"; label: string; width: number; height: number; nodes: { id: string; label: string; sub?: string; x: number; y: number; w?: number }[]; edges: { from: string; to: string; label?: string; lx?: number; ly?: number; elbow?: boolean }[] } // boxes joined by arrows, drawn as a picture (x and y are the centre of a box in the picture's own units)
  | { type: "lifelines"; label: string; actors: string[]; steps: { from: string; to: string; text: string; reply?: boolean }[] }
  | { type: "code"; label: string; text: string } // a short piece of real code, with line numbers
  | { type: "reveal"; summary: string; blocks: CastwiseBlock[] }; // a "Show the answer" button: its blocks stay hidden until it is pressed // one line for each part and the steps between them (from equal to to: the part works alone)

export interface CastwiseSection {
  id: string;
  heading: string;
  short: string; // a short name for the "On this page" navigation
  level?: "core" | "deeper"; // a lesson of a course: the beginner path (core) or to be read later (deeper)
  group?: string; // the module of a course the lesson belongs to; the side navigation then groups the lessons into an accordion
  blocks: CastwiseBlock[];
}

export interface CastwisePart {
  id: string; // the same id as the part in data/roadmap.ts
  title: string;
  intro: string;
  chapters?: boolean; // true: each section is a chapter with its own page; false or left out: one long page with a side navigation
  sections: CastwiseSection[];
}
