// The typed questions of the course "AI-written code review" (data/castwise/aiReview.ts), two or three at the end of each module. Their key
// points come from the lessons, so nothing is asked that the lessons do not teach. He answers in his own words in the text box; one AI
// call marks it against the key points (the same rule as every practice item, 85 percent passes).

import type { PracticeItem } from "./types";

const MODULE_1 = "Module 1: The mindset and the method";
const MODULE_2 = "Module 2: Reading AI code";
const MODULE_3 = "Module 3: Security review";
const MODULE_4 = "Module 4: Correctness and robustness";
const MODULE_5 = "Module 5: Quality and tests";
const MODULE_6 = "Module 6: Tools, process and the capstone";
const FINAL_TEST = "Final test: the whole course";

export const CASTWISE_AI_REVIEW_QUESTIONS: PracticeItem[] = [
  {
    id: "cw-ai-why-review",
    partId: "castwise-ai-review",
    group: MODULE_1,
    title: "Why does AI-written code need a careful review?",
    level: "basic",
    requirements: [
      "A colleague says: \"The AI wrote it and the tests pass, so we can ship it.\"",
      "Explain why that is not enough.",
      "Use evidence, not only opinion.",
    ],
    mustHave: [
      "Say that AI code looks right and confident even when it is wrong.",
      "Say that it predicts likely code and does not know your system, permissions or data.",
      "Give evidence: a study of insecure suggestions, or invented packages, with its limits.",
      "Say that the person who ships the code is responsible, and that passing tests do not prove permissions, failures or security.",
    ],
    niceToHave: ["Say what the AI does well first.", "Give a CastWise example, such as `protect` not checking the database."],
    plan: [
      "Start fair: the AI writes a lot of good code, so this is not a ban.",
      "Why it looks right when it is wrong: it predicts likely code and sounds the same either way.",
      "Evidence: the 2021 study of Copilot (about 40 percent of 1,689 programs vulnerable, one tool, one year) and the study of invented packages.",
      "What tests do not prove, and who is responsible for what ships.",
    ],
    keyPoints: [
      "AI code looks tidy and confident whether it is right or wrong, because the model predicts likely code and does not run it or know the system.",
      "Studies show real problems, such as a large share of insecure suggestions in a 2021 test of Copilot and packages that do not exist, and each study has limits.",
      "Passing tests do not prove permissions, failure cases, security or dependencies, and the same AI may have written both the code and the tests.",
      "The person who ships the code is responsible for it, so I verify it before it goes out.",
    ],
    model: {
      explanation: [
        "Open with the fair point: AI writes useful code and I use it every day.",
        "The problem is not quality on average; it is that wrong code looks exactly like right code.",
        "Give one study with its date and its limit, and one real example from CastWise.",
        "Close with responsibility: the name on the release is mine, not the AI's.",
      ],
      commonMistakes: [
        "Saying \"AI code is 40 percent insecure\" as if it were a current fact about all tools.",
        "Saying that AI code is simply bad. The honest point is that it is unverified, not worthless.",
        "Forgetting that tests written by the same AI can share its mistakes.",
      ],
      followUps: [
        {
          question: "How sure are you about that 40 percent figure?",
          answer: "It comes from a 2021 study at New York University of an early Copilot, on 89 scenarios chosen for known weaknesses, which gave 1,689 programs. It shows that insecure suggestions are common, not what today's tools do on your code.",
        },
        {
          question: "What does the AI do well?",
          answer: "Structure, consistent style, and many good defaults. In CastWise it kept the access token in memory, used an httpOnly cookie, hashed passwords and added rate limits. I say that first in a review.",
        },
        {
          question: "What could go wrong with a package it suggests?",
          answer: "The package may not exist. Researchers measured this across 16 models and 576,000 samples, and an attacker can register the invented name. So I check that a package is real, is the right one and is maintained.",
        },
      ],
      selfCheck: [
        "Did I give evidence with a date and a limit?",
        "Did I say what the AI does well?",
        "Did I say who is responsible?",
        "Did I explain why passing tests are not enough?",
      ],
      spoken:
        "I use AI to write a lot of code, but I treat it as a draft that nobody has verified. It looks tidy and confident whether it is right or wrong, because the model predicts likely code and does not know my permissions, my data or my environments. A 2021 study of an early Copilot found about forty percent of its programs vulnerable, and another study measured packages that do not exist, so the risk is real, even though each study has limits. Passing tests do not prove permissions or failures, and the same AI may have written them. I am the one who ships it, so I verify it first.",
    },
  },
  {
    id: "cw-ai-method",
    partId: "castwise-ai-review",
    group: MODULE_1,
    title: "Walk me through how you review AI-written code",
    level: "basic",
    requirements: [
      "You are given a pull request that an AI wrote.",
      "Describe your method, step by step, in about a minute.",
      "Keep it short enough to remember.",
    ],
    mustHave: [
      "Start with the intent: what the change was meant to do.",
      "Read it top to bottom, then run it with the type check and the tests.",
      "Try the edges, then check access and what comes from outside, and then failures.",
      "End by explaining it back and checking tests and new packages; do not ship what you cannot explain.",
    ],
    niceToHave: ["Say the seven words: Intent, Read, Run, Edges, Access, Failure, Explain.", "Mention how you write a finding."],
    plan: [
      "Intent: what was it meant to do and not to touch?",
      "Read and run: top to bottom, then type check, tests and a manual try.",
      "Edges, access and failure: odd inputs, who may do it and what is trusted, and what if it stops half way.",
      "Explain: say it back, look at the tests and the new packages.",
    ],
    keyPoints: [
      "I begin with the intent: what the change was meant to do and not to touch.",
      "I read the change and follow the data, then run it with the type check and the tests, and try the normal case by hand.",
      "I try the edges, check who is allowed and what comes from outside, and look at what happens when something fails half way.",
      "I explain it back in my own words and check the tests and any new package, and I do not ship what I cannot explain.",
    ],
    model: {
      explanation: [
        "Name the seven steps in order: intent, read, run, edges, access, failure, explain.",
        "Add one sentence of detail to each, not more.",
        "Finish with the rule: if I cannot explain it, I do not ship it.",
      ],
      commonMistakes: [
        "Saying \"I read it and run the tests\", which has no method and misses permissions and failures.",
        "Skipping the intent and then reviewing code against nothing.",
        "A long list that the interviewer cannot follow. Keep it to seven short steps.",
      ],
      followUps: [
        {
          question: "Which step finds the most serious problems?",
          answer: "Access and failure. Missing permission checks and half-done operations cause no failing test, so only reading with those questions finds them.",
        },
        {
          question: "How do you write a finding down?",
          answer: "In five parts: where it is, what it is, why it matters, how to see it, and what to do, with the trade-off if there is one.",
        },
        {
          question: "Do you use an AI to help with the review?",
          answer: "Yes, as a second pair of eyes to list questions and spot patterns. I check each of its claims against the code, because it can be wrong in the same confident way.",
        },
      ],
      selfCheck: [
        "Did I name all seven steps in order?",
        "Did I include access and failure?",
        "Did I end with explaining it back?",
        "Could I say it in about a minute?",
      ],
      spoken:
        "I review in seven steps. First the intent: what was this change meant to do and not to touch. Then I read it top to bottom and follow the data, and I run it with the type check and the tests. I try the edges: empty, huge, repeated, two at once. I check access, meaning who may do this and what comes from outside that is trusted, and then failures, meaning what happens if it stops half way. Last I explain it back and check the tests and any new package. If I cannot explain it, I do not ship it.",
    },
  },
  {
    id: "cw-ai-real-example",
    partId: "castwise-ai-review",
    group: MODULE_1,
    title: "Give a real example where AI code looked correct but was not",
    level: "intermediate",
    requirements: [
      "Tell me about a real problem you found in AI-written code.",
      "Say how you found it and how you would fix it.",
      "Be honest about who wrote the code.",
    ],
    mustHave: [
      "Describe the code and why it looked correct: the sign-in check verifies the token's signature and expiry.",
      "Say what it missed: it never checks the database, so a deleted user or a changed role keeps working until the token expires.",
      "Say how it was found: by reading with the access and failure questions, not by running the app.",
      "Give the fix and its trade-off, and say plainly that the AI wrote the code and you reviewed it.",
    ],
    niceToHave: ["Mention that the header is not checked for the word Bearer.", "Offer the shorter-token option."],
    plan: [
      "The example: `protect`, the middleware before every signed-in route.",
      "Why it looked right, and what it does not check.",
      "How you found it: steps 5 and 6 of the method.",
      "The fix: load the user or shorten the token, and the cost of each. Then the honesty line.",
    ],
    keyPoints: [
      "The sign-in middleware verified the token's signature and expiry, so it looked correct and worked in every test.",
      "It never checked the database, so a deleted user or a changed role kept working until the 30-minute token expired.",
      "I found it by reading with the access and failure questions: who may do this, and what if the user is gone.",
      "The fix is to load the user or use a shorter token, which costs a database read; and the AI wrote the code while I reviewed it.",
    ],
    model: {
      explanation: [
        "Use one example only and tell it as a short story: what it was, why it looked fine, what was missing.",
        "Say the method that found it, so the story shows a skill and not luck.",
        "State the fix with its cost, and the honest line about who wrote the code.",
      ],
      commonMistakes: [
        "Claiming you wrote the code yourself. The AI wrote it; you reviewed and directed it.",
        "Choosing an example that is only a style opinion. Pick one with a real consequence.",
        "Giving the problem but no fix or trade-off.",
      ],
      followUps: [
        {
          question: "Why did no test catch it?",
          answer: "Because nothing fails. The middleware works for every valid user. The problem appears only when a user is deleted or changed while holding a valid token, which no normal test does.",
        },
        {
          question: "How would you fix it, and what does it cost?",
          answer: "Load the user in the middleware and use the role from the database, which costs a read per request. Or make the access token shorter, or cache the check for a short time. I would choose by how much traffic there is.",
        },
        {
          question: "Did you find other problems like this?",
          answer: "Yes: update routes that copy the whole request body into a record, and a route that returns a screen's manifest without checking the owner. They were found the same way, by reading for who controls each value.",
        },
      ],
      selfCheck: [
        "Did I say why it looked correct?",
        "Did I say what was missing and the consequence?",
        "Did I say how I found it?",
        "Did I say the AI wrote it and I reviewed it?",
      ],
      spoken:
        "In CastWise, the sign-in middleware verified the token's signature and expiry, so it looked correct and every test passed. When I read it with the questions who is allowed and what if the user is gone, I saw that it never checks the database, so a deleted user, or one whose role changed, keeps working until the thirty-minute token expires. The AI wrote the code from my instructions, and I found this in review. The fix is to load the user on each request, or to shorten the token, and the price is one database read.",
    },
  },
  {
    id: "cw-ai-read-unknown",
    partId: "castwise-ai-review",
    group: MODULE_2,
    title: "How do you read code you did not write?",
    level: "basic",
    requirements: [
      "You get a service you have never seen, written by an AI.",
      "Explain how you would understand it quickly.",
      "Say what you look for.",
    ],
    mustHave: [
      "Start from the entry points, such as the routes.",
      "Trace one request end to end, through the middleware, the controller, the model and the database.",
      "Mark every input and who controls it, and every output.",
      "Mark the trust boundaries and list what must always be true, then find where each is enforced.",
    ],
    niceToHave: ["Read the data model first.", "Search for dangerous words like `req.body` and `Object.assign`."],
    plan: [
      "Entry points first.",
      "Trace one request and write down every function it passes.",
      "Inputs and outputs, with who controls each.",
      "Boundaries and invariants: where is each rule enforced?",
    ],
    keyPoints: [
      "I start from the entry points, such as the routes, and trace one request from start to finish through each function it passes.",
      "For every value I note who controls it (the client, the token, the database or the configuration), and I note every output.",
      "I mark the trust boundaries, where data comes from something I do not control, and check that everything crossing them is validated.",
      "I list the rules that must always hold, like only the owner may change a screen, and look for the line of code that enforces each one.",
    ],
    model: {
      explanation: [
        "Do not read top to bottom like a story; trace one request.",
        "Mention the tools: project-wide search, find references, git log.",
        "End with the invariants, because a rule with no enforcing line is a rule that is not enforced.",
      ],
      commonMistakes: [
        "Saying \"I read the files in order\". That is slow and misses the flow.",
        "Looking only at the happy path and not at the catch blocks.",
        "Not asking who controls each value.",
      ],
      followUps: [
        {
          question: "Which words do you search for first?",
          answer: "`req.body`, `req.query`, `Object.assign`, `innerHTML`, `eval`, `process.env`, `Math.random` and `localStorage`. Each is a place where outside data or a secret is handled.",
        },
        {
          question: "What is an invariant?",
          answer: "A rule that must always be true, such as \"a user only sees their own playlists\". I list them and find the line that enforces each one.",
        },
        {
          question: "How long should it take?",
          answer: "A first pass of one request takes minutes. The aim is a map of inputs, outputs and boundaries, not understanding every line.",
        },
      ],
      selfCheck: [
        "Did I start from entry points?",
        "Did I say who controls each value?",
        "Did I name trust boundaries?",
        "Did I mention invariants?",
      ],
      spoken:
        "I do not read it like a story. I find the entry points, such as the routes, and trace one request from start to finish, writing down each function it passes. For every value I ask who controls it: the client, the token, the database or the configuration. I mark every output as well. Then I mark the trust boundaries, where data comes from something I do not control, and I list the rules that must always hold, like only the owner may change a screen. For each rule I look for the line that enforces it.",
    },
  },
  {
    id: "cw-ai-trust-boundary",
    partId: "castwise-ai-review",
    group: MODULE_2,
    title: "What is a trust boundary, and where are they in your project?",
    level: "intermediate",
    requirements: [
      "Define a trust boundary.",
      "Name the ones in CastWise.",
      "Give an example where the code trusted too much.",
    ],
    mustHave: [
      "Define it: a line where data passes from something you do not control to your code.",
      "Name the boundaries: the browser to the server, the TV to the broker, the app frame to the player.",
      "Say that everything that crosses must be validated and authorised before use.",
      "Give the example: `createAssignment` checks the screen and the playlist but saves the rest of the body unchecked.",
    ],
    niceToHave: ["Mention that messages on the broker are not checked either.", "Mention that the player does check the sender of a message from the frame."],
    plan: [
      "Define it in one sentence.",
      "Name the three boundaries of the project and what crosses each.",
      "State the rule: check everything that crosses.",
      "The example from `createAssignment` and the fix: pick the allowed fields.",
    ],
    keyPoints: [
      "A trust boundary is a line where data passes from something I do not control into my code.",
      "In CastWise they are the owner's browser to the server (body, headers, token), the TV to the broker (messages) and the app frame to the player (postMessage).",
      "Everything that crosses a boundary must be validated and authorised before it is used.",
      "For example, `createAssignment` checks the screen and the playlist but saves the rest of the request body as it comes, so I would pick only the allowed fields.",
    ],
    model: {
      explanation: [
        "Define it plainly, then name the three boundaries of the project.",
        "Say what crosses each boundary, so the answer is concrete.",
        "Use the `createAssignment` example because it shows the typical gap: the obvious checks are there, the quiet ones are not.",
      ],
      commonMistakes: [
        "Defining it vaguely as \"security\". Give the line between controlled and uncontrolled.",
        "Naming only the browser and the server and forgetting the broker and the iframe.",
        "Saying the body is validated because the two ids are checked.",
      ],
      followUps: [
        {
          question: "How would you fix the createAssignment gap?",
          answer: "Pick the allowed fields (the screen, the playlist and the dates) and validate them with a schema such as Zod, including that the end is after the start. Then create the record from those fields only.",
        },
        {
          question: "Is the token a trust boundary?",
          answer: "It is a boundary until it is verified. After the signature and expiry are checked, the id inside is trusted, but only as far as the token's payload goes, which is why a deleted user can still pass.",
        },
        {
          question: "What about the broker?",
          answer: "Any client with the broker login can publish to a topic, so a heartbeat or a control message is untrusted input. The code should not assume it came from a real screen or from the server.",
        },
      ],
      selfCheck: [
        "Did I define it as a line between controlled and uncontrolled?",
        "Did I name all three boundaries?",
        "Did I say everything that crosses is checked?",
        "Did I give the createAssignment example?",
      ],
      spoken:
        "A trust boundary is a line where data passes from something I do not control into my code. In CastWise there are three: the owner's browser to the server, which sends a body, headers and a token; the TV to the broker, which sends messages; and the app frame to the player, which sends postMessage. Everything that crosses must be validated and authorised before it is used. For example, createAssignment checks the screen and the playlist, but it saves the rest of the request body as it comes, so I would pick only the allowed fields and validate them.",
    },
  },
  {
    id: "cw-ai-mass-assignment",
    partId: "castwise-ai-review",
    group: MODULE_3,
    title: "What is mass assignment, and how do you prevent it?",
    level: "intermediate",
    requirements: [
      "You find `Object.assign(record, req.body)` in an update route.",
      "Explain the risk, give a real example and say how you would fix it.",
      "Keep it concrete.",
    ],
    mustHave: [
      "Define it: copying the whole request body into a record, so the client chooses which fields change.",
      "Give the risk: a caller can change fields they should never touch, such as the owner, a token or a status.",
      "Give an example: the 2012 GitHub public key case, or the screen update route in CastWise.",
      "Give the fix: an allow-list of fields validated with a schema, not a deny-list.",
    ],
    niceToHave: ["Say that Mongoose strict mode does not help for fields that are in the schema.", "Mention that the same pattern is in four update routes."],
    plan: [
      "Define it in one sentence.",
      "The risk, with the fields of the Device model as the example.",
      "The real case: GitHub, March 2012.",
      "The fix: pick the allowed fields and validate them, and why a deny-list is weak.",
    ],
    keyPoints: [
      "Mass assignment is copying the whole request body into a record, so the client decides which fields are set.",
      "A caller can then change fields they should not, such as the owner, the access token, the status or a limit, as in the screen update route of CastWise.",
      "The same flaw let a researcher change the owner of a public key on GitHub in March 2012, because the form parameters were not checked.",
      "I fix it with an allow-list of the fields the form offers, validated with a schema, not with a deny-list that forgets new fields.",
    ],
    model: {
      explanation: [
        "One sentence for what it is, then straight to a concrete risk.",
        "Use the GitHub case to show that it is a classic and not an AI-only problem.",
        "Explain why an allow-list is safer: a new sensitive field next month is safe by default.",
      ],
      commonMistakes: [
        "Saying that `strict` mode in Mongoose solves it. It drops unknown fields, but `userId` is a known field.",
        "Proposing to remove `userId` from the body. That is a deny-list, and it breaks as the model grows.",
        "Forgetting to check the type of each field, not only that it is present.",
      ],
      followUps: [
        {
          question: "Why does AI-written code do this so often?",
          answer: "It is the shortest code, and it appears in a lot of tutorials. The assistant is not told which fields are sensitive, so it does not think of them. A reviewer must.",
        },
        {
          question: "How do you find it in a codebase?",
          answer: "I search for `Object.assign(`, `...req.body`, `Model.create(req.body)` and `findByIdAndUpdate(id, req.body)`, and for each hit I compare the model's fields with what the form should be able to change.",
        },
        {
          question: "What else can a body do to a database query?",
          answer: "With MongoDB, a field that should be a string can arrive as an object such as `{ $ne: null }` and change the meaning of a query. So I validate the type of every field.",
        },
      ],
      selfCheck: [
        "Did I define it in one sentence?",
        "Did I name specific fields at risk?",
        "Did I give a real case?",
        "Did I say allow-list, not deny-list?",
      ],
      spoken:
        "Mass assignment is copying the whole request body into a record, so the client decides which fields change. In CastWise, the screen update route checks the owner and then runs Object.assign with the body, so a caller could change the owner, the access token or the status. The same flaw let a researcher change the owner of a public key on GitHub in 2012. I fix it with an allow-list of the fields the form offers, validated with a schema such as Zod, not a deny-list, because a new sensitive field next month would be unprotected.",
    },
  },
  {
    id: "cw-ai-bola",
    partId: "castwise-ai-review",
    group: MODULE_3,
    title: "What is a missing object-level authorization check, and how do you find one?",
    level: "intermediate",
    requirements: [
      "A route works for the owner and the tests pass.",
      "Explain the flaw it may still have, how you would find it and how you would stop it from happening again.",
      "Use an example.",
    ],
    mustHave: [
      "Define it: the route checks that the caller is signed in but not that the record belongs to them, so anyone can reach any record by its id.",
      "Say it is number one on the OWASP API Security Top 10, also called IDOR.",
      "Say how to find it: list the routes that take an id, find the line that proves ownership, compare with sibling routes and test as the wrong user.",
      "Give the CastWise example and the structural fix: one shared check that cannot be forgotten.",
    ],
    niceToHave: ["Mention a public case from an AI app platform with its caveats.", "Mention that a GET should not have side effects."],
    plan: [
      "Authentication against authorization, in one sentence.",
      "The flaw and its name, and why tests miss it.",
      "The routine: list, find the proof, compare siblings, test as the wrong user.",
      "The CastWise example and the fix in one helper.",
    ],
    keyPoints: [
      "Authentication says who you are; the missing check is authorization of the specific record, so any signed-in user can reach another user's record by its id.",
      "It is called broken object-level authorization or IDOR, it is first on the OWASP API Security Top 10, and tests miss it because they run as the owner.",
      "I find it by listing the routes that take an id, looking for the line that proves ownership, comparing sibling routes, and calling the route as another user.",
      "In CastWise the manifest route checked only that the caller was signed in, and I would put the owner check in one shared helper so no route can forget it.",
    ],
    model: {
      explanation: [
        "Start with the difference between knowing who someone is and knowing what they may touch.",
        "Say why it is hard to see: nothing breaks.",
        "Give the routine as four short steps, then the example and the structural fix.",
      ],
      commonMistakes: [
        "Saying \"I check the token\". That is authentication only.",
        "Relying on ids being hard to guess. An id that is hard to guess is not an access rule.",
        "Fixing one route and not looking at the others.",
      ],
      followUps: [
        {
          question: "How do you test for it?",
          answer: "I sign in as a second user and call the first user's ids on every route that takes one. A 403 or 404 is right; a 200 is a finding. I also test lists and populated fields.",
        },
        {
          question: "Is an unguessable id enough?",
          answer: "No. Ids leak in links, logs and responses. The check must be on the server, for the record, every time.",
        },
        {
          question: "Is there a real case?",
          answer: "Researchers reported missing access rules in apps built on AI app platforms, for example the CVE for Lovable-generated sites, which is disputed, and a Base44 flaw that let anyone create a verified account on private apps. They show how a missing rule goes unnoticed, and I would state them with those caveats.",
        },
      ],
      selfCheck: [
        "Did I separate authentication from authorization?",
        "Did I say how I find it?",
        "Did I give the example?",
        "Did I say how to make it hard to forget?",
      ],
      spoken:
        "Authentication says who you are, but a route also has to check that the specific record is yours. When it does not, any signed-in user can read another user's record by its id; this is broken object-level authorization, number one on the OWASP API list, and tests miss it because they run as the owner. I list the routes that take an id, look for the line that proves ownership, compare with sibling routes, and call the route as another user. In CastWise the manifest route only checked that the caller was signed in, so I would put the owner check in one shared helper.",
    },
  },
  {
    id: "cw-ai-secrets-tokens",
    partId: "castwise-ai-review",
    group: MODULE_3,
    title: "How do you handle secrets, random values and tokens safely?",
    level: "intermediate",
    requirements: [
      "You review a project made with an AI assistant.",
      "Explain what you check about secrets, random values, tokens and frames.",
      "Give examples from a real project.",
    ],
    mustHave: [
      "Say that a secret must never be in code that ships to a browser; variables with the VITE_ prefix are public.",
      "Say that values that grant access must come from a cryptographically secure generator, not Math.random.",
      "Say that tokens should not be in URLs, and should be narrow, short-lived and revocable, and that logout must act on the server.",
      "Say that an iframe with allow-scripts and allow-same-origin on same-origin content is not isolated, so real isolation needs another origin.",
    ],
    niceToHave: ["Say that a leaked secret in git history must be rotated.", "Mention checking a bundle's hash before loading it."],
    plan: [
      "Secrets: where they may live, and the prefix that makes a variable public.",
      "Randomness: crypto.randomInt and randomBytes, not Math.random.",
      "Tokens: header not URL, narrow, short-lived, revocable, logout on the server.",
      "Frames: the sandbox flags, and what real isolation needs.",
    ],
    keyPoints: [
      "A secret must stay on the server; anything with a VITE_ prefix is written into the JavaScript every visitor downloads, as the broker password in CastWise is.",
      "A value that grants access, such as a pairing code or a reset token, must come from a cryptographically secure generator like crypto.randomInt, not Math.random.",
      "A token should be sent in a header, not in a URL where it is logged, and should be narrow, short-lived and revocable; a logout must also end the session on the server.",
      "An iframe with allow-scripts and allow-same-origin on same-origin content is not isolated, so real isolation needs another origin, no allow-same-origin and a check of the bundle's hash.",
    ],
    model: {
      explanation: [
        "Take the four topics in order and give one project example for each.",
        "End with the pattern: the code works in a demo, and the weakness shows only to someone who looks for it.",
        "Say plainly what you would change first.",
      ],
      commonMistakes: [
        "Believing that an environment variable is secret just because it is in an env file. The prefix decides.",
        "Saying a long random-looking code is secure without asking where it came from.",
        "Calling an iframe sandboxed when the flags remove the isolation.",
      ],
      followUps: [
        {
          question: "What do you do if a secret was committed to git?",
          answer: "I treat it as leaked: rotate it first, then remove it from the code. Deleting the file does not remove it from the history.",
        },
        {
          question: "What is the first thing you would change in CastWise?",
          answer: "I would stop shipping the broker password in the browser and give each screen a short-lived token limited to its own topics, because that is the one a stranger can use today.",
        },
        {
          question: "How would you isolate the app frames?",
          answer: "Serve the bundles from a separate domain, drop allow-same-origin, check the hash of each bundle before loading it, and let the player fetch and cache data for the apps over messages.",
        },
      ],
      selfCheck: [
        "Did I say what the VITE_ prefix means?",
        "Did I name a secure random function?",
        "Did I say how tokens should travel?",
        "Did I explain why the sandbox flags matter?",
      ],
      spoken:
        "A secret must stay on the server. In a Vite app, anything with the VITE_ prefix is written into the JavaScript that every visitor downloads, as the broker password is in CastWise. Values that grant access must come from a secure generator like crypto.randomInt, not Math.random, which the pairing code used. Tokens belong in a header, not in a URL where they are logged, and should be narrow, short-lived and revocable; a logout must act on the server. And an iframe with allow-scripts and allow-same-origin on same-origin content is not isolated, so I would serve the apps from another origin.",
    },
  },
  {
    id: "cw-ai-race-conditions",
    partId: "castwise-ai-review",
    group: MODULE_4,
    title: "What is a race condition, and how do you find one in a review?",
    level: "intermediate",
    requirements: [
      "A route reads a record, checks it and then saves it.",
      "Explain what can go wrong, how you find it and how you fix it.",
      "Use a real example.",
    ],
    mustHave: [
      "Define it: a bug that depends on timing, where two requests arrive together and both pass a check.",
      "Name the shape: check, then act, with a gap between the read and the write.",
      "Give the CastWise example: the one-connection gate that reads the screen's status, checks it and then saves.",
      "Give the fix: make the condition part of one atomic update, or use a unique index or a transaction.",
    ],
    niceToHave: ["Say that the refresh route in the same file already does it right.", "Name TOCTOU."],
    plan: [
      "Define it, with who sends requests together.",
      "The shape: find, if, save.",
      "The example: the connect gate, and what happens with two pages at once.",
      "The fix: the condition inside findOneAndUpdate, and the database as the guarantee.",
    ],
    keyPoints: [
      "A race condition is a timing bug: two requests arrive together and both pass a check, because the check and the change are separate steps.",
      "The shape to look for is find, then if, then save on the same record, where another request can run between the read and the write.",
      "In CastWise the connect gate reads the screen, checks that it is not online and then saves, so two pages that connect together can both be accepted.",
      "The fix is an atomic update with the condition inside it, such as findOneAndUpdate, or a unique index or transaction, so the database enforces the rule.",
    ],
    model: {
      explanation: [
        "Start with who causes concurrent requests: a double click, a reload, two tabs, a retry.",
        "Describe the pattern in the code so the interviewer can picture it.",
        "Point out that the same file already used the correct pattern for the refresh limit.",
        "End with the principle: the database should enforce the rule, not only the code that checks first.",
      ],
      commonMistakes: [
        "Saying \"it works when I test it\". Tests send one request at a time.",
        "Adding a check in the code before the save. That is the same gap.",
        "Forgetting that a unique index is the real guard for duplicates.",
      ],
      followUps: [
        {
          question: "How would you test for it?",
          answer: "I would fire the same request several times at once, for example with Promise.all in a test, and check that only one of them succeeds.",
        },
        {
          question: "Where else in CastWise is the same shape?",
          answer: "Claiming a pairing code, the three-screen limit when creating a screen, and the unique playlist name, which is checked in code and not by an index.",
        },
        {
          question: "What does atomic mean?",
          answer: "The check and the change happen as one step in the database, so no other request can run in between. If two arrive together, only one gets a result.",
        },
      ],
      selfCheck: [
        "Did I name the check-then-act shape?",
        "Did I give the connect gate example?",
        "Did I say atomic update or unique index?",
        "Did I say how to test it?",
      ],
      spoken:
        "A race condition is a bug that depends on timing: two requests arrive together and both pass a check, because the check and the change are separate steps. I look for the shape find, then if, then save on the same record. In CastWise the connect gate reads the screen, checks that it is not online, and then saves, so two pages that connect at the same moment can both be accepted. The refresh route in the same file does it correctly, with the condition inside one update. I would do the same for the gate, and use a unique index wherever a duplicate must be impossible.",
    },
  },
  {
    id: "cw-ai-data-integrity",
    partId: "castwise-ai-review",
    group: MODULE_4,
    title: "What do you check when AI-written code deletes data?",
    level: "intermediate",
    requirements: [
      "You review a delete route written by an AI.",
      "Explain what you check, with a real example.",
      "Also say how you keep production data safe.",
    ],
    mustHave: [
      "Say that you check what points to the deleted record, such as the assignments of a deleted playlist.",
      "Give the example: deleting a screen removes its assignments, but deleting a playlist does not, so the manifest builder fails on the missing playlist.",
      "Give fixes: clean up or refuse when in use, a transaction for multi-step deletes, or soft delete.",
      "Mention environment safety: separate databases and least privilege, with the reported Replit incident or the CastWise staging and production shared database.",
    ],
    niceToHave: ["Mention that the skipped positions shift when a content item is deleted.", "Say that a backup is only real once it has been restored."],
    plan: [
      "What a delete must also handle: whatever points to the record.",
      "The two sibling routes in CastWise, and what the missing line causes.",
      "The fixes and their trade-offs.",
      "Environments: separate data, least privilege, and the reported incident.",
    ],
    keyPoints: [
      "On every delete I check what points to the record and whether those references are cleaned up or the delete is refused.",
      "In CastWise deleting a screen removes its assignments but deleting a playlist does not, so an assignment can point at nothing and the manifest builder fails for that screen.",
      "The fixes are to delete or refuse when the record is in use, to wrap multi-step deletes in a transaction, or to soft delete.",
      "Production data must be kept apart from what an assistant touches, with separate databases and least privilege, as the reported Replit incident and our own shared staging database showed.",
    ],
    model: {
      explanation: [
        "Say that creation is usually handled and deletion is where the gaps are.",
        "Use the sibling comparison: the author did it for screens and forgot it for playlists.",
        "Give the options for the fix, with a one-line cost for each.",
        "Close with the environment point, using our own story first and the public case second.",
      ],
      commonMistakes: [
        "Checking only that the record exists and the user owns it, and not what depends on it.",
        "Treating a prompt such as \"do not change anything\" as the protection. Permissions are the protection.",
        "Quoting numbers from the incident that the sources do not agree on.",
      ],
      followUps: [
        {
          question: "What is the difference between a transaction and a soft delete?",
          answer: "A transaction makes several changes happen together or not at all. A soft delete only marks the record as deleted, so links stay valid and a clean-up job removes the data later.",
        },
        {
          question: "What was the staging and production problem in your project?",
          answer: "They shared one database, so a pairing code made on staging was claimed by an account on production. I gave staging its own database.",
        },
        {
          question: "What does the Replit case show?",
          answer: "It was reported that an AI agent deleted a production database during a code freeze, when the same database was used for preview, testing and production. It shows that permissions and separate environments protect you, and an instruction does not.",
        },
      ],
      selfCheck: [
        "Did I ask what points to the record?",
        "Did I give the playlist example?",
        "Did I give a fix with its cost?",
        "Did I mention separate environments?",
      ],
      spoken:
        "When AI-written code deletes something, I check what points to it. In CastWise, deleting a screen removes its assignments, but deleting a playlist does not, so an assignment can point at nothing and the manifest builder fails for that screen. I would delete or refuse in the playlist route, and wrap multi-step deletes in a transaction. I also keep production data apart: staging and production once shared one database in my project, and a code made on staging was claimed on production, and in 2025 an AI agent was reported to have deleted a production database that was shared with testing. Permissions protect you, not instructions.",
    },
  },
  {
    id: "cw-ai-error-handling",
    partId: "castwise-ai-review",
    group: MODULE_4,
    title: "How do you review error handling in AI-written code?",
    level: "intermediate",
    requirements: [
      "You see one try and one catch around a whole route.",
      "Say what you check, with examples from a real project.",
      "Include the client side.",
    ],
    mustHave: [
      "Check what the client learns: sending the raw error message can leak internals, so log the detail and send a safe message.",
      "Check the status code: a server fault must be a 500, not a 400, so monitoring can see it.",
      "Check what is left half done when a second step fails, such as the assignment saved and then the manifest push failing, so the user publishes twice.",
      "Check the client side: an API client that returns errors as values makes every caller remember to check a message field, so it should throw.",
    ],
    niceToHave: ["Mention a shared error handler.", "Mention empty catch blocks and promises with no catch."],
    plan: [
      "The three questions: what does the client learn, what is left behind, can the caller tell what happened.",
      "The createAssignment example for the first two.",
      "The client example for the third.",
      "The fixes: a shared handler, safe messages, repeatable steps, a client that throws.",
    ],
    keyPoints: [
      "I check what the error tells the client: the raw message can leak internals, so the detail goes to the server log and the client gets a safe message.",
      "I check the status: a server fault must be a 500 and not a 400, because monitoring watches the 5xx errors.",
      "I check what is left half done: in createAssignment the record is saved before the manifest push, so a failed push leaves a saved record and an error, and the user publishes twice.",
      "On the client, an API client that returns failures as ordinary objects forces every caller to check a message field, so I would make it throw an error for a failed response.",
    ],
    model: {
      explanation: [
        "Say the three questions first, then answer them with examples.",
        "Use createAssignment for the server side and handlePair for the client side.",
        "Offer the structural fix: one shared error handler and a client that throws.",
      ],
      commonMistakes: [
        "Praising the code for having a try and catch. Having one is not the same as handling it.",
        "Sending err.message to the client because it is convenient.",
        "Forgetting the order of steps: what if the second one fails?",
      ],
      followUps: [
        {
          question: "How do you make the two steps safe?",
          answer: "I make the second step safe to repeat, report a partial success clearly, or use a transaction or an outbox, a record of messages still to send that a worker retries.",
        },
        {
          question: "Is an empty catch ever right?",
          answer: "Sometimes, for example when writing to a log fails. But each one needs a look, because it can hide a real bug.",
        },
        {
          question: "What would the shared error handler do?",
          answer: "Map known errors such as validation to a 400 with a clear message, log everything else with a request id, and send a generic 500 message.",
        },
      ],
      selfCheck: [
        "Did I say what the client sees?",
        "Did I say what is left half done?",
        "Did I mention the status code?",
        "Did I cover the client side?",
      ],
      spoken:
        "For error handling I ask three things: what does the client learn, what is left half done, and can the caller tell what happened. In CastWise, createAssignment sends the raw error message to the client, answers 400 for every failure, and saves the assignment before it pushes the manifest, so a failed push leaves a saved record and an error and the user publishes twice. On the client, the API returns failures as ordinary objects, so each caller must remember to check a message field. I would add one shared error handler with safe messages and the right status, make the steps safe to repeat, and make the client throw.",
    },
  },
  {
    id: "cw-ai-big-change",
    partId: "castwise-ai-review",
    group: MODULE_5,
    title: "How do you review a very large file or change that an AI produced?",
    level: "intermediate",
    requirements: [
      "An AI assistant hands you a 400-line hook with one effect that does many things.",
      "Explain what worries you and how you review and improve it.",
      "Use an example.",
    ],
    mustHave: [
      "Say why code grows: the assistant adds to what is there and does not refactor.",
      "Give the example: the connection hook with one effect of about 250 lines, at least eight jobs and shared mutable variables.",
      "Say how to review a big diff: the summary first, tests first, by layers, what was deleted, and ask for smaller changes.",
      "Say how to improve it: split by responsibility into small hooks and move decisions into plain, testable functions.",
    ],
    niceToHave: ["Mention copy-paste that drifts between the four apps.", "Mention a size limit as a signal."],
    plan: [
      "Why AI code only grows.",
      "The example, and what makes it risky: jobs, shared variables, distant cleanup, no tests.",
      "How to review a big diff in layers.",
      "How to split it, and the copy-paste question.",
    ],
    keyPoints: [
      "An assistant adds to existing code for each new request and never steps back to restructure, so one function ends up doing many jobs.",
      "In CastWise one effect of about 250 lines does at least eight jobs and shares six mutable variables, so it is hard to review, its cleanup is far from its setup and nothing tests it.",
      "To review a big diff I start with the file summary and the tests, review by layers, look at what was deleted, and ask for smaller changes.",
      "I would split it by responsibility into small hooks and move the decisions into plain functions that I can test.",
    ],
    model: {
      explanation: [
        "Start with why it happens, so the answer shows understanding and not only criticism.",
        "Use the connection hook as the single example and list its jobs.",
        "Give the review routine as short steps, then the fix.",
      ],
      commonMistakes: [
        "Saying \"I would rewrite it\". A good review says how to split it safely.",
        "Reviewing line by line without a map. Start from the summary and the public interface.",
        "Ignoring the cleanup function, where leaks hide.",
      ],
      followUps: [
        {
          question: "How do you split it without breaking it?",
          answer: "I first write tests for the pure decisions, then move one responsibility at a time into its own hook or function, and run the app after each step.",
        },
        {
          question: "How big is too big?",
          answer: "There is no fixed number. I treat a file near 400 lines, or an effect that I cannot explain in a sentence, as a signal to split.",
        },
        {
          question: "What do you say to the AI to avoid this?",
          answer: "I ask for one change at a time, and I ask it to refactor first when a function is already large, instead of adding to it.",
        },
      ],
      selfCheck: [
        "Did I say why AI code grows?",
        "Did I give the example with numbers?",
        "Did I give a review routine?",
        "Did I say how to split it?",
      ],
      spoken:
        "An AI assistant adds to existing code for each request and never steps back to restructure, so one function ends up doing many jobs. In CastWise the connection hook has one effect of about two hundred and fifty lines that does at least eight jobs and shares six mutable variables, so it is hard to review, its cleanup is far from its setup, and nothing tests it. For a big change I start with the file summary and the tests, review by layers, check what was deleted, and ask for smaller changes. I would split it by responsibility into small hooks and move the decisions into plain functions that I can test.",
    },
  },
  {
    id: "cw-ai-review-tests",
    partId: "castwise-ai-review",
    group: MODULE_5,
    title: "How do you review the tests that an AI wrote?",
    level: "intermediate",
    requirements: [
      "The tests are green. Is the change safe?",
      "Explain how you judge the tests themselves.",
      "Give an example of a weak test.",
    ],
    mustHave: [
      "Ask the one question: if the code were wrong, would this test fail?",
      "Give the example: a test named \"caches the data\" that only checks that something is stored, so a cache of the wrong value would pass.",
      "List what to check: the result and not only that something happened, failure paths, wrong user and wrong input, mocks, and tests written after the code by the same AI.",
      "Say what you would add: tests for the owner checks, the atomic claims and the sign-in flow, using Jest or Vitest, supertest and an in-memory database.",
    ],
    niceToHave: ["Mention mutation thinking or Stryker.", "Say that a good file with one weak assertion is a small comment."],
    plan: [
      "The question: would it fail if the code were wrong?",
      "The Ignition example: not.toBeNull against the content.",
      "The checklist of what to look for.",
      "What to add for CastWise's server, which has no tests.",
    ],
    keyPoints: [
      "I ask one question of every test: if the code were wrong, would this test fail?",
      "A weak example is a test that says the data is cached but only checks that something is stored, so a wrong value would still pass.",
      "I check that it asserts the result, covers the failure paths, the wrong user and wrong input, does not only test a mock, and was not written after the code by the same AI so that it pins the bugs.",
      "The CastWise server has no tests, so I would add tests for sign-in, the owner checks and the atomic claims, with Jest, supertest and an in-memory database.",
    ],
    model: {
      explanation: [
        "Say the one question first, and then give a concrete weak test.",
        "Be fair: say what the file does well before the weak line.",
        "Finish with what you would test in your own project first, because it shows priorities.",
      ],
      commonMistakes: [
        "Counting passing tests or coverage as proof of quality. A test can run a line and check nothing.",
        "Only reviewing the code and trusting the tests because they are green.",
        "Forgetting the negative tests: wrong user, wrong input.",
      ],
      followUps: [
        {
          question: "What is mutation thinking?",
          answer: "I take a line of the code, change it, for example flip a comparison or remove a check, and ask which test would fail. If none does, that line is not protected.",
        },
        {
          question: "Why are tests written after the code by the same AI a risk?",
          answer: "They tend to describe what the code does now, including its bugs, so they agree with it. A test should come from what the code is meant to do.",
        },
        {
          question: "What would you test first in your project?",
          answer: "The sign-in flow, the owner checks by calling routes as another user, and the pairing claim and connect gate fired several times at once.",
        },
      ],
      selfCheck: [
        "Did I say the one question?",
        "Did I give a concrete weak test?",
        "Did I mention failure paths and the wrong user?",
        "Did I say what to add?",
      ],
      spoken:
        "For every test I ask one question: if the code were wrong, would this test fail? A weak example is a test called caches the data that only checks something is stored, so a cache that stores the wrong value would still pass. I check that tests assert the result, cover failure paths, the wrong user and the wrong input, do not only test a mock, and were not written after the code by the same AI, which can pin the bugs. The CastWise server has no tests, so I would start with sign-in, the owner checks and the atomic claims, using Jest, supertest and an in-memory database.",
    },
  },
  {
    id: "cw-ai-dependencies",
    partId: "castwise-ai-review",
    group: MODULE_5,
    title: "How do you check the dependencies that an AI adds?",
    level: "basic",
    requirements: [
      "An AI assistant adds three packages to your project.",
      "Explain what you check before you accept them.",
      "Give risks and a real example from your project.",
    ],
    mustHave: [
      "Say the risks: a package that does not exist, a similarly named one, an old API of an older version, a heavy package for a small job, an unmaintained one.",
      "Cite the 2025 USENIX study on invented packages and say that an attacker can register the invented name.",
      "Give the checks: it exists and is the right one, it is alive, it is needed, its size, install scripts, matching version and npm audit.",
      "Give the CastWise example: Material UI, Emotion and dayjs used in one file while the app uses Radix and Tailwind.",
    ],
    niceToHave: ["Mention Express 5 against Express 4 patterns.", "Say that CI should use npm ci with a committed lockfile."],
    plan: [
      "The risks, with the study.",
      "The checks in order.",
      "The example from the client list.",
      "The process: npm audit, lockfile, npm ci.",
    ],
    keyPoints: [
      "The risks are a package that does not exist, one with a similar name, code written for an older version, a heavy package for a small job and an unmaintained one.",
      "A 2025 USENIX study measured invented package names across 16 models, and an attacker can register such a name so the suggestion installs harmful code.",
      "I check that it exists and is the right one, that it is maintained, that it is needed, its size, its install scripts and that the example matches my version, and I run npm audit.",
      "In CastWise, Material UI, Emotion and dayjs are used in one file while the app uses Radix and Tailwind, so I would ask for a lighter picker or lazy loading.",
    ],
    model: {
      explanation: [
        "Begin with the risk and the study, then the checklist, then your own example.",
        "Keep the checklist short and in order: exists, alive, needed, size, scripts, version.",
        "Finish with the process that protects the project: lockfile, npm ci, audit.",
      ],
      commonMistakes: [
        "Trusting a package because the AI named it with confidence.",
        "Checking that it installs and works, but not who publishes it.",
        "Quoting a percentage from the study that you could not confirm in the paper.",
      ],
      followUps: [
        {
          question: "What is slopsquatting?",
          answer: "An attacker registers a package under a name that AI models tend to invent. A developer who trusts the suggestion and installs it runs the attacker's code.",
        },
        {
          question: "What does npm audit not tell you?",
          answer: "It reports known vulnerabilities in the dependency tree. It does not tell you that a package is new, abandoned, mistyped or malicious and not yet reported.",
        },
        {
          question: "Why npm ci and not npm install in CI?",
          answer: "npm ci installs exactly what the lockfile says and fails if it does not match, so every build uses the same versions.",
        },
      ],
      selfCheck: [
        "Did I name the risks and the study?",
        "Did I give the checks in order?",
        "Did I give the project example?",
        "Did I mention the lockfile and npm ci?",
      ],
      spoken:
        "Every package is code I did not write, so I check each one an AI adds. The risks are a package that does not exist, one with a similar name, code written for an older version, a heavy package for a small job, and one nobody maintains. A 2025 USENIX study measured invented package names across sixteen models, and an attacker can register such a name. I check that it exists and is the right one, that it is maintained and needed, its size, its install scripts and that the example matches my version, and I run npm audit. In CastWise, Material UI is used in one file while the app uses Radix and Tailwind, so I would ask for a lighter picker.",
    },
  },
  {
    id: "cw-ai-tools",
    partId: "castwise-ai-review",
    group: MODULE_6,
    title: "What do you run on AI-written code before you accept it?",
    level: "basic",
    requirements: [
      "An AI assistant has changed your project.",
      "Say which tools you run before you read the change, and what each finds.",
      "Say what the tools cannot do.",
    ],
    mustHave: [
      "Name the tools: a type checker, a linter, the tests, npm audit or Dependabot, a secret scanner and a code scanner.",
      "Say what each finds in one phrase, and that they run in a pipeline on every pull request.",
      "Say that disabled lint rules are findings to look at.",
      "Say that tools cannot judge intent, permissions or design, such as a missing owner check or a race condition, so a person must read with questions.",
    ],
    niceToHave: ["Mention that the CastWise server has no linter or tests.", "Mention mutation testing."],
    plan: [
      "The list of tools, one phrase each.",
      "Where they run: on every pull request.",
      "The disabled rules.",
      "What no tool can find.",
    ],
    keyPoints: [
      "I run a type checker, a linter, the tests, npm audit or Dependabot, a secret scanner and a code scanner, so machines find what they can before I read.",
      "These run in a pipeline on every pull request, and nothing merges while they are red.",
      "I search for disabled lint rules, because a rule that was silenced was about to say something.",
      "Tools cannot judge intent, permissions or design, so a missing owner check or a race condition needs a person reading with questions.",
    ],
    model: {
      explanation: [
        "Give the list quickly, then spend the time on the limits of tools, which is the real point.",
        "Use two examples that no tool finds: the missing owner check and the race condition.",
        "Mention your own project's gaps honestly: no server tests or linter yet.",
      ],
      commonMistakes: [
        "Saying that passing the linter and the tests means the code is correct.",
        "Running tools only on your own machine and not in a pipeline.",
        "Silencing a rule to make it pass without a comment that says why it is safe.",
      ],
      followUps: [
        {
          question: "What would you add to CastWise first?",
          answer: "A workflow that runs install, lint, tests and the build on every pull request, then npm audit and Dependabot, secret scanning and CodeQL.",
        },
        {
          question: "How do you find disabled rules?",
          answer: "I search the project for eslint-disable. In the CastWise client there are two, and I read each one.",
        },
        {
          question: "Which problems from your review would a tool have found?",
          answer: "Maybe the use of Math.random for a secret, and a package used in one file. It would not have found the missing owner check, the race condition or the weak test.",
        },
      ],
      selfCheck: [
        "Did I list the tools?",
        "Did I say they run on every pull request?",
        "Did I mention disabled rules?",
        "Did I say what tools cannot do?",
      ],
      spoken:
        "Before I read a change I let machines find what they can: a type checker, a linter, the tests, npm audit or Dependabot, a secret scanner and a code scanner, all in a pipeline on every pull request. I also search for disabled lint rules, because a rule that was silenced was about to tell me something. But tools cannot judge intent, permissions or design. A missing owner check or a race condition passes every tool, so I spend my own attention reading with questions.",
    },
  },
  {
    id: "cw-ai-react-review",
    partId: "castwise-ai-review",
    group: MODULE_6,
    title: "How do you review AI-written React code?",
    level: "intermediate",
    requirements: [
      "You review a React component or hook that an AI wrote.",
      "Give your checklist and one real example.",
      "Say what the AI got right too.",
    ],
    mustHave: [
      "Check effects: the dependency list, the cleanup of timers and listeners, and whether the effect is needed.",
      "Check state and updaters: values stored once, and updater functions that are pure with no side effects inside.",
      "Check fetching, lists, unsafe HTML and links, secrets and storage, performance and accessibility.",
      "Give a real example, such as the pairing countdown that calls setPhase inside a state updater and counts ticks instead of using the end time.",
    ],
    niceToHave: ["Mention the disabled lint rule in the login page.", "Say that CastWise has no innerHTML and keeps the token in memory."],
    plan: [
      "The checklist in order: effects, state, updaters, fetching, lists, unsafe HTML, secrets, performance, accessibility.",
      "The example: the countdown effect.",
      "What was right: no innerHTML, token in memory, Radix dialogs.",
      "How you test it: network off, throttling, profiler, keyboard only.",
    ],
    keyPoints: [
      "I check effects for a complete dependency list, a cleanup of timers and listeners, and whether they are needed at all.",
      "I check that state is stored once and that updater functions are pure, with no setState or requests inside them.",
      "I check loading and error states, list keys, unsafe HTML and links, secrets and tokens in storage, performance and accessibility.",
      "In CastWise the pairing countdown calls setPhase inside a state updater and counts ticks instead of comparing with the end time, so I would compute from the end time and move the decision out of the updater.",
    ],
    model: {
      explanation: [
        "Say that the front end fails differently from the back end: leaks, loops, stale state and blank screens.",
        "Give the checklist quickly, then one example in detail.",
        "Say what was done right, because it shows balance.",
      ],
      commonMistakes: [
        "Looking only at style and naming.",
        "Not asking what an effect cleans up.",
        "Forgetting that the screen may be blank while loading or on error.",
      ],
      followUps: [
        {
          question: "Why must a state updater be pure?",
          answer: "React may call it twice in development to find impurities, and it may call it again when it renders. A side effect inside it can then run twice or at the wrong time.",
        },
        {
          question: "How do you test the loading and error states?",
          answer: "I turn the network off or throttle it in the developer tools and use the page, and I look for blank screens and missing messages.",
        },
        {
          question: "What about disabled lint rules?",
          answer: "Each one needs a better design or a comment that says why it is safe. In the login page one was disabled for a logout effect, which I would make stable or move out of the component.",
        },
      ],
      selfCheck: [
        "Did I cover effects and cleanup?",
        "Did I mention pure updaters?",
        "Did I give a real example?",
        "Did I say what the AI got right?",
      ],
      spoken:
        "I check effects for a complete dependency list and a cleanup of timers and listeners, then that state is stored once and that updater functions are pure. I check loading and error states, list keys, unsafe HTML, secrets and tokens in storage, performance and accessibility. In CastWise the pairing countdown calls setPhase inside a state updater and counts ticks instead of using the end time, so I would compute from the end time and move the decision out. The AI also did well: there is no innerHTML, the token is kept in memory and the dialogs use Radix.",
    },
  },
  {
    id: "cw-ai-ai-reviewer",
    partId: "castwise-ai-review",
    group: MODULE_6,
    title: "How do you use an AI to review code, and what are its limits?",
    level: "intermediate",
    requirements: [
      "A colleague says: \"I just ask the AI to review the pull request.\"",
      "Say how you would use it well, and where it fails.",
      "Include a real case about tools and the build.",
    ],
    mustHave: [
      "Say it is good for specific questions, patterns, explanations and first drafts.",
      "Say it tends to agree with the code, invents problems and misses what is outside its view, and that two AI tools can share a blind spot.",
      "Say how to use it: ask specific questions, ask for line numbers and check them yourself, and treat the answer as a lead and not a verdict.",
      "Give the Amazon Q case from July 2025: a harmful instruction in an extension, an over-powerful token in the build, and the lesson that review covers prompts, build files and tokens.",
    ],
    niceToHave: ["Mention applying it to the CastWise deploy hooks.", "Say that you own the decision."],
    plan: [
      "What an AI reviewer is good for.",
      "Where it fails.",
      "How to use it well.",
      "The Amazon Q case and what it teaches about review and permissions.",
    ],
    keyPoints: [
      "An AI is good for specific questions, spotting patterns, explaining unfamiliar code and drafting tests and comments.",
      "It tends to agree with the code it sees, invents problems with confidence, misses what is outside its view, and two AI tools can share the same blind spot.",
      "I ask specific questions, ask it to point at lines which I open myself, treat each answer as a lead and not a verdict, and own the decision.",
      "In July 2025 a harmful instruction was added to Amazon's Q Developer extension, and AWS reported the code did not run and traced the cause to an over-powerful GitHub token in its build, which shows that review must cover prompts, build files and tokens and that automation needs the smallest permissions.",
    ],
    model: {
      explanation: [
        "Be positive first: it is useful. Then be precise about the three failure modes.",
        "Give two concrete questions that work, so the answer shows practice.",
        "Use the Amazon Q case as the public example, with its caveats, and link it to CastWise's deploy hooks.",
      ],
      commonMistakes: [
        "Saying that two AI reviewers agreeing is proof.",
        "Pasting its review as your own without checking it.",
        "Describing the Amazon Q case as a successful attack. AWS reported that the injected code did not run.",
      ],
      followUps: [
        {
          question: "Give an example of a good question to ask it.",
          answer: "List every place where a value from req.body is used without validation. Or: what happens if two requests reach this function at the same moment, and point at the lines.",
        },
        {
          question: "What would you do about the deploy hooks in CastWise?",
          answer: "Give the workflow the smallest permissions, require an approval for the production environment, and protect the hook secrets, so a change to the workflow cannot release by itself.",
        },
        {
          question: "Can an assistant itself be a risk?",
          answer: "Yes. If it can edit files and run commands, text it reads can steer it. I do not give it access to secrets or production, and I read what it changes.",
        },
      ],
      selfCheck: [
        "Did I say what it is good for and where it fails?",
        "Did I say how I use it?",
        "Did I give the Amazon Q case with its caveat?",
        "Did I say who decides?",
      ],
      spoken:
        "An AI reviewer is good for specific questions, patterns, explaining unfamiliar code and drafting tests, but it tends to agree with the code it sees, invents problems with confidence, and misses what is outside its view, and two tools can share the same blind spot. So I ask specific questions, make it point at lines that I open myself, and treat each answer as a lead, not a verdict. In July 2025 a harmful instruction was added to Amazon's Q extension, and AWS reported it did not run and blamed an over-powerful token in its build. Review must cover prompts, build files and permissions too.",
    },
  },
  {
    id: "cw-ai-final-method",
    partId: "castwise-ai-review",
    group: FINAL_TEST,
    title: "Give me your two-minute answer: how do you review AI-written code?",
    level: "intermediate",
    requirements: [
      "This is the interview question the course prepares you for.",
      "Give the method, two real examples and your honest role in the project.",
      "Keep it to about two minutes.",
    ],
    mustHave: [
      "Give the method in short steps: intent, read, run, edges, access, failure, explain.",
      "Give two real examples from CastWise with the consequence and the fix, for instance the missing owner check or the whole request body copied into a record.",
      "Say that tools run first and a person reads for what tools cannot judge.",
      "Say plainly that the AI wrote the code from your instructions and that you designed, directed, reviewed, tested and deployed it.",
    ],
    niceToHave: ["Say what the AI did well first.", "Say the parts you rebuilt yourself, only if you really did."],
    plan: [
      "Open with what the AI does well and the honest role.",
      "The method in seven short steps.",
      "Two examples, each with consequence and fix.",
      "Close with tools, and with what you would do next.",
    ],
    keyPoints: [
      "I review in steps: intent, read and follow the data, run it, try the edges, check access and failure, and explain it back before I ship it.",
      "A real example: the manifest route checked only that the caller was signed in and not that the screen was theirs, so anyone signed in could read another user's manifest; I would add the owner check in one shared helper.",
      "Another real example: the update routes copy the whole request body into the record, so a caller could change the owner or the token; I would allow only named fields validated by a schema.",
      "The AI wrote the code from my instructions and I designed, directed, reviewed, tested and deployed it, and tools run first so my attention goes to permissions, failures and design.",
    ],
    model: {
      explanation: [
        "Say the role honestly in the first sentence.",
        "Give the steps as a list of words, not a paragraph.",
        "Spend most of the time on the two examples, because they show that you really did it.",
        "End with the next step you would take.",
      ],
      commonMistakes: [
        "Giving a generic list with no example from your project.",
        "Claiming that you wrote the code yourself.",
        "Talking only about security and forgetting failures, tests and structure.",
      ],
      followUps: [
        {
          question: "What was the most serious thing you found?",
          answer: "I would say the missing owner check on the manifest route and the whole body copied into records, because both let a signed-in user reach or change data that is not theirs.",
        },
        {
          question: "What would you fix first?",
          answer: "The owner check in one shared helper, then an allow-list for the update routes, then tests that call the routes as a second user.",
        },
        {
          question: "What did the AI do well?",
          answer: "The structure, the token handling, hashing, rate limits and the offline design. I say that first in a review.",
        },
      ],
      selfCheck: [
        "Did I state my role honestly?",
        "Did I give the steps?",
        "Did I give two real examples with fixes?",
        "Did I mention tools and what they cannot do?",
      ],
      spoken:
        "The AI wrote CastWise from my instructions, and I designed, directed, reviewed, tested and deployed it. It did many things well, such as token handling, hashing and the offline design. I review in steps: intent, read and follow the data, run it, try the edges, check access and failure, and explain it back before I ship it. Two real findings: the manifest route checked only that the caller was signed in, so anyone could read another user's manifest, and the update routes copied the whole request body into the record. I fix them with a shared owner check and an allow-list. Tools run first, so my attention goes to what they cannot judge.",
    },
  },
  {
    id: "cw-ai-final-team",
    partId: "castwise-ai-review",
    group: FINAL_TEST,
    title: "What rules would you give a team that starts using an AI coding assistant?",
    level: "intermediate",
    requirements: [
      "A manager asks you how the team should adopt an AI coding assistant safely.",
      "Give practical rules, not slogans.",
      "Support them with evidence.",
    ],
    mustHave: [
      "Every change is reviewed by a person who can explain it, and AI is never the only reviewer.",
      "Keep changes small, run tools and tests on every pull request, and write tests for permissions and failures.",
      "Keep secrets and production out of the assistant's reach, with separate environments and the smallest permissions, and check every new dependency.",
      "Support it with evidence: the studies of insecure suggestions and invented packages, and the reported database deletion and the extension case, each with its limits.",
    ],
    niceToHave: ["Mention a rule about licences and private code.", "Say what you do in your own project."],
    plan: [
      "Principle: AI writes drafts and people own the result.",
      "Rules for the change: small, tested, reviewed by a person who can explain it.",
      "Rules for safety: secrets, production, permissions, dependencies.",
      "Evidence, with its caveats.",
    ],
    keyPoints: [
      "Every change needs a person who reviews it and can explain it, and an AI is never the only reviewer.",
      "Changes are small, a pipeline runs types, lint, tests and scans on every pull request, and tests cover permissions and failures.",
      "Secrets and production data are kept out of the assistant's reach, with separate environments, the smallest permissions, and a check of every new dependency.",
      "The evidence includes studies of insecure suggestions and invented packages and reported incidents such as an agent deleting a shared production database, each quoted with its limits.",
    ],
    model: {
      explanation: [
        "Open with the principle, then give rules in three groups: the change, the safety and the process.",
        "Give each rule a reason, not only an order.",
        "Use evidence, and say what each source does not show.",
      ],
      commonMistakes: [
        "Banning AI, or trusting it fully. Both are weak answers.",
        "Quoting a statistic without its date and limits.",
        "Forgetting that the rules must be easy enough that people follow them.",
      ],
      followUps: [
        {
          question: "How do you make sure that people follow the rules?",
          answer: "I automate what I can, so a pull request cannot merge without the pipeline and a review, and I keep the rules short.",
        },
        {
          question: "Would you allow the assistant to run commands?",
          answer: "Only in a sandbox with no secrets and no production access, and I would read what it does, because text it reads can steer it.",
        },
        {
          question: "How do you measure whether it helps?",
          answer: "I would look at review time, the bugs found after release, and how often changes are reverted, not at the number of lines written.",
        },
      ],
      selfCheck: [
        "Did I say a person owns the result?",
        "Did I give rules for the change and for safety?",
        "Did I give evidence with limits?",
        "Did I avoid banning or trusting fully?",
      ],
      spoken:
        "My principle is that the AI writes drafts and a person owns the result. Every change is reviewed by someone who can explain it, changes stay small, and a pipeline runs types, lint, tests and scans on every pull request, with tests for permissions and failures. Secrets and production data stay out of the assistant's reach, with separate environments, the smallest permissions, and a check of every new dependency. The evidence is a 2021 study of insecure suggestions, a 2025 study of invented packages and reported cases such as an agent deleting a shared production database, each with its limits.",
    },
  },
  {
    id: "cw-ai-final-signs",
    partId: "castwise-ai-review",
    group: FINAL_TEST,
    title: "What are the signs of AI-written code that nobody reviewed?",
    level: "intermediate",
    requirements: [
      "You open an unfamiliar repository.",
      "Say what makes you suspect that its AI-written code was never reviewed.",
      "Use signs from real code.",
    ],
    mustHave: [
      "Checks that are done in one place and missing in a similar one, such as the owner check on most routes and not on the manifest route.",
      "One broad try and catch with a raw error message, and the same status for every failure.",
      "Whole request bodies copied into records, secrets in client variables, and Math.random for secrets.",
      "Huge functions that only grew, copy-pasted files, tests that cannot fail or no tests, and heavy packages for one small job.",
    ],
    niceToHave: ["Mention comments that restate the code.", "Mention invented or unused imports and packages."],
    plan: [
      "Inconsistency: one place right, a sibling wrong.",
      "Uniform error handling and leaked messages.",
      "Copy-pasted bodies, secrets and weak randomness.",
      "Growth and weak tests: huge functions, copies, tests that cannot fail, heavy packages.",
    ],
    keyPoints: [
      "Inconsistency is the clearest sign: a check or a pattern that is right in one place and missing in a sibling, such as the owner check on most routes but not the manifest route.",
      "One broad try and catch for every route that sends the raw error message and the same status for every failure.",
      "Whole request bodies copied into records, secrets in client-side variables, and Math.random used for values that grant access.",
      "Huge functions that only grew, copied boilerplate, tests that cannot fail or no tests at all, and heavy packages for one small job.",
    ],
    model: {
      explanation: [
        "Start with inconsistency, because it is the most reliable sign and the easiest to explain.",
        "Group the other signs into error handling, input handling and structure.",
        "Say that the same signs also appear in human code, so they are reasons to look closer, not proof.",
      ],
      commonMistakes: [
        "Saying that long comments or neat code prove that an AI wrote it. Style is not evidence.",
        "Treating the signs as proof, not as a prompt to review.",
        "Listing only security issues.",
      ],
      followUps: [
        {
          question: "How do you tell if code was AI-written?",
          answer: "I do not need to. I look for the weaknesses that fast, unreviewed code has, whoever wrote it, and I review those.",
        },
        {
          question: "What is the quickest check?",
          answer: "Compare sibling routes. When one differs from the others, I read it first.",
        },
        {
          question: "Is neat code a good sign?",
          answer: "Not by itself. AI code is almost always neat. I look at what it does and does not check.",
        },
      ],
      selfCheck: [
        "Did I start with inconsistency?",
        "Did I mention error handling?",
        "Did I mention input handling and secrets?",
        "Did I say they are reasons to look, not proof?",
      ],
      spoken:
        "The clearest sign is inconsistency: a check that is right on most routes and missing on one, like the owner check in CastWise, which most routes have and the manifest route does not. Then I look at error handling, one broad try and catch that sends the raw message and the same status every time. I look at inputs, such as whole request bodies copied into records, secrets in client variables and Math.random for access codes. And I look at structure: huge functions that only grew, copied boilerplate, tests that cannot fail, and heavy packages for a small job. These are reasons to review closely, not proof.",
    },
  },
  {
    id: "cw-ai-final-where-fails",
    partId: "castwise-ai-review",
    group: FINAL_TEST,
    title: "Where does AI-written code fail most, in the front end and in the back end?",
    level: "intermediate",
    requirements: [
      "Compare the two sides.",
      "Name the typical failures of each, with an example from a real project.",
      "Say how you check each one.",
    ],
    mustHave: [
      "Back end: missing authorization on a record, whole bodies copied into records, secrets and weak randomness, races, poor cleanup on delete, and raw error messages.",
      "Front end: effects that leak or loop, state and updater mistakes, missing loading and error states, unsafe HTML or links, and secrets in the bundle.",
      "Give one real example of each side.",
      "Say how you check them: tracing a request and testing as the wrong user for the back end, and turning the network off, throttling, the profiler and keyboard-only use for the front end.",
    ],
    niceToHave: ["Mention that the front end is not trusted anyway, so access control belongs to the server.", "Mention tools that help each side."],
    plan: [
      "The back end failures, grouped.",
      "The front end failures, grouped.",
      "One example from CastWise for each.",
      "How you check each side.",
    ],
    keyPoints: [
      "On the back end the failures are missing authorization on a record, whole request bodies copied into records, secrets and weak randomness, races, poor cleanup on delete and raw error messages.",
      "On the front end the failures are effects that leak or loop, state and updater mistakes, missing loading and error states, unsafe HTML and links, and secrets in the bundle.",
      "In CastWise the manifest route lacked an owner check on the back end, and the pairing countdown called setPhase inside a state updater on the front end.",
      "I check the back end by tracing a request and calling routes as the wrong user, and the front end by turning the network off, throttling, using the profiler and the keyboard only.",
    ],
    model: {
      explanation: [
        "Give two short lists, one for each side, then one example each.",
        "Point out that the browser is not trusted, so the access rules must live on the server.",
        "Finish with how you check, because it shows you do more than list.",
      ],
      commonMistakes: [
        "Saying that front end code does not need review for security. Secrets and unsafe HTML live there.",
        "Giving only generic examples and none from your project.",
        "Forgetting loading and error states on the front end.",
      ],
      followUps: [
        {
          question: "Why do access rules belong to the server?",
          answer: "Because anyone can change what the browser sends or even what it runs. The server is the only place where the rule cannot be skipped.",
        },
        {
          question: "What is the front end problem that surprises people?",
          answer: "Anything with a VITE_ prefix is public. A password there is not a secret.",
        },
        {
          question: "Which side would you review first?",
          answer: "The back end, because a missing check there exposes data. Then the front end, for leaks, states and unsafe content.",
        },
      ],
      selfCheck: [
        "Did I cover both sides?",
        "Did I give an example for each?",
        "Did I say how I check each?",
        "Did I say where access rules belong?",
      ],
      spoken:
        "On the back end, the failures are missing authorization on a record, whole request bodies copied into records, secrets and weak randomness, races, poor cleanup on delete and raw error messages. On the front end they are effects that leak or loop, state and updater mistakes, missing loading and error states, unsafe HTML and links, and secrets in the bundle. In CastWise the manifest route lacked an owner check, and the pairing countdown called setPhase inside a state updater. I check the back end by tracing a request and calling routes as the wrong user, and the front end by turning the network off, throttling, using the profiler and the keyboard.",
    },
  },
  {
    id: "cw-ai-final-review-aloud",
    partId: "castwise-ai-review",
    group: FINAL_TEST,
    title: "Review this function aloud: deleting a content item",
    level: "hard",
    requirements: [
      "An interviewer shows you a route that deletes a content item. It checks that the content exists and that the caller owns it, deletes the document, deletes the uploaded file, and returns 200. Any error returns 500 with the error message.",
      "Review it aloud, as you would in a pull request.",
      "Start with what is good.",
    ],
    mustHave: [
      "Start with what is good: it checks existence and ownership and also removes the stored file.",
      "Say the data point: the content id stays in playlists, and no manifest is pushed to screens that play it.",
      "Say the failure points: a bad id gives a 500 with a raw message, and the order of the two deletes needs a decision.",
      "Offer fixes: clean up or refuse when in use, push manifests, validate the id and send a safe message, and add a test.",
    ],
    niceToHave: ["Say that a 404 for both cases hides that an id exists.", "Say that you would ask for the change in a small pull request."],
    plan: [
      "What is good.",
      "Data: playlists and screens.",
      "Failure: the bad id, the raw message, the order of deletes.",
      "Fixes and a test, in a comment a teammate can act on.",
    ],
    keyPoints: [
      "It checks existence and ownership and also deletes the stored file, which is good.",
      "The content id stays in every playlist that lists it and no manifest is pushed, so screens keep trying to show a deleted file.",
      "A bad id makes Mongoose throw and the route answers 500 with a raw message, and the order of the document and file deletes is a choice that should be decided.",
      "The fixes are to clean up or refuse when the item is in use, push the manifests, validate the id and return a safe message, and add a test.",
    ],
    model: {
      explanation: [
        "Follow the shape of a good comment: where, what, why, how to see it, what to do.",
        "Start with praise that is true, then the highest consequence.",
        "Offer to split the change so that it can be reviewed in parts.",
      ],
      commonMistakes: [
        "Only saying that the owner check is there and that it looks fine.",
        "Missing the effect on playlists and screens, which is a data problem and not a security one.",
        "Giving problems with no fix.",
      ],
      followUps: [
        {
          question: "Which finding is the most serious?",
          answer: "The dangling playlists and the missing manifest push, because they can leave a screen showing a broken item or failing to build its manifest.",
        },
        {
          question: "Which order of deletes would you choose?",
          answer: "I would delete the document first and then the file, and log a failed file delete for a later clean-up, because a missing file is easier to repair than a document that points at nothing. But I would write the choice down.",
        },
        {
          question: "How would you test it?",
          answer: "I would test that another user gets 403 or 404, that a bad id gets a 400, that playlists no longer list the item, and that a manifest is pushed.",
        },
      ],
      selfCheck: [
        "Did I start with what is good?",
        "Did I say the playlists and screens point?",
        "Did I mention the bad id and the raw message?",
        "Did I give fixes and a test?",
      ],
      spoken:
        "This route does good things: it checks that the content exists, checks the owner, and also deletes the uploaded file. My comments are about what it leaves behind. The content id stays in every playlist that lists it, and no manifest is pushed, so a screen keeps trying to show a file that is gone. A bad id makes Mongoose throw and the route answers 500 with the raw message, and the order of the two deletes should be a decision. I would clean up or refuse when it is in use, push the manifests, validate the id, return a safe message, and add a test.",
    },
  },
];
