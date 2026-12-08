import { LEARNING_ORDER } from "./dailyPlan";

interface GuidePage {
  title: string;
  introduction: string;
  items: { title: string; detail: string }[];
  takeaway: string;
  example?: string;
}

// Reuse the core order shown in Daily plan. This guide does not change skill unlocks.
export const SKILLS_ROADMAP: GuidePage[] = [
  {
    title: "Start with the web foundations",
    introduction: "Keep one main skill at a time. Refresh familiar material quickly and spend longer on the parts you cannot explain or code.",
    items: LEARNING_ORDER.slice(0, 2),
    takeaway: "Explain an array method or closure, then build a small responsive form without copying. You do not need perfect mastery before React.",
  },
  {
    title: "Build the frontend in this order",
    introduction: "Use each new skill to improve a small interface you already understand.",
    items: LEARNING_ORDER.slice(2, 5),
    takeaway: "Build a typed interface that fetches data and handles loading, errors, empty results and updates. Explain which state belongs on the client.",
  },
  {
    title: "Connect the backend",
    introduction: "Understand the request first, then follow it through the server, database and authentication checks.",
    items: LEARNING_ORDER.slice(5),
    takeaway: "Trace one request end to end. Implement a validated route and explain what happens when input is invalid or access is denied.",
  },
  {
    title: "Make the feature reliable",
    introduction: "Follow this sequence, applying each skill to the code you practise. You can bring a relevant topic forward when you need it.",
    items: [
      { title: "Debugging", detail: "Reproduce a problem, inspect the evidence and fix its cause." },
      { title: "Git and GitHub Actions", detail: "Review changes, manage branches and run checks before shipping." },
      { title: "Jest", detail: "Test expected behavior, failure paths and meaningful boundaries." },
      { title: "React Testing Library", detail: "Test visible behavior through accessible user interactions." },
      { title: "Web security", detail: "Apply access checks, safe input handling and secure browser/server boundaries." },
      { title: "Web performance", detail: "Measure the slow part before choosing an optimization." },
      { title: "Docker", detail: "Package and run a small application with clear configuration." },
    ],
    takeaway: "Show a bug you diagnosed, a useful test and a deployment you understand. Read the diff and explain your choices.",
  },
  {
    title: "Add supporting skills deliberately",
    introduction: "Required foundations come first. Bring a supporting skill forward when a role or your current practice needs it.",
    items: [
      { title: "Vue 3", detail: "Refresh components, reactivity, routing and state. Move this earlier for a Vue interview. Notes only; questions are deferred." },
      { title: "Accessibility", detail: "Practise semantic HTML, keyboard use, focus, labels and forms. Use the notes now and take question sets when available." },
      { title: "Redux Toolkit", detail: "Study shared client state after React fundamentals. If its notes are not available yet, continue with your current practice." },
      { title: "Building with AI APIs", detail: "Learn API integration, structured output and RAG, then build the separate interview assistant. This skill has no question sets or tests." },
    ],
    takeaway: "Keep Skippable skills and Career Growth for later unless an interview needs them. Do not postpone applications to finish every section.",
  },
];

export const STUDY_GUIDE: GuidePage[] = [
  {
    title: "Use this loop for every topic",
    introduction: "Reading is the first step. The goal is to recall an idea and use it without a solution in front of you.",
    items: [
      { title: "Read and understand", detail: "Open Learn, read the explanation and trace the example. Identify what changes and why." },
      { title: "Close and explain", detail: "Close the notes and explain the idea aloud in plain words. Name a situation where you would use it." },
      { title: "Code and change something", detail: "Write a small example from memory. Change one requirement and try an edge case before reopening the notes." },
      { title: "Check and revisit", detail: "Compare your result, correct the gap and retry it later. Tick a topic when you have studied and practised it; a tick is not proof of mastery." },
    ],
    takeaway: "Leave each topic with a plain explanation, a working example, one use case and one mistake to avoid.",
  },
  {
    title: "Keep handwritten notes short",
    introduction: "Use pen and paper to recall ideas, not to copy the whole lesson. Write after closing FORGE, then check and correct your gaps.",
    items: [
      { title: "The idea in your words", detail: "Write two or three lines explaining what the concept does and when you would use it." },
      { title: "One tiny example", detail: "Write a few lines of code from memory and state the result. Run the example in your editor." },
      { title: "One mistake or question", detail: "Record the point you forgot, misunderstood or need to retry. Skip material you already recall comfortably." },
    ],
    example: "Closure: a function keeps access to its outer variables.\nUse: keep a counter between calls.\n\nfunction counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst next = counter();\nnext(); // 1\nnext(); // 2\n\nRemember: a new counter() creates separate state.",
    takeaway: "Your notebook should be a quick revision aid. Most study time should go into recall, coding and explanation.",
  },
  {
    title: "Turn learning into interview readiness",
    introduction: "Keep practice and applications running beside your main skill. Use Daily plan for time blocks and Home for the tasks you choose.",
    items: [
      { title: "CastWise and Components Lab", detail: "Rebuild CastWise parts yourself and explain their client/server flow. You do not need to rebuild FORGE." },
      { title: "Machine coding, DSA and System design", detail: "Practise one manageable task independently. Start with basic array/string problems; connect design trade-offs to features you understand." },
      { title: "Speaking and mock interviews", detail: "Explain a concept or project decision aloud. Try timed coding and mock interviews; review the gaps instead of only reading more." },
      { title: "Applications and follow-ups", detail: "Apply while learning. Use Behavioural and HR plus Job Search Tips, and prioritize the requirements of any booked interview." },
      { title: "Decide when to move on", detail: "Move forward when you can explain the core idea, code a small variation and handle a failure case. Revisit weak topics tomorrow and again later that week." },
    ],
    takeaway: "Use available tests after studying, but never wait for pending question sets to practise. Notes-only topics use coding or projects. Completion cannot guarantee a job.",
  },
];
