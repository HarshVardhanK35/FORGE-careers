// AI-written code review, a course. Module 5: quality and tests. Three lessons with short pieces of real CastWise code
// (the screen's connection hook, the Ignition tests and the package lists of the project).

import type { CastwiseSection } from "./types";

// ---------------------------------------------------------------------------------------------------------------------------
// 5.1 Size and structure
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_5_1: CastwiseSection = {
  id: "m5-structure",
  group: "5. Quality and tests",
  level: "deeper",
  heading: "5.1 Size and structure: the code that only grows",
  short: "5.1 Size and structure",
  blocks: [
    {
      type: "p",
      text: "A person who writes code gets tired of a long function and splits it. An AI assistant never gets tired. Asked for one more feature, it **adds to what is there**. After twenty requests, one function does twenty things. It still works, and nobody can safely change it. A reviewer's job is to notice this **while it is still cheap to fix**.",
    },

    { type: "h4", text: "The code in CastWise: a hook that does everything" },
    {
      type: "p",
      text: "`useScreenConnection` is the React hook that keeps a TV connected (chapters 4 and 5). It is 387 lines long, and **one `useEffect` inside it is more than 250 lines**. These are the lines at the top of it, and the line that closes the effect:",
    },
    {
      type: "code",
      label: "client/src/hooks/useScreenConnection.js (shortened)",
      text: [
        "export function useScreenConnection(screenToken, { activeIdRef, setNow }) {",
        "  const [manifest, setManifest] = useState(null);",
        '  const [connection, setConnection] = useState("connecting");',
        "  const [online, setOnline] = useState(true);",
        "  const [offlineLock, setOfflineLock] = useState(null);",
        "  const [bannerOn, setBannerOn] = useState(false);",
        "  const [backOnline, setBackOnline] = useState(false);",
        "  const stripShownRef = useRef(false);",
        "  const [refreshTick, setRefreshTick] = useState(0);",
        "  const manifestSig = useRef(null);",
        "  const clientRef = useRef(null);",
        "  const idRef = useRef(null);",
        "",
        "  useEffect(() => {",
        "    let cancelled = false;",
        "    let mqttClient = null;",
        "    let heartbeatTimer = null;",
        "    let retryTimer = null;",
        "    let backOnlineTimer = null;",
        "    let resolvedId = null;",
        "    // ... about 250 more lines: connect, retry, subscribe, heartbeat, control messages, manifests",
        "  }, [screenToken, activeIdRef, setNow]);",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "**List the jobs that this one effect does.** Then say **what makes it hard to review and risky to change**, and how you would split it.",
    },
    {
      type: "reveal",
      summary: "What does the effect do, and why is it risky?",
      blocks: [
        {
          type: "list",
          items: [
            "**It does at least eight jobs:** claim the connection (with a timeout), retry while the server still counts an old page, open the MQTT link, subscribe to two topics, send the heartbeat, handle four kinds of control message (disconnect, reconnect, refresh, pull logs), handle manifests (compare, save, refresh the clock), and track online and offline (with the browser's events and timers).",
            "**Six variables are shared by all of them** (`cancelled`, `mqttClient`, `heartbeatTimer`, `retryTimer`, `backOnlineTimer`, `resolvedId`). Any part can change them, so to understand one job you must hold all of the others in your head.",
            "**The cleanup must undo everything,** and it is at the other end of 250 lines. A timer or a listener that is missed leaks, and the leak shows only after hours of use on a TV.",
            "**Timing bugs hide here.** `cancelled` is checked in many places, and a new async step added later can forget to check it.",
            "**It cannot be tested** without a broker and a server, so nothing guards it when someone changes it.",
            "**It grew by addition.** Offline marking, banners, refresh, pull logs and the storage report each arrived as one more request. Nobody was asked to step back and restructure.",
          ],
        },
        {
          type: "list",
          items: [
            "**Split by responsibility:** a hook for the connect gate and retry, one for the MQTT link, one for the heartbeat, one for control messages, one for the offline strip. Each has its own state and its own cleanup.",
            "**Move the decisions into plain functions** that take values and return values, with no React. CastWise already did this for playback (`playbackRules.js`), which is the right instinct: pure functions are easy to test.",
            "**Give each file one job and a limit** (CastWise's own notes set about 400 lines), and treat a file past it as a signal.",
          ],
        },
        {
          type: "say",
          text: "The connection hook has one effect of about 250 lines that does at least eight jobs and shares six mutable variables, so it is hard to review, its cleanup is far from its setup, and nothing tests it. I would split it by responsibility into small hooks and move the decisions into plain functions that I can test.",
        },
      ],
    },

    { type: "h4", text: "Reviewing a big change" },
    {
      type: "steps",
      title: "When an AI hands you a very large diff",
      items: [
        "**Start with the summary,** not the code: `git diff --stat` shows which files changed and by how much. A file that changed and should not have is a finding.",
        "**Read the tests first,** if there are any. They state what the author believes the change does.",
        "**Review by behavior, in layers:** the public interface first (routes, props, exported functions), then the logic, then the details.",
        "**Look at what was deleted,** not only what was added. Removed checks and removed error handling are easy to miss.",
        "**Ask for smaller changes.** A change you cannot review is a change you should not accept. Asking the assistant to do one thing at a time is part of the method.",
      ],
    },

    { type: "h4", text: "Copy-paste that drifts" },
    {
      type: "p",
      text: "When an assistant needs the same thing in a second project, it **copies** it. CastWise has four small apps, and each carries its own copy of the same files: `ignition.d.ts`, the legacy browser shims, the PostCSS plugin and the build workflows. The copies start identical and slowly differ, so a fix made in one is missing from the others. The question to ask in review is: **\"If this has to change, in how many places do I change it?\"** A shared package or a template repository answers it.",
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 5.2 Reviewing tests
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_5_2: CastwiseSection = {
  id: "m5-tests",
  group: "5. Quality and tests",
  level: "deeper",
  heading: "5.2 Reviewing tests: does this test prove anything?",
  short: "5.2 Reviewing tests",
  blocks: [
    {
      type: "p",
      text: "AI assistants write tests quickly, and that is good news and bad news. Good, because tests get written. Bad, because a test that **cannot fail** gives a false feeling of safety, and a green result tells nobody anything. Reviewing a test means asking one question: **if the code were wrong, would this test fail?**",
    },
    {
      type: "p",
      text: "First, a fact about CastWise itself. **The server has no tests.** Its `package.json` has `\"test\": \"echo \\\"Error: no test specified\\\" && exit 1\"`, and no test library in its dependencies. The small `ignition` library does have tests (7 files), so we can use them for the lesson.",
    },

    { type: "h4", text: "A real test from the Ignition library" },
    {
      type: "code",
      label: "ignition/src/__tests__/fetchData.test.js (the first test)",
      text: [
        'test("a successful fetch returns the data and caches it", async () => {',
        "  global.fetch = jest.fn().mockResolvedValue({",
        "    ok: true,",
        "    json: () => Promise.resolve({ foo: \"bar\" }),",
        "  });",
        "",
        '  const result = await fetchData("http://example.com", {',
        '    cacheKey: "key1",',
        "    maxAgeMs: 10000,",
        "    fallbackData: null,",
        "  });",
        "",
        '  expect(result).toEqual({ foo: "bar" });',
        '  expect(localStorage.getItem("key1")).not.toBeNull();',
        "});",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "The test name says that the data is **cached**. Suppose a bug made `fetchData` save the **wrong thing** (an empty object, or the URL) under `key1`. **Would this test still pass?** What would you change in the last line?",
    },
    {
      type: "reveal",
      summary: "Would the test catch a wrong value in the cache?",
      blocks: [
        {
          type: "list",
          items: [
            "**Yes, it would still pass.** The last line only checks that **something** is stored (`not.toBeNull()`), not **what**. A cache that stores garbage satisfies it.",
            "**The fix:** check the content: `expect(JSON.parse(localStorage.getItem(\"key1\")).data).toEqual({ foo: \"bar\" })`.",
            "**The pattern is common in AI tests:** an assertion that checks that something happened (`toBeDefined`, `not.toBeNull`, `toHaveBeenCalled`) and not its result.",
          ],
        },
        {
          type: "p",
          text: "To be fair, the rest of this file is good, and that is worth saying first in a review. The test names describe **behavior**; the **failure paths** are tested (a failed fetch, a response that is not OK, a fetch that never answers and is given up on, an expired saved copy used when the network fails); and the cache-hit test checks that `fetch` was **never called**, which is a real check. One weak assertion in a good file is a small comment, not a rejection.",
        },
        {
          type: "say",
          text: "The test says the data is cached, but it only checks that something is stored, not what, so a cache that stores the wrong value would still pass. I would assert the stored content. The rest of the file is good: it tests the failure paths and checks that fetch is not called on a cache hit.",
        },
      ],
    },

    { type: "h4", text: "A test that cannot fail" },
    {
      type: "p",
      text: "This one was written **for the lesson** (it is not from CastWise), and it is the shape to learn to see:",
    },
    {
      type: "code",
      label: "An example written for this lesson, not from CastWise",
      text: [
        'test("creates a playlist", async () => {',
        '  const res = await request(app).post("/playlists").send({ name: "A" });',
        "  expect(res.status).toBeDefined();",
        "});",
      ].join("\n"),
    },
    {
      type: "reveal",
      summary: "Why can this test never fail?",
      blocks: [
        {
          type: "p",
          text: "A response **always** has a status, so `toBeDefined()` is true even for a 500 error, or a 401 because nobody signed in. The name promises \"creates a playlist\" and the body checks nothing about a playlist. It adds a green tick to the report and no safety.",
        },
      ],
    },

    { type: "h4", text: "The questions to ask of any test" },
    {
      type: "table",
      head: ["Question", "What it catches"],
      rows: [
        ["If I broke the code on purpose, would this test fail?", "Tests that cannot fail (weak or missing assertions)"],
        ["Does it check the **result**, or only that something happened?", "`toBeDefined`, `not.toBeNull`, `toHaveBeenCalled` with no arguments checked"],
        ["Is the failure path tested as well as the happy path?", "Code that is only proven to work when everything works"],
        ["Is there a test for the **wrong user** and the **wrong input**?", "Missing permission and validation tests, the ones AI skips"],
        ["Does it test the **behavior** or the **implementation**?", "Tests that break at every refactor and prove nothing about the outcome"],
        ["How much is **mocked**?", "A test that checks its own mock and never reaches the real code"],
        ["Was it written **after** the code, by the same AI?", "A test that pins down the current behavior, **including its bugs**"],
        ["Does it depend on the clock, the network or the order of other tests?", "Flaky tests that people learn to ignore"],
      ],
    },
    {
      type: "p",
      text: "A strong technique is **mutation thinking**: take a line of the code, change it (flip a `>` to `<`, remove a check, return early) and ask which test would fail. If none does, that line is not protected. Tools such as Stryker do this automatically.",
    },

    { type: "h4", text: "Where I would start testing CastWise" },
    {
      type: "list",
      items: [
        "**The sign-in flow:** register, login, the lock after five failures, refresh, logout.",
        "**The owner checks:** sign in as user B and call user A's screen, playlist and assignment routes. Each must answer 403 or 404.",
        "**The atomic claims:** fire the pairing claim and the connect gate several times at once, and check that only one succeeds.",
        "**The manifest builder** with a skipped item and with a deleted playlist.",
        "**The tools:** Jest or Vitest, `supertest` to call the routes, and `mongodb-memory-server` to run against a throwaway database, so no real data is touched.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 5.3 Dependencies and versions
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_5_3: CastwiseSection = {
  id: "m5-dependencies",
  group: "5. Quality and tests",
  level: "core",
  heading: "5.3 Dependencies and versions: what the AI added, and what it assumed",
  short: "5.3 Dependencies",
  blocks: [
    {
      type: "p",
      text: "Every package you add is **code you did not write, running with your permissions**. An AI assistant adds packages freely, because \"there is a package for that\" is the most common answer in its training. Reviewing a dependency list takes ten minutes and finds problems that no test can.",
    },

    { type: "h4", text: "The risks, and one real study" },
    {
      type: "list",
      items: [
        "**A package that does not exist.** The 2025 USENIX study of 16 models (lesson 1.1) measured how often a model suggests one. If an attacker registers that name, installing the suggestion installs their code (\"slopsquatting\").",
        "**The wrong package with a similar name** (\"typosquatting\"): `lodahs` instead of `lodash`.",
        "**An old way of using a real package.** The assistant learned from older code, so it may write the API of **version 4** when you use **version 5**. For example, Express 5 changed how wildcards in routes are written, how rejected promises reach the error handler, and what `req.body` is when no parser is set. Code from an older tutorial compiles and misbehaves.",
        "**A heavy package for a small job,** which makes every page slower.",
        "**Two packages that do the same job,** doubling the size and the things to update.",
        "**No longer maintained, or with known holes.**",
      ],
    },

    { type: "h4", text: "The dependency list of CastWise" },
    {
      type: "code",
      label: "client/package.json (part of the dependencies)",
      text: [
        '"dependencies": {',
        '  "@emotion/react": "^11.14.0",',
        '  "@emotion/styled": "^11.14.1",',
        '  "@mui/material": "^9.4.0",',
        '  "@mui/x-date-pickers": "^9.15.0",',
        '  "@radix-ui/react-dialog": "^1.1.23",',
        '  "@radix-ui/react-dropdown-menu": "^2.1.24",',
        '  "@radix-ui/react-select": "^2.3.7",',
        '  "@tensorflow/tfjs": "^4.22.0",',
        '  "dayjs": "^1.11.23",',
        '  "nsfwjs": "^4.4.0",',
        '  "tailwindcss": "^4.3.3"',
        "}",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "You review this list. **Which dependencies would you ask a question about, and what is the question?** Look for packages that overlap, and for packages that look large.",
    },
    {
      type: "reveal",
      summary: "What would you ask about in this list?",
      blocks: [
        {
          type: "list",
          items: [
            "**Two UI systems.** The app is built with **Radix and Tailwind**, yet it also carries **Material UI, Emotion and the MUI date pickers, plus `dayjs`**. A search for where they are used finds them in **one file**, the date and time field. That is a very large library family brought in for a single component. The question: \"Can this be a smaller date picker, or is it at least loaded only on the pages that need it?\"",
            "**`@tensorflow/tfjs` and `nsfwjs`.** They are large (the project's notes say about 5 MB) and serve one feature, the content check before an upload. They are loaded lazily as their own chunk, which is the right answer, and a review should confirm that it really is lazy.",
            "**Version ranges with `^`** are normal, **as long as the lockfile is committed and used**. The Dockerfile runs `npm install` and not `npm ci` (chapter 10), so the exact versions are not guaranteed.",
            "**What is missing:** the server's list has **no test library and no linter**, only `nodemon` for development.",
          ],
        },
        {
          type: "say",
          text: "The client has two UI systems: Radix with Tailwind, and Material UI with Emotion and dayjs, and the second one is used in a single file, the date field. I would ask for a lighter picker or at least lazy loading. The heavy NSFW check is already lazy, and I would confirm that. The server also has no test or lint tooling.",
        },
      ],
    },

    { type: "h4", text: "The ten-minute check for a new package" },
    {
      type: "steps",
      title: "Before you accept a dependency",
      items: [
        "**Does it exist, and is it the right one?** `npm view <name>` shows the publisher, the version, the dates and the repository. Check the spelling against the official documentation.",
        "**Is it alive?** The last publish date, the open issues, the number of downloads. A package unchanged for years in a fast-moving area is a risk.",
        "**Is it needed?** Could the platform do it (`fetch`, `URL`, `structuredClone`, `crypto`) or a few lines of your own code?",
        "**How big is it, and does it duplicate something?** Check the weight and what you already have.",
        "**Does it run scripts on install?** `postinstall` scripts run on your machine. Look at the package page and at `npm audit`.",
        "**Does it match your version?** Check that the example code the AI wrote is for the version in your `package.json` (the migration guide of a major version lists the changes).",
        "**Run `npm audit`** and keep the lockfile in git. In CI, use `npm ci`.",
      ],
    },
  ],
};
