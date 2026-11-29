// The skill roadmap: the skills in the order they open, and their topics.
// Topics are DATA: a correction here needs no change in the code.
// JavaScript (38 topics), HTML+CSS (29 topics) and React (30 topics) have topics so far, chosen from recent interview guides and what React needs; to be checked by the user; the other skills get theirs later.
// A skill without topics shows "Topics coming soon" and keeps its tests locked.

export type Tier = "required" | "moderate" | "skippable";

export interface RoadmapTopic {
  id: string; // unique across all skills, for example "js-closures"
  title: string;
  category: string; // the group it belongs to; the list order inside the skill is the order to learn them
  priority: "must" | "common"; // must = asked almost everywhere or needed for React; common = asked often
}

export interface RoadmapSkill {
  id: string;
  name: string;
  tier: Tier;
  topics: RoadmapTopic[];
}

// the order of this list is the order the skills open (Required first, then Moderate, then Skippable)
export const ROADMAP_SKILLS: RoadmapSkill[] = [
  {
    id: "javascript",
    name: "JavaScript",
    tier: "required",
    topics: [
      { id: "js-values-types", title: "Values, types and type coercion", category: "Basics", priority: "must" },
      { id: "js-truthy-logical", title: "Truthy and falsy, logical operators and short-circuit evaluation", category: "Basics", priority: "must" },
      { id: "js-variables-scope", title: "Variables (var, let, const) and scope", category: "Basics", priority: "must" },
      { id: "js-hoisting", title: "Hoisting and the temporal dead zone", category: "Basics", priority: "must" },
      { id: "js-operators-equality", title: "Operators and equality (== and ===)", category: "Basics", priority: "must" },
      { id: "js-control-flow", title: "Control flow and loops", category: "Basics", priority: "must" },
      { id: "js-functions", title: "Functions: declarations, expressions, arrow functions, default and rest parameters", category: "Basics", priority: "must" },
      { id: "js-objects", title: "Objects and property access (shorthand and computed keys)", category: "Basics", priority: "must" },
      { id: "js-arrays", title: "Arrays and the array methods (map, filter, reduce, find, some, every, sort)", category: "Basics", priority: "must" },
      { id: "js-strings-numbers", title: "Strings, template literals and numbers", category: "Basics", priority: "common" },
      { id: "js-destructuring-spread", title: "Destructuring, spread and rest", category: "Basics", priority: "must" },
      { id: "js-optional-nullish", title: "Optional chaining and nullish coalescing", category: "Basics", priority: "must" },
      { id: "js-modules", title: "Modules (ES modules and CommonJS)", category: "Basics", priority: "must" },
      { id: "js-closures", title: "Closures (including closures in loops and stale closures)", category: "Core", priority: "must" },
      { id: "js-this-binding", title: "this, call, apply and bind (and this in arrow functions)", category: "Core", priority: "must" },
      { id: "js-prototypes", title: "Prototypes and the prototype chain", category: "Core", priority: "must" },
      { id: "js-classes", title: "Classes and inheritance", category: "Core", priority: "common" },
      { id: "js-higher-order", title: "Higher-order functions and callbacks", category: "Core", priority: "must" },
      { id: "js-currying-compose", title: "Currying and function composition", category: "Core", priority: "common" },
      { id: "js-immutability", title: "Immutability: shallow and deep copies, structuredClone, toSorted, toReversed and with", category: "Core", priority: "must" },
      { id: "js-errors", title: "Error handling (try, catch, finally, custom errors)", category: "Core", priority: "common" },
      { id: "js-json-dates-regex", title: "JSON, dates and regular expressions", category: "Core", priority: "common" },
      { id: "js-map-set", title: "Map and Set", category: "Core", priority: "common" },
      { id: "js-callbacks-promises", title: "Callbacks versus promises", category: "Async", priority: "common" },
      { id: "js-promises", title: "Promises (then, catch, finally, chaining)", category: "Async", priority: "must" },
      { id: "js-async-await", title: "async and await, with error handling", category: "Async", priority: "must" },
      { id: "js-event-loop", title: "The event loop: call stack, microtasks, macrotasks and output order", category: "Async", priority: "must" },
      { id: "js-timers", title: "Timers (setTimeout and setInterval)", category: "Async", priority: "must" },
      { id: "js-promise-combinators", title: "Promise.all, allSettled, race and any (and writing your own)", category: "Async", priority: "must" },
      { id: "js-debounce-throttle", title: "Debounce and throttle, written from scratch", category: "Async", priority: "must" },
      { id: "js-fetch-abort", title: "The Fetch API, AbortController and handling HTTP errors", category: "Async", priority: "must" },
      { id: "js-dom", title: "DOM selection and manipulation", category: "Browser", priority: "must" },
      { id: "js-dom-events", title: "Events: bubbling, capturing, delegation, preventDefault and stopPropagation", category: "Browser", priority: "must" },
      { id: "js-web-storage", title: "Web storage (localStorage and sessionStorage) and cookie basics", category: "Browser", priority: "common" },
      { id: "js-memory", title: "Memory leaks and garbage collection", category: "Browser", priority: "common" },
      { id: "js-polyfills", title: "Polyfills for map, filter, reduce and bind", category: "Coding round", priority: "must" },
      { id: "js-deep-clone-equal", title: "deepClone and deepEqual", category: "Coding round", priority: "common" },
      { id: "js-array-utilities", title: "Array and object utilities (flatten, group by, unique)", category: "Coding round", priority: "common" },
    ],
  },
  {
    id: "css", // the id stays "css" so that saved progress keeps working; the name is HTML+CSS
    name: "HTML+CSS",
    tier: "required",
    topics: [
      { id: "hc-document-structure", title: "Document structure, elements, attributes and block versus inline", category: "HTML", priority: "must" },
      { id: "hc-semantic-html", title: "Semantic HTML (header, nav, main, section, article, footer)", category: "HTML", priority: "must" },
      { id: "hc-links-images-media", title: "Links, images and media (alt text, responsive images)", category: "HTML", priority: "must" },
      { id: "hc-forms", title: "Forms and inputs (labels, input types, validation attributes, button types)", category: "HTML", priority: "must" },
      { id: "hc-lists-tables", title: "Lists and tables", category: "HTML", priority: "common" },
      { id: "hc-html-accessibility", title: "HTML accessibility basics (headings, landmarks, labels, focus order, ARIA only when needed)", category: "HTML", priority: "must" },
      { id: "hc-selectors", title: "Selectors and combinators", category: "CSS basics", priority: "must" },
      { id: "hc-cascade-specificity", title: "The cascade, specificity and inheritance", category: "CSS basics", priority: "must" },
      { id: "hc-box-model", title: "The box model and box-sizing", category: "CSS basics", priority: "must" },
      { id: "hc-units", title: "Units (px, rem, em, %, vw, vh, dvh)", category: "CSS basics", priority: "must" },
      { id: "hc-display", title: "display (block, inline, inline-block, none) and visibility", category: "CSS basics", priority: "must" },
      { id: "hc-positioning", title: "Positioning (relative, absolute, fixed, sticky)", category: "CSS basics", priority: "must" },
      { id: "hc-z-index-stacking", title: "z-index and the stacking context", category: "CSS basics", priority: "must" },
      { id: "hc-pseudo", title: "Pseudo-classes and pseudo-elements (:hover, :focus-visible, ::before)", category: "CSS basics", priority: "must" },
      { id: "hc-backgrounds-borders", title: "Backgrounds, borders, shadows and gradients", category: "CSS basics", priority: "common" },
      { id: "hc-transitions-animations", title: "Transitions and animations (including prefers-reduced-motion)", category: "CSS basics", priority: "common" },
      { id: "hc-flexbox-basics", title: "Flexbox basics and alignment", category: "Layout", priority: "must" },
      { id: "hc-flexbox-practice", title: "Flexbox in practice (grow, shrink, basis, wrap, gap)", category: "Layout", priority: "must" },
      { id: "hc-grid-basics", title: "CSS Grid basics", category: "Layout", priority: "must" },
      { id: "hc-grid-practice", title: "Grid in practice (areas, auto-fit with minmax, subgrid)", category: "Layout", priority: "must" },
      { id: "hc-layout-patterns", title: "Centering and common layout patterns (navbar, cards, holy grail)", category: "Layout", priority: "must" },
      { id: "hc-mobile-first-media", title: "Mobile-first design and media queries", category: "Responsive", priority: "must" },
      { id: "hc-fluid-sizing", title: "Fluid sizing and responsive images (clamp, aspect-ratio, object-fit, srcset)", category: "Responsive", priority: "common" },
      { id: "hc-container-queries", title: "Container queries", category: "Responsive", priority: "common" },
      { id: "hc-custom-properties", title: "Custom properties (variables) and theming, including dark mode", category: "Modern CSS", priority: "must" },
      { id: "hc-css-architecture", title: "CSS architecture and styling in React (BEM, utility-first like Tailwind, CSS Modules)", category: "Modern CSS", priority: "must" },
      { id: "hc-rendering-performance", title: "Browser rendering and CSS performance (reflow versus repaint, will-change, critical CSS)", category: "Practice", priority: "common" },
      { id: "hc-debugging-crossbrowser", title: "Debugging with DevTools and cross-browser issues", category: "Practice", priority: "must" },
      { id: "hc-css-accessibility", title: "CSS and accessibility (focus styles, contrast, hiding content for screen readers)", category: "Practice", priority: "must" },
    ],
  },
  {
    id: "react",
    name: "React",
    tier: "required",
    topics: [
      { id: "react-jsx-rendering", title: "JSX and how React renders", category: "Basics", priority: "must" },
      { id: "react-components-props", title: "Components and props", category: "Basics", priority: "must" },
      { id: "react-lists-keys", title: "Lists and keys", category: "Basics", priority: "must" },
      { id: "react-conditional-rendering", title: "Conditional rendering", category: "Basics", priority: "must" },
      { id: "react-events", title: "Events and handling user input", category: "Basics", priority: "must" },
      { id: "react-usestate", title: "useState and updating state (batching, functional updates)", category: "Hooks", priority: "must" },
      { id: "react-useeffect", title: "useEffect (dependencies, cleanup, common mistakes)", category: "Hooks", priority: "must" },
      { id: "react-useref", title: "useRef and the DOM", category: "Hooks", priority: "must" },
      { id: "react-usecontext", title: "useContext and the Context API", category: "Hooks", priority: "must" },
      { id: "react-usereducer", title: "useReducer", category: "Hooks", priority: "must" },
      { id: "react-memoization", title: "useMemo, useCallback and React.memo", category: "Hooks", priority: "must" },
      { id: "react-custom-hooks", title: "Custom hooks and the rules of hooks", category: "Hooks", priority: "must" },
      { id: "react-concurrent-hooks", title: "useId, useTransition and useDeferredValue", category: "Hooks", priority: "common" },
      { id: "react-lifting-state", title: "Lifting state up and component communication", category: "Data flow", priority: "must" },
      { id: "react-forms", title: "Controlled and uncontrolled components, forms", category: "Data flow", priority: "must" },
      { id: "react-data-fetching", title: "Fetching data (loading, errors, race conditions)", category: "Data flow", priority: "must" },
      { id: "react-state-location", title: "Choosing where state lives (local, context, external library)", category: "Data flow", priority: "must" },
      { id: "react-stale-closures", title: "Stale closures in handlers and effects", category: "Data flow", priority: "must" },
      { id: "react-reconciliation", title: "The virtual DOM, reconciliation and keys", category: "Rendering", priority: "must" },
      { id: "react-rerenders", title: "Why components re-render and how to avoid extra renders", category: "Rendering", priority: "must" },
      { id: "react-performance", title: "Performance (Profiler, code splitting with lazy and Suspense)", category: "Rendering", priority: "must" },
      { id: "react-portals-fragments", title: "Portals and fragments", category: "Rendering", priority: "common" },
      { id: "react-forwarding-refs", title: "Passing refs to child components", category: "Rendering", priority: "common" },
      { id: "react-composition", title: "Composition (children, render props, compound components)", category: "Patterns", priority: "must" },
      { id: "react-error-boundaries", title: "Error boundaries", category: "Patterns", priority: "must" },
      { id: "react-hoc", title: "Higher-order components", category: "Patterns", priority: "common" },
      { id: "react-project-structure", title: "Project structure and good practice", category: "Patterns", priority: "common" },
      { id: "react-router", title: "React Router: routes, links, params, nested and protected routes", category: "Routing", priority: "must" },
      { id: "react-19-actions", title: "React 19: actions, useActionState, use and useOptimistic", category: "React 19 and beyond", priority: "common" },
      { id: "react-server-components", title: "Server components and how Next.js uses them", category: "React 19 and beyond", priority: "common" },
    ],
  },
  {
    id: "typescript",
    name: "TypeScript",
    tier: "required",
    topics: [
      { id: "ts-types-inference", title: "Types, inference and type erasure", category: "Basics", priority: "must" },
      { id: "ts-primitives-arrays-tuples", title: "Primitives, arrays and tuples", category: "Basics", priority: "must" },
      { id: "ts-object-types", title: "Object types (optional, readonly, index signatures)", category: "Basics", priority: "must" },
      { id: "ts-type-vs-interface", title: "type versus interface", category: "Basics", priority: "must" },
      { id: "ts-any-unknown-never", title: "any, unknown and never", category: "Basics", priority: "must" },
      { id: "ts-literal-const", title: "Literal types and as const", category: "Basics", priority: "must" },
      { id: "ts-enums-alternatives", title: "Enums and union alternatives", category: "Basics", priority: "common" },
      { id: "ts-function-types", title: "Typing functions (parameters, returns, optional, rest)", category: "Functions", priority: "must" },
      { id: "ts-overloads", title: "Function overloads", category: "Functions", priority: "common" },
      { id: "ts-callbacks-this", title: "Callback types and this", category: "Functions", priority: "common" },
      { id: "ts-unions-narrowing", title: "Unions and narrowing (typeof, in, instanceof)", category: "Narrowing", priority: "must" },
      { id: "ts-type-guards", title: "Type guards and predicates", category: "Narrowing", priority: "must" },
      { id: "ts-discriminated-unions", title: "Discriminated unions", category: "Narrowing", priority: "must" },
      { id: "ts-exhaustive-never", title: "Exhaustive checking with never", category: "Narrowing", priority: "common" },
      { id: "ts-strict-null", title: "Strict null checks (null, undefined, optional chaining)", category: "Narrowing", priority: "must" },
      { id: "ts-generics-basics", title: "Generics basics", category: "Generics", priority: "must" },
      { id: "ts-generic-constraints", title: "Generic constraints and defaults", category: "Generics", priority: "must" },
      { id: "ts-generic-functions-interfaces", title: "Generic functions, interfaces and classes", category: "Generics", priority: "must" },
      { id: "ts-keyof-typeof-indexed", title: "keyof, typeof and indexed access types", category: "Type operators", priority: "must" },
      { id: "ts-utility-types", title: "Utility types (Partial, Pick, Omit, Record, Required, Readonly)", category: "Type operators", priority: "must" },
      { id: "ts-returntype-awaited", title: "ReturnType, Parameters and Awaited", category: "Type operators", priority: "common" },
      { id: "ts-mapped-types", title: "Mapped types", category: "Type operators", priority: "common" },
      { id: "ts-conditional-infer", title: "Conditional types and infer", category: "Type operators", priority: "common" },
      { id: "ts-template-literal-types", title: "Template literal types", category: "Type operators", priority: "common" },
      { id: "ts-structural-typing", title: "Structural typing and assignability", category: "Structure and tooling", priority: "must" },
      { id: "ts-assertions-satisfies", title: "Type assertions, the ! operator and satisfies", category: "Structure and tooling", priority: "common" },
      { id: "ts-classes", title: "Classes (modifiers, abstract, implements)", category: "Structure and tooling", priority: "common" },
      { id: "ts-modules-declarations", title: "Modules, import type, .d.ts files and @types", category: "Structure and tooling", priority: "must" },
      { id: "ts-tsconfig", title: "tsconfig and strict mode", category: "Structure and tooling", priority: "must" },
      { id: "ts-react-props-events-hooks", title: "Typing React props, events and hooks", category: "In practice", priority: "must" },
      { id: "ts-react-context-reducer", title: "Typing context, reducers and custom hooks", category: "In practice", priority: "must" },
      { id: "ts-async-fetch", title: "Typing async code, promises and fetch", category: "In practice", priority: "must" },
      { id: "ts-express-node", title: "Typing Express and Node", category: "In practice", priority: "common" },
      { id: "ts-errors-validation", title: "Typing caught errors and runtime validation with Zod", category: "In practice", priority: "must" },
    ],
  },
  {
    id: "tanstack-query",
    name: "TanStack Query",
    tier: "required",
    topics: [
      { id: "tq-server-vs-client", title: "Server state vs client state, and useEffect vs Query vs Redux Toolkit", category: "Basics", priority: "must" },
      { id: "tq-queryclient-provider", title: "QueryClient, QueryClientProvider and the devtools", category: "Basics", priority: "must" },
      { id: "tq-usequery", title: "useQuery: queryKey, queryFn and the data and status fields", category: "Basics", priority: "must" },
      { id: "tq-query-keys", title: "Query keys: structure and how they identify data", category: "Basics", priority: "must" },
      { id: "tq-stale-gc", title: "staleTime vs gcTime: fresh, stale and inactive data", category: "Caching and refetching", priority: "must" },
      { id: "tq-refetching", title: "Refetching, the enabled option and dependent queries", category: "Caching and refetching", priority: "must" },
      { id: "tq-loading-error-states", title: "Loading, error and retry states: isPending, isFetching, isError", category: "Caching and refetching", priority: "must" },
      { id: "tq-usemutation", title: "useMutation: mutate, mutateAsync and the callbacks", category: "Mutations", priority: "must" },
      { id: "tq-cache-updates", title: "Updating the cache: invalidateQueries and setQueryData", category: "Mutations", priority: "must" },
      { id: "tq-optimistic", title: "Optimistic updates with rollback", category: "Mutations", priority: "must" },
      { id: "tq-pagination-prefetch-select", title: "Pagination, prefetching and select", category: "Patterns and practice", priority: "must" },
      { id: "tq-typing-organising", title: "Typing queries and mutations, query key factories and custom hooks", category: "Patterns and practice", priority: "must" },
      { id: "tq-infinite-queries", title: "Infinite queries with useInfiniteQuery", category: "Patterns and practice", priority: "common" },
      { id: "tq-error-handling", title: "Error boundaries and global error handling", category: "Patterns and practice", priority: "common" },
      { id: "tq-suspense-ssr", title: "Suspense and server rendering with useSuspenseQuery", category: "Patterns and practice", priority: "common" },
      { id: "tq-testing", title: "Testing components that use Query", category: "Patterns and practice", priority: "common" },
    ],
  },
  { id: "node-express", name: "Node and Express", tier: "required", topics: [] },
  { id: "rest", name: "REST", tier: "required", topics: [] },
  { id: "mongodb-mongoose", name: "MongoDB and Mongoose", tier: "required", topics: [] },
  { id: "jwt-auth", name: "JWT authentication", tier: "required", topics: [] },
  { id: "redux-toolkit", name: "Redux Toolkit", tier: "moderate", topics: [] },
  { id: "jest", name: "Jest", tier: "moderate", topics: [] },
  { id: "react-testing-library", name: "React Testing Library", tier: "moderate", topics: [] },
  { id: "accessibility", name: "Accessibility", tier: "moderate", topics: [] },
  { id: "web-performance", name: "Web performance", tier: "moderate", topics: [] },
  { id: "web-security", name: "Web security", tier: "moderate", topics: [] },
  { id: "git-github-actions", name: "Git and GitHub Actions", tier: "moderate", topics: [] },
  { id: "docker", name: "Docker", tier: "moderate", topics: [] },
  { id: "reviewing-ai-code", name: "Reviewing AI-written code", tier: "moderate", topics: [] },
  { id: "playwright", name: "Playwright", tier: "skippable", topics: [] },
  { id: "nextjs", name: "Next.js", tier: "skippable", topics: [] },
];

// The sections after the skills; their content is added later (notes, checklists and study flows; no code editor, he codes in VS Code).
// castwise: one package. He rebuilds chosen client components and server logic from a blank file and the assistant reviews them, so
//   the resume says exactly what he built; the rest is written from the real code and labelled as built with AI help.
// machine-coding, system-design and dsa: notes and practice lists, with no tests.
export type ProjectGroup = "castwise" | "machine-coding" | "system-design" | "dsa";

export interface RoadmapProject {
  id: string;
  name: string;
  group: ProjectGroup;
  flows: { id: string; title: string }[];
}

export const ROADMAP_PROJECTS: RoadmapProject[] = [
  { id: "castwise-pitch", name: "Project pitch and architecture", group: "castwise", flows: [] },
  { id: "castwise-client", name: "Client", group: "castwise", flows: [] },
  { id: "castwise-server", name: "Server", group: "castwise", flows: [] },
  { id: "castwise-design", name: "System design and decisions", group: "castwise", flows: [] },
  { id: "castwise-ai-review", name: "AI-written code review", group: "castwise", flows: [] },
  { id: "castwise-interview", name: "Trade-offs, interview questions and STAR stories", group: "castwise", flows: [] },
  { id: "mc-client", name: "Client components (basic and intermediate)", group: "machine-coding", flows: [] },
  { id: "mc-server", name: "Server logic (basic and intermediate)", group: "machine-coding", flows: [] },
  { id: "mc-classic", name: "Classic tasks with a time box", group: "machine-coding", flows: [] },
  { id: "sd-framework", name: "Answer framework", group: "system-design", flows: [] },
  { id: "sd-designs", name: "Common designs", group: "system-design", flows: [] },
  { id: "dsa-topics", name: "Core topics and patterns", group: "dsa", flows: [] },
  { id: "dsa-problems", name: "Problem list", group: "dsa", flows: [] },
];
