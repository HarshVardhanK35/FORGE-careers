// The practice items of the Machine coding section (the Components Lab can use the same shape later): what the Task and Plan tabs show,
// the key points that his typed explanation is marked against, and the model answer (locked until he passes or tries twice).

export type PracticePartId = "mc-classic" | "sd-designs" | "castwise-pitch" | "castwise-ai-review" | "castwise-design" | "castwise-interview" | "hr-prep"; // more parts (the Components Lab) are added later

export type PracticeLevel = "basic" | "intermediate" | "hard";

export interface PracticeModelAnswer {
  code?: string; // the verified model solution (one file) or, for a design, a text diagram; shown as plain text
  codeLabel?: string; // the label above the code box (the client has a default for code)
  explanation: string[]; // how it works
  commonMistakes: string[];
  followUps: { question: string; answer: string }[];
  selfCheck: string[]; // yes or no questions
  spoken: string; // the four sentences he says aloud
}

export interface PracticeItem {
  id: string;
  partId: PracticePartId;
  title: string;
  group?: string; // a heading the list shows above a run of items (the module of the course)
  level: PracticeLevel;
  timeMinutes?: number; // the time box (classic tasks only)
  requirements: string[]; // what the interviewer says
  mustHave: string[];
  niceToHave: string[];
  plan: string[]; // the steps, in the order to build it
  keyPoints: string[]; // 3 or 4 facts a good explanation contains (the marking uses these)
  model: PracticeModelAnswer;
}
