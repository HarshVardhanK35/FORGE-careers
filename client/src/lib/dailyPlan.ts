export interface PlanBlock {
  title: string;
  minutes: number;
  detail: string;
}

export interface DayPlan {
  id: "ten" | "eleven";
  label: string;
  note: string;
  blocks: PlanBlock[];
}

export function formatMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours === 0) return `${minutes} min`;
  return minutes === 0 ? `${hours} h` : `${hours} h ${minutes} min`;
}

// Flexible budgets: meals and breaks are outside these focused minutes.
const NORMAL_DAY: PlanBlock[] = [
  { title: "Required skill: learning", minutes: 120, detail: "Study the next topics in order, then explain them without notes." },
  { title: "Required skill: coding", minutes: 120, detail: "Implement examples from memory, then change a requirement." },
  { title: "Required skill: revision and tests", minutes: 60, detail: "Recall yesterday's topics, test yourself and fix gaps." },
  { title: "CastWise / Components Lab", minutes: 90, detail: "Rebuild a manageable part, test it and explain your choices." },
  { title: "Machine coding / DSA", minutes: 90, detail: "Attempt one independent task, then review edge cases. Favour machine coding initially." },
  { title: "Applications and follow-ups", minutes: 60, detail: "Aim for 10 relevant applications; include referrals and follow-ups." },
  { title: "Technical speaking and HR", minutes: 45, detail: "Explain one technical topic and practise one truthful HR answer." },
  { title: "Daily review and tomorrow's tasks", minutes: 15, detail: "Record mistakes and choose the next concrete tasks." },
];

export const DAY_PLANS: DayPlan[] = [
  { id: "ten", label: "10 hours", note: "Your normal day: five hours for Required skills. Meals and breaks are additional.", blocks: NORMAL_DAY },
  {
    id: "eleven", label: "11 hours",
    note: "An optional extra hour when you have the energy. Keep the same core routine.",
    blocks: [
      ...NORMAL_DAY,
      { title: "Moderate skills", minutes: 30, detail: "Study something connected to today's practice, such as debugging or testing." },
      { title: "Retry a weak coding problem", minutes: 30, detail: "Solve a previous difficulty again without the solution." },
    ],
  },
];

export const LEARNING_ORDER = [
  { title: "JavaScript", detail: "Arrays and objects, closures, promises, event loop, debounce and throttle." },
  { title: "HTML+CSS", detail: "Semantic HTML, forms, Flexbox, Grid and responsive layouts." },
  { title: "React", detail: "Rendering, state, effects, forms, routing and reusable components." },
  { title: "TypeScript", detail: "Apply types to the React examples you already built." },
  { title: "TanStack Query", detail: "Fetching, loading and errors, mutations and cache invalidation." },
  { title: "REST → Node and Express", detail: "Understand requests and responses, then implement routes, validation and error handling." },
  { title: "MongoDB and Mongoose", detail: "Models, queries, indexes and relationships." },
  { title: "JWT authentication", detail: "Connect login, cookies, refresh tokens and access checks." },
];
