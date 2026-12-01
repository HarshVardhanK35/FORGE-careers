// The answer framework: the fixed order of steps for any "design X" question. It is not an item to answer; the Common designs page shows it
// as a hint that opens on a click, and the Plan tab of every design uses the same 7 steps.
// Written with Codex, then checked (the time split adds up to a 45-minute round).

export interface PartHint {
  title: string;
  alwaysHas: string[]; // what a good answer always contains
  steps: string[]; // the 7 steps, each with something to say aloud
  timeSplit: string; // a text picture of the steps with the minutes of a 45-minute round
  tips: string[];
}

export const SYSTEM_DESIGN_HINT: PartHint = {
  "title": "How to answer any design (7 steps)",
  "alwaysHas": [
    "State assumptions before using them, and check that the interviewer agrees with the scope.",
    "Show arithmetic, units, average traffic, and an explicitly assumed busy period.",
    "Draw one readable diagram and explain how data moves through it.",
    "For every major choice, name an alternative and explain why you did not choose it.",
    "Explain availability, meaning whether users can use the service, and show how the screen handles waiting and failure."
  ],
  "steps": [
    "1. Clarify: Ask who uses the system, required actions, forbidden behavior, and excluded features. Say, 'I will confirm the user journey before drawing anything.'",
    "2. Estimate: Assume about 10,000 daily users making 10 requests each: 10,000 * 10 / 86,400 = about 1.16 requests per second. Say, 'These are assumptions; I will estimate storage and reads versus writes next.'",
    "3. APIs: List each call's method, path, inputs, response, and errors. Say, 'For example, `POST /items` creates a record; `GET /items/:id` reads it.'",
    "4. Data model: Name records, unique identifiers, fields, and lookup paths; select a store for those access patterns. Say, 'I will start with a `database`, a durable record store, and explain its limits.'",
    "5. High-level design: Draw a `client`, the user's app, an entry point, servers, and storage. Say, 'I will trace creation and reading, adding shared helpers only when needed.'",
    "6. Deep dive: Choose one or two hard parts and explain an example, an alternative, and a failure. Say, 'The `bottleneck`, the part limiting capacity, is where I will focus.'",
    "7. Trade-offs and failures: Explain detection, recovery, screen behavior, and the change needed at ten times the load. Say, 'I will compare each major choice with its alternative. I will name the remaining limits.'"
  ],
  "timeSplit": "1. Clarify ................. 5 min\n2. Estimate ................ 5 min\n3. APIs .................... 5 min\n4. Data model .............. 5 min\n5. High-level design ...... 10 min\n6. Deep dive .............. 10 min\n7. Trade-offs and failures . 5 min\n                            ------\n                            45 min",
  "tips": [
    "Think aloud: state the need, your choice, and the reason before moving on.",
    "Use a simple timing assumption: one day = 24 * 60 * 60 = 86,400 seconds.",
    "Assume each user makes nine reads and one write daily.",
    "Assume one stored record per daily user, each about 200 bytes: 10,000 * 200 = about 2,000,000 bytes initially.",
    "Choose one database initially over several specialized stores because fewer moving parts are easier to explain and operate.",
    "Add a `cache`, a fast temporary copy, only when repeated reads justify it; direct database reads avoid stale copies initially.",
    "Add a `queue`, a waiting list for background work, when users can wait for completion; immediate work gives simpler completion feedback.",
    "When you do not know, admit the gap, state a testable assumption, and explain how you would check it."
  ]
};
