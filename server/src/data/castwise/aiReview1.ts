// AI-written code review, a course. Part A, the foundations: module 1 (the mindset and the method) and module 2 (reading AI code).
// The examples are short pieces of the real CastWise code (an app whose code an AI assistant wrote and he reviewed and directed).
// Public cases and studies were checked against their sources on 2 December 2026 before they were written here.

import type { CastwiseSection } from "./types";

// ---------------------------------------------------------------------------------------------------------------------------
// 1.1 Why AI-written code needs a reviewer
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_1_1: CastwiseSection = {
  id: "m1-why",
  group: "1. The mindset and the method",
  level: "core",
  heading: "1.1 Why AI-written code needs a reviewer",
  short: "1.1 Why review AI code",
  blocks: [
    {
      type: "p",
      text: "This course teaches one skill: **reviewing code that an AI wrote**. It is a skill that interviewers now ask about, because almost every team uses an AI assistant, and somebody has to decide whether what it wrote is safe to ship. Every lesson has the same shape: the idea, a **short piece of real CastWise code**, a question for you to think about (**try first**), and then the answer, hidden behind a button. Try to answer before you open it. That effort is what builds the skill.",
    },

    { type: "h4", text: "How an AI writes code, in plain words" },
    {
      type: "p",
      text: "An AI coding assistant is a language model. It has read a huge amount of text and code, and it writes the code that is **most likely to come next** for your request. It does not run your program. It does not know your database, your users or your rules unless you tell it. It does not \"know\" when it is right. It produces the answer that looks most like a good answer.",
    },
    {
      type: "list",
      items: [
        "**It looks right when it is wrong.** The code is tidy, consistent and confident, whether it is correct or not. Nothing in its tone tells you which.",
        "**It fills gaps with guesses.** If your request did not say who may call a route, it makes a plausible choice, and the plausible choice is often \"anyone who is signed in\".",
        "**It knows common patterns, not your system.** It does not know that two environments must not share a database, or that a screen's token is a secret.",
        "**It can be out of date.** It may use an old library, an old way of calling it, or a package that does not exist.",
        "**It produces a lot, fast.** More code than you could write in the same time means more code to read. The review does not get shorter just because the writing did.",
      ],
    },

    { type: "h4", text: "What studies and real incidents show" },
    {
      type: "table",
      head: ["Case", "What was found or what happened", "What it teaches"],
      rows: [
        [
          "\"Asleep at the Keyboard?\" (Pearce and others, New York University, 2021; later in Communications of the ACM)",
          "The researchers asked GitHub Copilot to complete 89 scenarios chosen for known security weaknesses, which gave 1,689 programs. About **40 percent** of the programs were vulnerable. This was an early version of the tool, so it is not today's rate",
          "An assistant repeats the weak patterns it learned. Security flaws in its output are normal, and a human check is needed",
        ],
        [
          "\"We Have a Package for You!\" (Spracklen and others, USENIX Security 2025)",
          "The researchers tested 16 code-writing models on 576,000 code samples in Python and JavaScript, and measured how often a model suggests a **package that does not exist**. An attacker can publish a harmful package under such an invented name (\"slopsquatting\"), and the next developer who trusts the suggestion installs it",
          "Check that every package an AI suggests is real, is the right one, and is maintained, before you install it",
        ],
      ],
    },
    {
      type: "note",
      label: "How to talk about studies in an interview",
      text: "Name the source and the year, say what was measured, and say what the study does **not** show. The 40 percent figure belongs to one tool, in 2021, on scenarios chosen to test security. Quoting it as \"AI code is 40 percent insecure today\" would be wrong, and a good interviewer will notice.",
    },

    { type: "h4", text: "What the AI does well (say this first)" },
    {
      type: "p",
      text: "A review is not a verdict that AI is bad. In CastWise, the AI made many sound choices: the access token is kept in memory and the refresh token in an `httpOnly` cookie, passwords are hashed with `bcrypt`, sign-in has a rate limit and a lock, pairing codes and assignments clean themselves up with TTL indexes, every screen route uses a long random token, and the player works offline. Saying what is good first shows that you read the code fairly, and it makes your criticism more believable.",
    },

    { type: "h4", text: "The same code, in your own project" },
    {
      type: "p",
      text: "CastWise runs and its main flows work. Yet reading its code carefully finds problems that no test would find, because nothing in the app fails when they are present. Three examples, which the next lessons teach you to find yourself:",
    },
    {
      type: "list",
      items: [
        "`protect`, the sign-in check, verifies the token but **never looks at the database**, so a deleted user keeps working until the token expires.",
        "`GET /manifest/:deviceId` has **no owner check**, and it also publishes the manifest as a side effect.",
        "Four update routes use `Object.assign(document, req.body)`, so a client can change fields that it should never touch.",
      ],
    },
    {
      type: "p",
      text: "None of these makes the app crash. They are found by **reading with the right questions**, which is exactly what this course trains.",
    },

    { type: "h4", text: "Who is responsible?" },
    {
      type: "p",
      text: "The person who ships the code. When something fails in production, \"the AI wrote it\" is not an answer to a customer, a manager or an interviewer. This is also why the way you describe your own role matters. For CastWise, the true description is: **the AI wrote the code from your instructions; you designed it, directed it, reviewed it, tested it and deployed it**. Say exactly that. For a part you rebuilt yourself from a blank file, you may say so, but only for that part.",
    },

    { type: "h4", text: "Try first" },
    {
      type: "note",
      label: "Question",
      text: "A teammate says: \"The AI wrote this change and all the tests pass, so it is fine.\" Name three things that this does **not** prove.",
    },
    {
      type: "reveal",
      summary: "What does \"the tests pass\" not prove?",
      blocks: [
        {
          type: "list",
          items: [
            "**The tests may not test the risky part.** A test for \"a user can create a playlist\" does not test \"another user cannot read it\". Missing permission checks cause no failing test.",
            "**The tests may share the code's mistake.** If the same AI wrote the code and the tests, a wrong assumption is often built into both, so they agree with each other and are both wrong.",
            "**Passing is not meeting the requirement.** The tests check what someone thought to write down. They say nothing about what was forgotten: a failure case, a very large input, a second request at the same moment.",
            "**Tests do not cover security, dependencies or maintainability.** A hard-coded secret, an invented package or a 900-line function all pass tests.",
          ],
        },
        {
          type: "say",
          text: "Passing tests tell me the paths someone thought of work. They do not tell me about permissions, failures, security or the dependencies, so I still read the change and test those myself.",
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 1.2 The method in seven steps
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_1_2: CastwiseSection = {
  id: "m1-method",
  group: "1. The mindset and the method",
  level: "core",
  heading: "1.2 The method: seven steps you can say in a minute",
  short: "1.2 The seven steps",
  blocks: [
    {
      type: "p",
      text: "A review without a method is a feeling: \"it looks fine\". With a method, you can **say what you did** and a second person can repeat it. Here are seven steps. Remember them by their first words: **Intent, Read, Run, Edges, Access, Failure, Explain**.",
    },
    {
      type: "table",
      head: ["Step", "What you do", "The question to ask"],
      rows: [
        ["1. Intent", "Read the request or the ticket before you read the code", "What was this change supposed to do, and what was it **not** supposed to touch?"],
        ["2. Read", "Read the whole change from top to bottom, then follow the data (lesson 2.1)", "Where does each value come from, and where does it go?"],
        ["3. Run", "Run it. Run the type check and the tests. Try the normal case by hand", "Does it really do what it claims, on my machine?"],
        ["4. Edges", "Try the odd inputs: empty, huge, wrong type, a repeat, two at once, offline, slow", "What happens at the edges, where AI code is weakest?"],
        ["5. Access", "Check who may do this and what comes from outside", "Who is allowed? What does the caller control? What is trusted without a check?"],
        ["6. Failure", "Look at every place something can fail: a network call, a database write, a second step after the first", "What if it fails half way? Is it cleaned up? What does the user see?"],
        ["7. Explain", "Explain the change back, in your own words, and look at the tests and the dependencies", "Could I explain this to someone else? Is any package new, and is it real?"],
      ],
    },
    {
      type: "note",
      label: "The last step is the real test",
      text: "If you cannot explain a piece of code, you cannot own it. Stop and either learn it, ask the AI to explain it and then **check the explanation against the code**, or simplify the code until you can explain it. Never ship what you cannot explain.",
    },

    { type: "h4", text: "A worked example from CastWise: the sign-in check" },
    {
      type: "p",
      text: "This is `protect`, the middleware that runs before every route that needs a signed-in user (chapter 1 of \"How CastWise works\" explains how tokens work). It is real code from the server, unchanged except for the comment.",
    },
    {
      type: "code",
      label: "server/middleware/auth.js",
      text: [
        "export const protect = (req, res, next) => {",
        "  const authHeader = req.headers.authorization;",
        "  if (!authHeader) {",
        '    return res.status(401).json({ message: "Not authorized, no token" });',
        "  }",
        "",
        '  const token = authHeader.split(" ")[1];',
        "  if (!token) {",
        '    return res.status(401).json({ message: "Not authorized, no token" });',
        "  }",
        "",
        "  try {",
        "    const decoded = jwt.verify(token, process.env.JWT_SECRET);",
        "    req.user = decoded; // the payload: { id, role }",
        "    next();",
        "  } catch (error) {",
        '    return res.status(401).json({ message: "Not authorized, invalid token" });',
        "  }",
        "};",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "Use steps 5 (Access) and 6 (Failure). The code verifies the signature and the expiry, and that is correct. **What does it not check?** Find at least two things before you open the answer.",
    },
    {
      type: "reveal",
      summary: "What does `protect` not check?",
      blocks: [
        {
          type: "list",
          items: [
            "**It never looks at the database.** It trusts the token's payload (`id` and `role`). If the user is deleted, or an admin is made a normal user, the old token **still works until it expires** (30 minutes). Step 6 finds it: \"what if the user is gone?\".",
            "**It does not check the word \"Bearer\".** `authHeader.split(\" \")[1]` takes whatever comes after the first space, so `Anything abc.def.ghi` is accepted as long as the token is valid. It is minor, but sloppy.",
            "**`req.user` is the raw token payload.** Every route then trusts `role` from the token. That is fine only while tokens are short and the payload is exactly what the server put in.",
            "**The algorithm is not fixed.** `jwt.verify(token, secret)` with no options accepts the library's default algorithms. Naming the allowed algorithm (`{ algorithms: [\"HS256\"] }`) is the safer habit.",
          ],
        },
        {
          type: "code",
          label: "A safer version",
          text: [
            "export const protect = async (req, res, next) => {",
            '  const [scheme, token] = (req.headers.authorization || "").split(" ");',
            '  if (scheme !== "Bearer" || !token) {',
            '    return res.status(401).json({ message: "Not authorized" });',
            "  }",
            "  try {",
            '    const decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });',
            "    const user = await User.findById(decoded.id).select(\"role\"); // is the user still there?",
            '    if (!user) return res.status(401).json({ message: "Not authorized" });',
            "    req.user = { id: decoded.id, role: user.role }; // the role of NOW, not of the token",
            "    next();",
            "  } catch {",
            '    return res.status(401).json({ message: "Not authorized" });',
            "  }",
            "};",
          ].join("\n"),
        },
        {
          type: "p",
          text: "The fix costs one database read for each request. A smaller option is a very short access token (5 to 10 minutes) or a short cache of \"is this user still active\". Which one to choose is a **trade-off**, and naming the trade-off is part of a good review comment.",
        },
        {
          type: "say",
          text: "The middleware verifies the token's signature and expiry, which is right, but it never checks that the user still exists, so a deleted user or a changed role keeps working until the token expires. I would load the user, or shorten the token, depending on how much a database read per request costs.",
        },
      ],
    },

    { type: "h4", text: "Writing the finding down" },
    {
      type: "p",
      text: "A finding that nobody can act on is wasted. A good review comment has five parts, and fits in a few lines:",
    },
    {
      type: "list",
      items: [
        "**Where:** the file and the function.",
        "**What:** the problem, in one sentence.",
        "**Why it matters:** what can go wrong, for whom.",
        "**How to see it:** the smallest way to reproduce it.",
        "**What to do:** a suggested fix, and the trade-off if there is one.",
      ],
    },

    { type: "h4", text: "The sixty-second version, for an interview" },
    {
      type: "say",
      text: "I review AI-written code in seven steps. First, the intent: what was this change meant to do? Then I read it top to bottom and follow the data. I run it, with the type check and the tests. I try the edges: empty, huge, repeated, two at once. I check access: who may do this, and what comes from outside that is trusted. I check failures: what if it stops half way? Last, I explain it back to myself and check the tests and any new package. If I cannot explain it, I do not ship it.",
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 2.1 Reading AI code: follow the data and find the trust boundaries
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_2_1: CastwiseSection = {
  id: "m2-reading",
  group: "2. Reading AI code",
  level: "core",
  heading: "2.1 Reading AI code: follow the data and find the trust boundaries",
  short: "2.1 Reading AI code",
  blocks: [
    {
      type: "p",
      text: "Step 2 of the method says \"read the change and follow the data\". This lesson shows how. Reading code is not reading it line by line like a story. It is **tracing**: you pick one request and follow it from the moment it enters until it leaves, asking at each step \"who controls this value?\".",
    },

    { type: "h4", text: "The technique in six moves" },
    {
      type: "steps",
      title: "How to read code you did not write",
      items: [
        "**Find the entry points.** For a server, these are the routes (`app.use(...)`, the router files). For a page, the component and its hooks. Everything starts there.",
        "**Pick one request and trace it end to end:** the route, the middleware, the controller, the model, the database, the response. Write down each function it passes through.",
        "**Mark every input and who controls it.** A value can come from the client (the body, the query, the headers, a message), from the token (made by your server), from the database, or from your own configuration. The client is the only one an attacker can change freely.",
        "**Mark every output:** what is written to the database, what is sent to the client, what is published as a message, what is logged.",
        "**Mark the trust boundaries.** A trust boundary is a line where data passes from something you do not control to your code. Everything that crosses it must be **checked** before it is used.",
        "**List what must always be true** (the invariants), such as \"only the owner can change a screen\", and look for **where** each one is enforced. If you cannot find the line of code that enforces it, it is probably not enforced.",
      ],
    },

    { type: "h4", text: "Trust boundaries in CastWise" },
    {
      type: "graph",
      label: "The things on the left can be changed by whoever holds them. Everything that arrives from them must be checked.",
      width: 360,
      height: 230,
      nodes: [
        { id: "browser", label: "Owner's browser", sub: "body, query, headers", x: 76, y: 40, w: 124 },
        { id: "tv", label: "TV page", sub: "MQTT messages", x: 76, y: 120, w: 124 },
        { id: "app", label: "App in a frame", sub: "postMessage", x: 76, y: 200, w: 124 },
        { id: "server", label: "Server", sub: "your code", x: 284, y: 40, w: 124 },
        { id: "broker", label: "Broker", sub: "MQTT", x: 284, y: 120, w: 124 },
        { id: "player", label: "Player page", sub: "your code", x: 284, y: 200, w: 124 },
      ],
      edges: [
        { from: "browser", to: "server", label: "HTTP" },
        { from: "tv", to: "broker", label: "publish" },
        { from: "app", to: "player", label: "message" },
      ],
    },
    {
      type: "p",
      text: "There are three boundaries in CastWise: the **owner's browser to the server** (a request body, a token and a screen's address), the **TV to the broker** (any message on a topic), and the **app frame to the player** (a `postMessage`). A review asks, for each, \"what does the code on the right side assume about what arrives?\".",
    },

    { type: "h4", text: "A worked example: who controls each value?" },
    {
      type: "p",
      text: "This is `createAssignment`, the route that publishes a playlist to a screen (shortened by removing the error answers; the lines shown are the real ones).",
    },
    {
      type: "code",
      label: "server/controllers/assignmentController.js",
      text: [
        "export const createAssignment = async (req, res) => {",
        "  try {",
        "    const device = await Device.findById(req.body.deviceId);",
        "    // ... not found: answer 404",
        "",
        "    const isOwner = device.userId && req.user.id === device.userId.toString();",
        "    // ... not the owner: answer 403",
        "",
        "    const playlist = await Playlist.findById(req.body.playlistId);",
        "    // ... not found: answer 404",
        "    // ... not the owner of the playlist: answer 403",
        "",
        "    const assignment = await Assignment.create(req.body);",
        "    await pushManifest(device._id);",
        "    res.status(201).json(assignment);",
        "  } catch (err) {",
        "    res.status(400).json({ message: err.message });",
        "  }",
        "};",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "Make a small table with one row for each value the function uses: `req.body.deviceId`, `req.body.playlistId`, `req.user.id`, the rest of `req.body`, and `err.message`. For each, write **who controls it** and **what checks it**. Where is the answer \"nothing\"?",
    },
    {
      type: "reveal",
      summary: "Who controls each value, and what checks it?",
      blocks: [
        {
          type: "table",
          head: ["Value", "Who controls it", "What checks it", "Verdict"],
          rows: [
            ["`req.body.deviceId`", "The client", "The owner check on the device", "Safe"],
            ["`req.body.playlistId`", "The client", "The owner check on the playlist", "Safe"],
            ["`req.user.id`", "Your server (it came from the verified token)", "`protect`", "Trusted after `protect`"],
            ["The **rest** of `req.body` (the dates, and **any extra field** someone adds)", "The client", "**Nothing.** `Assignment.create(req.body)` saves it all", "**A gap**"],
            ["`err.message`", "The server or the database", "Nothing; it is sent to the client", "**A leak** (lesson 4.3)"],
          ],
        },
        {
          type: "p",
          text: "The AI checked the two things that the request names clearly (the screen and the playlist) and then trusted **everything else** in the body. That is the typical shape of an AI-written gap: the obvious checks are there, and the quiet ones are not. Two findings come from one table: the unchecked body (module 3) and the raw error text (module 4).",
        },
        {
          type: "say",
          text: "I follow one request from the route to the database and, for each value, I ask who controls it and what checks it. In `createAssignment` the screen and the playlist are checked, but the rest of the body is saved as it comes, so a client can send fields or dates that nothing validates.",
        },
      ],
    },

    { type: "h4", text: "Habits that make reading faster" },
    {
      type: "list",
      items: [
        "**Read the data model first.** The fields of a model tell you what the code can do (chapter 2 of \"How CastWise works\").",
        "**Search for the dangerous words:** `req.body`, `req.query`, `req.params`, `eval`, `innerHTML`, `dangerouslySetInnerHTML`, `exec`, `$where`, `Object.assign`, `process.env`, `Math.random`, `localStorage`. Each one deserves a look.",
        "**Follow errors, not only successes.** Read the `catch` blocks and ask what the user sees and what is left half done.",
        "**Write down questions as you go,** do not stop at each one. Answer them after the first pass.",
        "**Use the tools:** a search across the whole project, \"find all references\", and the `git log` of a file to see why it changed.",
      ],
    },
  ],
};
