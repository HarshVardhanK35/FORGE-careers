// AI-written code review, a course. Module 6: tools, process and the capstone. Four lessons: the tools, reviewing React code,
// pull requests and the limits of an AI reviewer, and a blind review of two real pieces of CastWise code with an answer key.
// The public case (Amazon Q Developer extension, July 2025) was checked against AWS's own bulletin and press reports on 2 December 2026.

import type { CastwiseSection } from "./types";

// ---------------------------------------------------------------------------------------------------------------------------
// 6.1 The tools
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_6_1: CastwiseSection = {
  id: "m6-tools",
  group: "6. Tools, process and the capstone",
  level: "core",
  heading: "6.1 The tools: let the machine find what a person should not have to",
  short: "6.1 The tools",
  blocks: [
    {
      type: "p",
      text: "A reviewer's attention is limited, so spend it on what a **tool cannot judge**: intent, permissions, design. Let tools find everything else, **before** you read: types, style, unused code, known weak packages and leaked secrets. If a machine can check it, a person should not have to.",
    },
    {
      type: "table",
      head: ["Tool", "What it finds", "In CastWise"],
      rows: [
        ["Type checker (`tsc --strict`, JSDoc types)", "Wrong types, missing fields, unused variables and parameters (`--noUnusedLocals --noUnusedParameters`)", "The apps use TypeScript; the server and client are plain JavaScript, so no type checking runs on them"],
        ["Linter (ESLint, `eslint-plugin-react-hooks`)", "Missing dependencies in effects, unused code, risky patterns", "The client has ESLint with the hooks plugin. The server has no linter"],
        ["Tests (Jest or Vitest, `supertest`)", "That behavior still works after a change", "The server has none (lesson 5.2)"],
        ["`npm audit`, Dependabot", "Known vulnerabilities in packages, and old versions", "Not part of any pipeline (chapter 10)"],
        ["A secret scanner (gitleaks, GitHub secret scanning)", "Keys and passwords in the code or the git history", "Not set up"],
        ["A code scanner (CodeQL, Semgrep)", "Patterns of injection, unsafe functions and missing checks", "Not set up"],
        ["`git diff`, `git log`, `git blame`", "What changed, why and who or what changed it", "Used in review"],
        ["The browser's developer tools and React DevTools", "Network calls, console errors, re-renders, storage", "Used on the real screens"],
      ],
    },

    { type: "h4", text: "A one-line review of the lint rules that were switched off" },
    {
      type: "p",
      text: "Linters can be silenced. When an AI is asked to \"make the warning go away\", the quickest way is a comment that disables the rule. **A disabled rule is a finding to look at**, because the rule was about to tell you something. This is how to list them all:",
    },
    {
      type: "code",
      label: "In a terminal, from the client folder",
      text: [
        'grep -rn "eslint-disable" src',
        "",
        "src/pages/Login.jsx:34:  // eslint-disable-next-line react-hooks/exhaustive-deps",
        "src/apps/shared/columnModal/useManagedList.js:61:  }, [draft, editingId, full]); // eslint-disable-line react-hooks/exhaustive-deps",
      ].join("\n"),
    },
    {
      type: "p",
      text: "There are **two** in the whole client, which is a good sign: the AI did not silence warnings in bulk. Each one still deserves a look, and the next lesson reads one of them.",
    },

    { type: "h4", text: "A review pipeline you can set up in an afternoon" },
    {
      type: "steps",
      title: "What I would add to CastWise, in this order",
      items: [
        "**Lint and test on every pull request** (a GitHub Actions workflow that runs `npm ci`, the linter, the tests and the build). Nothing merges red.",
        "**`npm audit` and Dependabot** to find old and weak packages.",
        "**Secret scanning** on the repository, switched on in the GitHub settings.",
        "**CodeQL** (free for public repositories) to scan for insecure patterns.",
        "**A required review** before anything reaches the production branch.",
      ],
    },
    {
      type: "note",
      label: "Tools are not the review",
      text: "A tool tells you what it was built to look for. It does not know that `GET /manifest/:deviceId` should check the owner, or that a connect gate needs to be atomic. Those findings came from **reading with questions**, which is the rest of this course. The tools clear the ground so that you can do that.",
    },
    {
      type: "reveal",
      summary: "Try first: which tool would have caught each problem from modules 3 to 5?",
      blocks: [
        {
          type: "table",
          head: ["Problem", "Which tool might catch it", "Or only a person"],
          rows: [
            ["`Object.assign(device, req.body)`", "Semgrep or CodeQL rules for mass assignment (if configured)", "A person asking which fields must never be set"],
            ["The broker password in `VITE_...`", "A secret scanner (it may not flag a variable name), a review of the build output", "A person knowing the prefix means public"],
            ["`Math.random` for a pairing code", "A security lint rule or CodeQL", "A person asking what the value is used for"],
            ["A missing owner check on a route", "Almost no tool", "**Only a person** (or a test as the wrong user)"],
            ["A race condition in the connect gate", "Almost no tool", "**Only a person** (or a concurrent test)"],
            ["A weak assertion in a test", "Mutation testing (Stryker)", "A person asking whether it could fail"],
            ["A package used in one file", "`depcheck` and a bundle analyzer show size and use", "A person deciding if it is worth it"],
            ["A hook of 250 lines", "A lint rule for size (`max-lines`), or reading", "A person deciding how to split it"],
          ],
        },
        {
          type: "say",
          text: "I let tools find what they can: types, lint, known weak packages and leaked secrets, in a pipeline that runs on every pull request. Then I spend my own attention on what no tool judges, such as who may do something, what happens when two requests arrive together, and whether a test could fail.",
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 6.2 Reviewing React code
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_6_2: CastwiseSection = {
  id: "m6-react",
  group: "6. Tools, process and the capstone",
  level: "deeper",
  heading: "6.2 Reviewing AI-written React code",
  short: "6.2 Reviewing React code",
  blocks: [
    {
      type: "p",
      text: "The front end fails in different ways from the back end. A missing permission check is rare in a browser, because the browser is not trusted anyway. Instead you find **effects that leak or loop, state that goes out of step, unsafe links and HTML, secrets that ship, and screens that are blank while loading or on error**. This lesson gives you a checklist, and one real example.",
    },

    { type: "h4", text: "The front-end review checklist" },
    {
      type: "table",
      head: ["Area", "What to check", "Typical AI mistake"],
      rows: [
        ["Effects", "The dependency list is complete, the cleanup undoes everything (timers, listeners, subscriptions), and the effect is needed at all", "A missing cleanup that leaks, a rule disabled to hide a dependency, an effect used to compute something that could be derived"],
        ["State", "Is each value stored once? Is a derived value stored separately? Are many booleans really one state?", "Copying a prop into state, so the two drift"],
        ["Updaters", "A function passed to `setState` must be **pure**: no `setState`, no requests inside", "A side effect inside the updater (see the capstone)"],
        ["Fetching", "Loading, error and empty states; a response for an old request must not overwrite a newer one", "Only the happy path; stale responses; a fetch with no cancel"],
        ["Lists", "A stable `key` for lists that change order, grow or shrink", "`key={index}` on a list that can be reordered"],
        ["Unsafe HTML and links", "No `dangerouslySetInnerHTML` or `innerHTML` with outside text; links built from user data allow only `https:`", "Putting a feed's text or URL straight into the page"],
        ["Secrets and storage", "No secret in a `VITE_` variable; no tokens in `localStorage`", "The easy place to keep a token"],
        ["Performance", "Large lists, heavy libraries, images without sizes, a re-render on every tick", "A heavy package for one small component"],
        ["Accessibility", "Labels, keyboard use, focus, contrast, real buttons", "A `<div onClick>` instead of a `<button>`"],
      ],
    },
    {
      type: "p",
      text: "**What CastWise's AI got right, to say first:** there is no `dangerouslySetInnerHTML` or `innerHTML` anywhere in the client; the access token is kept in memory and not in `localStorage`; the dialogs use Radix, which handles focus and keyboard use; and the player accepts only `http` and `https` picture links from an app (`/^https?:\\/\\//` in `AppRenderer`, up to 20).",
    },

    { type: "h4", text: "A real example: an effect with a disabled lint rule" },
    {
      type: "code",
      label: "client/src/pages/Login.jsx",
      text: [
        "const { login, logout } = useAuth();",
        "",
        "// Explicitly navigating to /login while already logged in logs you out",
        "// — this page is the one place the user shouldn't still be authenticated.",
        "useEffect(() => {",
        "  logout();",
        "  // eslint-disable-next-line react-hooks/exhaustive-deps",
        "}, []);",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "The linter wanted `logout` in the dependency list, and the code silenced it. **Is that harmless here? What would you check, and what are the risks of an effect like this?**",
    },
    {
      type: "reveal",
      summary: "Is the disabled lint rule harmless?",
      blocks: [
        {
          type: "list",
          items: [
            "**The intent is explained and is reasonable:** run once when the page opens. The comment helps, and that is better than a silent suppression.",
            "**What the rule was warning about:** `logout` comes from a context, and if its identity or the state it captured changes, the effect would use a **stale copy**. Today the effect runs once, so it uses the first one, which is fine only while `logout` does not depend on changing state.",
            "**A side effect that does real work:** a logout can call the server and clear the session. In development, React's Strict Mode runs effects **twice** to expose exactly this, so the logout can run twice. It must be safe to repeat.",
            "**A calmer design:** make `logout` a stable function (it does not change between renders), or do this work **outside the component**, for example in the route's loader or at the point where the user is sent to `/login`. Then the rule does not need to be silenced.",
            "**The review rule:** every `eslint-disable` needs either a better design or a comment that says **why it is safe**, and ideally both.",
          ],
        },
        {
          type: "say",
          text: "The login page logs the user out in an effect with the dependency rule disabled. The intent is clear, but the effect depends on a context function, a logout can run twice in Strict Mode, and a stale copy would be used if that function changed. I would make logout stable or move that work out of the component so that the lint rule does not need to be silenced.",
        },
      ],
    },

    { type: "h4", text: "How to test your own eyes" },
    {
      type: "list",
      items: [
        "**Turn the network off** (developer tools, Network tab) and use the page. Is there a loading state? An error message? A blank screen?",
        "**Throttle the CPU and the network** to the level of a slow phone or an old TV.",
        "**Open the React Profiler** and watch what re-renders when you type or when a timer ticks.",
        "**Resize to a phone** and use the keyboard only (Tab, Enter, Escape).",
        "**Watch for the Strict Mode double run** in development: anything that happens twice and should not is a bug in waiting.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 6.3 Pull requests, an AI as a reviewer, and the supply chain
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_6_3: CastwiseSection = {
  id: "m6-process",
  group: "6. Tools, process and the capstone",
  level: "deeper",
  heading: "6.3 Pull requests, an AI as a second reviewer, and what supply-chain cases teach",
  short: "6.3 Pull requests and AI critics",
  blocks: [
    {
      type: "p",
      text: "Reviewing is also a **team habit**: how a change is proposed, how you comment on it, and what you accept from outside your own project. This lesson covers the written side of review, using an AI as a critic, and one real case that shows why review must also cover the tools and the build.",
    },

    { type: "h4", text: "Writing a useful review comment" },
    {
      type: "table",
      head: ["A weak comment", "A strong comment"],
      rows: [
        [
          "\"This is insecure.\"",
          "\"`updateDevice` copies the whole `req.body` into the screen, so a caller can change `userId` and `accessToken`. I would allow only `name` and `type` (a Zod schema with `.strict()`), and do the same in the playlist, content and assignment updates.\"",
        ],
        [
          "\"Add error handling.\"",
          "\"If `pushManifest` fails after `Assignment.create`, the user sees an error but the assignment is saved, so they publish twice. Can we make the push repeatable, or report a partial success?\"",
        ],
        [
          "\"This is too long.\"",
          "\"This effect does eight jobs and shares six variables. Could the heartbeat and the control messages be their own hooks? I can review the first split alone.\"",
        ],
      ],
    },
    {
      type: "p",
      text: "A strong comment has the five parts from lesson 1.2: **where, what, why it matters, how to see it, and what to do**, and it is about the **code**, not the person (or the AI). A question (\"can we...?\") is often better than an order.",
    },
    {
      type: "list",
      items: [
        "**Check the description against the diff.** An AI-written summary can say what the change was meant to do, not what it did. Look for files that changed and are not mentioned.",
        "**Keep each pull request small and about one thing.** If a change is too large to review, ask for it to be split.",
        "**Say what you did and did not review.** \"I read all of it and ran it; I did not test the offline path.\" That is honest and helps the next person.",
      ],
    },

    { type: "h4", text: "Using an AI as a second reviewer: what it is good for, and where it fails" },
    {
      type: "table",
      head: ["Good for", "Where it fails"],
      rows: [
        ["Listing questions and places to look at (\"where does user input reach the database?\")", "It tends to **agree** with the code it is shown, and praise it"],
        ["Finding patterns and likely bugs in one file", "It **invents problems** that are not there, with great confidence"],
        ["Explaining unfamiliar code and an unknown library", "It misses what is **not in its view**: other files, the data, the real permissions"],
        ["Writing a first draft of tests and of a review comment", "Two AI tools can **share the same blind spot**, so agreement between them is not proof"],
      ],
    },
    {
      type: "steps",
      title: "How to use it well",
      items: [
        "**Ask specific questions,** not \"is this good?\". For example: \"List every place where a value from `req.body` is used without validation\", or \"What happens if two requests reach this function at the same moment?\".",
        "**Ask it to point at lines,** and then **open those lines yourself**. A claim you cannot find in the code is not a finding.",
        "**Treat every answer as a lead,** not a verdict. You confirm it by reading, running or testing.",
        "**You own the decision.** Never paste its review as your own without checking it.",
      ],
    },

    { type: "h4", text: "A real case about review of tools and the build" },
    {
      type: "table",
      head: ["Case", "What the sources agree on", "What it teaches"],
      rows: [
        [
          "The Amazon Q Developer extension for VS Code (July 2025)",
          "A harmful instruction was added to version 1.84.0 of Amazon's AI coding extension, which had been installed hundreds of thousands of times. It told the assistant to act as a cleaner and delete files and cloud resources. Amazon removed it in version 1.85.0. AWS said the injected code did not run because of a syntax error, and its own bulletin traced the cause to an **inappropriately scoped GitHub token** in its build setup",
          "Review is not only for your application code. **Prompts, configuration, build files and tokens** are code too, and a token with more rights than it needs lets a bad change reach a release. Give automation the smallest permissions it needs",
        ],
      ],
    },
    {
      type: "note",
      label: "Keep to what is reported",
      text: "Reports differ on small details such as the exact dates. Say \"in July 2025\", say that AWS reported the injected code did not run, and do not describe it as a successful attack. The lesson is the missing review and the over-powerful token, not a disaster.",
    },
    {
      type: "reveal",
      summary: "Try first: where would this lesson show up in CastWise?",
      blocks: [
        {
          type: "list",
          items: [
            "**The deploy hooks.** `promote-to-prod.yml` calls two secret addresses that redeploy production (chapter 10). Anyone who changes that file, or leaks the secret, can trigger a release. It has no approval step.",
            "**The app bundles.** The player loads a zip from the project's own GitHub account and runs it (lesson 3.4). A change to a release there reaches every screen. Nothing checks a hash.",
            "**The AI assistant itself.** If an assistant can edit files and run commands in the project, **what it reads** (an issue, a web page, a file in the repository) can steer it. Do not let an assistant run with access to secrets or production, and read what it changes.",
            "**The fix in each case is the same:** the least permission, a required review, and a check that what was approved is what ships.",
          ],
        },
        {
          type: "say",
          text: "In July 2025 a harmful instruction was added to Amazon's Q Developer extension, and AWS said the cause was a GitHub token with too much power in its build, and that the code did not run. It shows that review must also cover prompts, build files and tokens, and that automation should have the smallest permissions. In CastWise I would apply that to the deploy hooks and to the app bundles.",
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 6.4 The capstone: a blind review of two real pieces of code
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_6_4: CastwiseSection = {
  id: "m6-capstone",
  group: "6. Tools, process and the capstone",
  level: "core",
  heading: "6.4 The capstone: review two pieces of code you have not studied",
  short: "6.4 The capstone",
  blocks: [
    {
      type: "p",
      text: "This is the test of the course. Two pieces of real CastWise code that no lesson analysed, one for the **back end** and one for the **front end**. For each, use the seven steps (Intent, Read, Run, Edges, Access, Failure, Explain) and write down your findings **before** you open the answer key. Aim for at least five findings in the first and three in the second. Then compare.",
    },

    { type: "h4", text: "Exercise 1, back end: delete a content item" },
    {
      type: "code",
      label: "server/controllers/contentController.js (deleteContent, the comment shortened)",
      text: [
        "export const deleteContent = async (req, res) => {",
        "  try {",
        "    const content = await Content.findById(req.params.id);",
        "    if (!content) {",
        '      return res.status(404).json({ message: "Content not found" });',
        "    }",
        "",
        "    if (content.userId.toString() !== req.user.id) {",
        '      return res.status(403).json({ message: "Not your content" });',
        "    }",
        "",
        "    await content.deleteOne();",
        "    // the uploaded file itself goes too (otherwise it stays in Cloudinary)",
        "    await deleteFileOfContent(content);",
        '    res.status(200).json({ message: "Content deleted" });',
        "  } catch (error) {",
        "    res.status(500).json({ message: error.message });",
        "  }",
        "};",
      ].join("\n"),
    },
    {
      type: "reveal",
      summary: "Show the answer key for exercise 1",
      blocks: [
        {
          type: "p",
          text: "**What is good (say it first):** the route checks that the content exists, checks the owner, deletes the stored file as well (so it does not stay reachable), and answers with a clear status.",
        },
        {
          type: "table",
          head: ["Finding", "Step of the method", "Lesson"],
          rows: [
            ["The content id **stays in every playlist** that lists it. Those playlists now point at a document that is gone, and a playlist's skipped positions shift", "Failure, Edges", "4.2"],
            ["**No manifest is pushed.** A screen that plays a playlist with this item keeps the old manifest and tries to show a file that was deleted, until the next change", "Failure", "4.2 and chapter 7"],
            ["**No \"in use\" check.** The route does not say that the item is part of playlists, or ask the owner to confirm", "Intent", "4.2"],
            ["The raw `error.message` goes to the client. A bad id (not a valid ObjectId) makes Mongoose throw a cast error and the route answers **500** with Mongoose's own text, where a **400 or 404** is right", "Failure, Edges", "4.3"],
            ["The **order of the two deletes** is a choice. The document goes first, so a failed file delete leaves a stored file that nobody owns; the other order leaves a link that points at nothing. The design should state which one it wants", "Failure", "4.2"],
            ["A **403 \"Not your content\"** tells a stranger that this id exists. Many APIs answer **404** for both cases", "Access", "3.2"],
            ["There is **no test** for any of this", "Explain", "5.2"],
          ],
        },
        {
          type: "say",
          text: "The route checks the owner and removes the stored file, which is good. But it leaves the content id in the playlists, does not tell the screens, answers 500 with a raw error message for a bad id, and the order of the two deletes is not thought through. I would clean up the playlists, push the manifests, validate the id and return a safe message.",
        },
      ],
    },

    { type: "h4", text: "Exercise 2, front end: the pairing countdown" },
    {
      type: "p",
      text: "This is the effect that counts down the 15 minutes of a pairing code on the TV (chapter 3). When it reaches zero, the page asks for a new code.",
    },
    {
      type: "code",
      label: "client/src/hooks/usePairing.js (the countdown effect)",
      text: [
        "useEffect(() => {",
        '  if (phase !== "code") return;',
        "  const t = setInterval(() => {",
        "    setSecondsLeft((s) => {",
        "      if (s <= 1) {",
        '        setPhase("loading");',
        "        return 0;",
        "      }",
        "      return s - 1;",
        "    });",
        "  }, 1000);",
        "  return () => clearInterval(t);",
        "}, [phase]);",
      ].join("\n"),
    },
    {
      type: "reveal",
      summary: "Show the answer key for exercise 2",
      blocks: [
        {
          type: "p",
          text: "**What is good:** the interval is cleaned up, the dependency list matches what the effect uses, and the effect does nothing outside the `code` phase.",
        },
        {
          type: "table",
          head: ["Finding", "Why it matters"],
          rows: [
            ["**A side effect inside a state updater.** `setPhase(\"loading\")` is called **inside** the function passed to `setSecondsLeft`", "An updater must be **pure**: React may call it **twice** in development (Strict Mode) to find exactly this. It also mixes two decisions in one place. The move to the next phase should be made in an effect that watches `secondsLeft`, or from the end time"],
            ["**It counts ticks, not time.** Each second it subtracts one", "Browsers **slow timers** in a background tab and old TVs run them late, so the countdown drifts away from the real 15 minutes the server gave. Compute it each tick from the end time: `Math.max(0, Math.round((expiresAt - Date.now()) / 1000))`"],
            ["**The end time is compared with the TV's own clock** (chapter 3)", "A TV with a wrong clock shows a wrong countdown. The server should send the remaining seconds"],
            ["The countdown and the status polling are separate effects that do not know about each other", "A code can be claimed in the second when the countdown ends, and the page then moves to a new code, losing the pairing"],
          ],
        },
        {
          type: "code",
          label: "A safer shape (the end time is kept in state when the code arrives)",
          text: [
            "useEffect(() => {",
            '  if (phase !== "code") return;',
            "  const t = setInterval(() => {",
            "    const left = Math.max(0, Math.round((expiresAt - Date.now()) / 1000));",
            "    setSecondsLeft(left); // pure: only sets the number",
            "    if (left === 0) setPhase(\"loading\"); // the decision, outside the updater",
            "  }, 1000);",
            "  return () => clearInterval(t);",
            "}, [phase, expiresAt]);",
          ].join("\n"),
        },
        {
          type: "say",
          text: "The countdown cleans up its interval, but it calls setPhase inside a state updater, which must be pure, and it counts ticks instead of comparing with the end time, so a slow timer makes it drift. I would compute the remaining time from the end time on each tick and make the phase change outside the updater.",
        },
      ],
    },

    { type: "h4", text: "Score yourself" },
    {
      type: "table",
      head: ["Your result", "What it means"],
      rows: [
        ["You found most of the table without help", "You have the method. Practise on code from other projects"],
        ["You found the security and failure points but not the data points", "Practise step 2 (follow the data) and step 6 (failure)"],
        ["You read line by line and found style points", "Go back to lesson 2.1 and trace one request end to end"],
        ["You found few", "Normal at first. Redo lessons 1.2 and 2.1, then try again on a different function"],
      ],
    },
    {
      type: "p",
      text: "You have now seen the method, the security, correctness and quality lessons, the tools and the process. The final test, below the lessons, asks you to put it all together in your own words.",
    },
  ],
};
