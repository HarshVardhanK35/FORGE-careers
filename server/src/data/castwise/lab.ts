// The part "Practice project: the Components Lab": the steps of the project that he builds himself, one page per step. Every step is written
// for a person who has no assistant: the goal, exact commands, an outline with a skeleton that he fills in (never the finished code), a
// "done when" test, a table of likely errors, self-check questions and "Your notes". More steps are added as pages, in the order of
// FORGE/castwise-revisit/files/practice-project-roadmap.md. Plain pages: React, Express, plain JavaScript and HTML; CSS only for placement.

import type { CastwiseBlock, CastwisePart, CastwiseSection } from "./types";

const NOTES_TABLE = (rows: string[][]): CastwiseBlock => ({ type: "table", head: ["Line", "What to write"], rows });

export const LAB_STEP_1: CastwiseSection = {
  id: "lab-step-1",
  group: "Phase 0 and 1: the project and the server",
  level: "core",
  short: "Step 1: the project (S + C)",
  heading: "Step 1: the project, the server and the client",
  blocks: [
    {
      type: "p",
      text: "**Goal:** a folder `components-lab` with a **server** (Express) and a **client** (React with Vite). The server answers `GET /api/health` with `{ \"status\": \"ok\" }`, and the client shows that status on a plain page. This proves that the two sides talk to each other.",
    },
    { type: "p", text: "**You will learn:** how a Node project is set up, what `package.json` holds, an Express route, a React page, and the Vite proxy that connects the two." },
    { type: "p", text: "**Before you start:** run `node -v` (you need Node 22 or later) and `git --version`. Create the folder at `C:\\Users\\kasas\\Desktop\\project\\components-lab`." },
    {
      type: "note",
      label: "One change from the roadmap",
      text: "The route is `/api/health`, not `/health`. Every server route lives under `/api` from the start, as in FORGE, so the client and the proxy stay simple.",
    },

    { type: "h4", text: "Part A: the folder and the repository" },
    {
      type: "steps",
      items: [
        "Open a terminal and run `cd C:\\Users\\kasas\\Desktop\\project`, then `mkdir components-lab`, then `cd components-lab`, then `git init`. `git init` makes the folder a Git repository. Git is yours, so you run it.",
        "Create a file `.gitignore` in `components-lab` with three lines: `node_modules`, `.env` and `dist`. They are never committed: the packages, your secrets and the build output.",
      ],
    },

    { type: "h4", text: "Part B: the server" },
    {
      type: "steps",
      items: [
        "Run `mkdir server`, `cd server`, `npm init -y` and `npm install express`. `npm init -y` creates `package.json`, the file that lists the project's name, scripts and packages. `npm install express` adds Express to it.",
        "Open `server/package.json` and add `\"type\": \"module\"` (it lets you write `import` instead of `require`). Replace the `scripts` part with `\"scripts\": { \"dev\": \"node --watch --env-file=.env index.js\" }`. `--watch` restarts the server when you save a file, and `--env-file=.env` reads your settings from `.env`.",
        "Create `server/.env` with one line, `PORT=4000`, and `server/.env.example` with the same line. `.env` stays private (it is in `.gitignore`); `.env.example` is committed, so a new person knows which settings exist.",
        "Create `server/index.js`. **You write it** from the outline below.",
        "Run `npm run dev` and open `http://localhost:4000/api/health`. You should see `{\"status\":\"ok\"}`. Leave this terminal running.",
      ],
    },
    {
      type: "list",
      items: [
        "**Import** Express.",
        "**Create** the app with `express()`.",
        "**Read** the port from `process.env.PORT`.",
        "**A route:** `app.get(\"/api/health\", handler)`. The handler sends the JSON `{ status: \"ok\" }` (hint: `res.json(...)`).",
        "**Listen** on the port, and print `Server running on port 4000` in the callback.",
      ],
    },
    {
      type: "code",
      label: "The skeleton of server/index.js: fill in the blanks",
      text: 'import ____ from "express";\nconst app = ____();\nconst PORT = process.env.____;\n\napp.get("____", (req, res) => {\n  res.____({ status: "ok" });\n});\n\napp.listen(____, () => console.log("Server running on port " + PORT));',
    },

    { type: "h4", text: "Part C: the client" },
    {
      type: "steps",
      items: [
        "Open a **second** terminal and run `cd C:\\Users\\kasas\\Desktop\\project\\components-lab`, then `npm create vite@latest client -- --template react`. If it asks about an \"experimental\" option, answer No. If it asks to install and start now, answer No: you do it yourself.",
        "Run `cd client` and `npm install`.",
        "**The proxy.** Open `client/vite.config.js` and add a `server` part next to `plugins`: `server: { proxy: { \"/api\": \"http://localhost:4000\" } }`. A proxy forwards every address that starts with `/api` to your server, so the browser talks to one address and you avoid cross-site problems later.",
        "**The page.** Open `client/src/App.jsx` and replace everything with your own version, written from the outline below.",
        "Delete the sample files you no longer need: `client/src/App.css` and the logo imports. In `client/src/index.css`, delete everything. We use no styling for now.",
        "Run `npm run dev`, then open the address it prints (usually `http://localhost:5173`).",
      ],
    },
    {
      type: "list",
      items: [
        "One `useState` named `status`, starting as `\"loading\"`.",
        "One `useEffect` that runs once and calls `fetch(\"/api/health\")`, reads the JSON, and saves `data.status` in `status` (hint: `.then(res => res.json()).then(data => ...)`).",
        "The page shows a heading `Components Lab` and a line `Server status: ` followed by `status`.",
      ],
    },

    { type: "h4", text: "Part D: the README" },
    {
      type: "p",
      text: "Create `README.md` in `components-lab` with four lines: the project name, one sentence about what it is, how to start the server (`cd server`, `npm run dev`) and how to start the client (`cd client`, `npm run dev`).",
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "The server terminal shows `Server running on port 4000`.",
        "`http://localhost:4000/api/health` shows `{\"status\":\"ok\"}`.",
        "The client page shows **Components Lab** and **Server status: ok**.",
        "If you stop the server and reload the page, it does not show `ok`.",
      ],
    },

    { type: "h4", text: "If it fails" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`Cannot use import statement outside a module`", "`\"type\": \"module\"` is missing", "Add it to `server/package.json`."],
        ["`Cannot find package 'express'`", "Wrong folder, or not installed", "Run `npm install express` inside `server`."],
        ["`node: .env: not found`", "`server/.env` is missing", "Create it with `PORT=4000`."],
        ["`EADDRINUSE`", "Port 4000 is in use", "Stop the other server, or change the port in `.env`."],
        ["The page stays on `loading`", "The server is not running, or the proxy is missing", "Start the server, check `vite.config.js`, and restart `npm run dev` in `client`."],
        ["`ECONNREFUSED` in the Vite terminal", "The proxy points to the wrong port", "The port in `vite.config.js` must match `.env`."],
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "What does `package.json` do, and what does `npm install` do with it?",
      blocks: [{ type: "p", text: "`package.json` lists the project's name, scripts and the packages it needs. `npm install` reads that list, downloads the packages into `node_modules` and records exact versions in `package-lock.json`." }],
    },
    {
      type: "reveal",
      summary: "What does the proxy do, and why do we use `/api`?",
      blocks: [{ type: "p", text: "The development server forwards every address that starts with `/api` to the Express server. The browser then talks to one address, so there is no cross-site request to configure. The `/api` prefix tells the proxy which addresses are for the server and which are for the page." }],
    },
    {
      type: "reveal",
      summary: "Why is `.env` in `.gitignore`, but `.env.example` is committed?",
      blocks: [{ type: "p", text: "`.env` holds real settings and secrets, which must never reach Git. `.env.example` lists only the names and harmless sample values, so anyone who clones the project knows which settings to create." }],
    },

    { type: "h4", text: "Your notes for Step 1" },
    { type: "p", text: "Write them after you close this page, on paper or in a `notes` folder, in your own words:" },
    NOTES_TABLE([
      ["1. What", "One sentence each: what `package.json` is, what an Express route is, what `useEffect` does."],
      ["2. Why", "Why `\"type\": \"module\"`; why `node_modules` and `.env` stay out of Git; why a proxy."],
      ["3. Code from memory", "Close this page and rewrite `server/index.js` and `App.jsx` from a blank file. Compare them with your first versions."],
      ["4. A mistake", "One error you hit, and its fix."],
      ["5. Example", "The two addresses you opened and what each showed."],
    ]),
    { type: "say", text: "I set up a Node and Express server and a React client, joined by a development proxy, so that the browser talks to one address." },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/project-setup` and commit with the title `Create the Components Lab with a server and a client`, in the `GIT.md` format. Then tell the assistant, or read the next step.",
    },
  ],
};

export const LAB_STEP_2: CastwiseSection = {
  id: "lab-step-2",
  group: "Phase 0 and 1: the project and the server",
  level: "core",
  short: "Step 2: the database and middleware (S)",
  heading: "Step 2: connect to MongoDB and set up the middleware",
  blocks: [
    {
      type: "p",
      text: "**Goal:** the server connects to MongoDB Atlas with Mongoose and starts listening **only after** the connection works. It also gets its middleware (`helmet`, `cors`, JSON and cookie reading) and one central error handler, so every error answers with a JSON message.",
    },
    {
      type: "p",
      text: "**You will learn:** how a connection string is built, why the order of `app.use` matters, what a middleware is, how Express 5 sends errors to one handler, and how to read the errors that MongoDB and CORS give.",
    },
    { type: "p", text: "**Before you start:** Step 1 works (the health route answers). You need your MongoDB Atlas account from FORGE. Everything in this step is done in the `server` folder." },
    {
      type: "note",
      label: "Never share the connection string",
      text: "The connection string contains the database password. Keep it only in `server/.env`. Do not paste it in a chat, a screenshot, a forum question or Git. If you ever do, change the database user's password in Atlas at once.",
    },

    { type: "h4", text: "Part A: a database and a user in Atlas" },
    {
      type: "steps",
      items: [
        "Sign in to cloud.mongodb.com and open your project (the one that holds your free cluster). You can use the same cluster as FORGE: a database is created when the first data is saved, so the name `components-lab` costs nothing.",
        "**Database Access** (left menu), then **Add New Database User**. Choose \"Password\", username `lab-user`, and click **Autogenerate Secure Password**. Copy the password into a safe place for the next minute.",
        "In the same dialog, open **Database User Privileges** and choose **Specific Privileges**. Add the role `readWrite` on the database `components-lab`. This user can read and write only that database, so a mistake in the Lab can never touch FORGE's data. Click **Add User**.",
        "**Network Access** (left menu), then **Add IP Address**, then **Add Current IP Address**, then Confirm. Atlas refuses every connection from an address that is not on this list. When your internet address changes (a new network, a restart of the router), you must add the new one.",
        "**Database** (left menu), then **Connect** on your cluster, then **Drivers**. Copy the connection string. It looks like `mongodb+srv://lab-user:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority`.",
        "Edit it in a text editor: replace `<password>` with the real password, and insert the database name `components-lab` **between** `.net/` and `?`. Example shape: `mongodb+srv://lab-user:PASSWORD@cluster0.xxxxx.mongodb.net/components-lab?retryWrites=true&w=majority`. Characters such as `@`, `:` or `/` inside a password must be percent-encoded; an autogenerated password has none.",
        "Open `server/.env` and add a second line: `MONGODB_URI=` followed by that string, with no quotes and no spaces. In `server/.env.example` add `MONGODB_URI=` with a placeholder value instead: `mongodb+srv://USER:PASSWORD@HOST/components-lab?retryWrites=true&w=majority`.",
      ],
    },

    { type: "h4", text: "Part B: the packages" },
    {
      type: "p",
      text: "In the `server` folder run `npm install mongoose helmet cors cookie-parser`. Each one has a job: **mongoose** talks to MongoDB, **helmet** adds safe HTTP headers, **cors** says which websites may call your API from a browser, and **cookie-parser** turns the `Cookie` header into `req.cookies`, which sign-in needs in a later step.",
    },

    { type: "h4", text: "Part C: connect, then listen" },
    {
      type: "p",
      text: "**Why the order matters.** If the server starts listening before the database is connected, the first requests arrive and fail. So the rule is: **connect first, and listen only when the connection succeeded**. If the connection fails, the program must stop with an error, not keep running half-broken.",
    },
    {
      type: "steps",
      items: [
        "Create a folder `server/config` and a file `server/config/db.js`. **You write it** from the outline below. It exports one function, `connectDB`.",
        "In `server/index.js`, import `connectDB`, and change the end of the file: call `connectDB()`, and **only in its `.then`** call `app.listen(...)`. Add a `.catch` that prints the error and stops the program.",
        "Save. Watch the terminal: you should see `MongoDB connected`, then `Server running on port 4000`.",
      ],
    },
    {
      type: "list",
      items: [
        "`connectDB` is an `async` function.",
        "Inside, `await mongoose.connect(process.env.MONGODB_URI)`. It returns a promise that is rejected when the connection fails.",
        "After the line, print `MongoDB connected`.",
        "Export the function with `export`.",
        "In `index.js`, the `.catch(error => { ... })` prints the error and calls `process.exit(1)`. `process.exit(1)` ends the program with a failure code; the number 0 would mean success.",
      ],
    },
    {
      type: "code",
      label: "server/config/db.js: fill in the blanks",
      text: 'import ____ from "mongoose";\n\nexport async function ____() {\n  await mongoose.____(process.env.____);\n  console.log("MongoDB connected");\n}',
    },
    {
      type: "code",
      label: "The end of server/index.js: the shape to write",
      text: 'connectDB()\n  .then(() => {\n    app.listen(____, () => console.log("Server running on port " + PORT));\n  })\n  .catch((error) => {\n    console.error("Could not start:", error.message);\n    process.exit(____);\n  });',
    },

    { type: "h4", text: "Part D: the middleware, and why the order matters" },
    {
      type: "p",
      text: "A **middleware** is a function `(req, res, next)` that runs between the request and your route. It can change the request, answer it, or call `next()` to pass it on. Express runs the middleware **in the order of the `app.use` lines**, so an earlier line cannot see what a later line adds.",
    },
    {
      type: "table",
      head: ["Order", "Middleware", "What it does", "What breaks if it is missing or too late"],
      rows: [
        ["1", "`helmet()`", "Adds security headers such as `X-Content-Type-Options` to every answer.", "Nothing breaks; the answers are less safe."],
        ["2", "`cors({ origin, credentials: true })`", "Tells the browser which website may call the API, and allows cookies.", "A browser blocks the call: \"blocked by CORS policy\"."],
        ["3", "`express.json()`", "Reads a JSON body into `req.body`.", "`req.body` is `undefined` in Express 5."],
        ["4", "`cookieParser()`", "Reads the `Cookie` header into `req.cookies`.", "`req.cookies` is `undefined`."],
        ["5", "your routes", "`/api/health` and later `/api/auth`.", "They would run before the middleware above has done its work."],
        ["6", "the not-found handler", "Answers 404 for every address no route matched.", "Unknown addresses show Express's default HTML page."],
        ["7", "the error handler", "Catches every error and answers with JSON.", "Errors show Express's default HTML page, with details."],
      ],
    },
    {
      type: "steps",
      items: [
        "In `server/index.js`, import `helmet`, `cors` and `cookieParser`. Right after `const app = express()`, add the four `app.use(...)` lines in the order of the table (rows 1 to 4).",
        "For `cors`, the option `origin` is `\"http://localhost:5173\"` (your client's address) and `credentials` is `true`. `credentials: true` lets the browser send and receive cookies, which sign-in needs. With `credentials: true` the origin must be one exact address, never ``.*",
        "After your `/api/health` route, add the **not-found handler** (row 6) and then the **error handler** (row 7), in that order, as the last `app.use` lines.",
      ],
    },
    {
      type: "p",
      text: "**The error handler is special:** it has **four** parameters, `(error, req, res, next)`. Express recognises an error handler only by that count of four, even if you never use `next`. With three parameters it is an ordinary middleware and it will never receive errors.",
    },
    {
      type: "list",
      items: [
        "**Not-found handler:** `(req, res)` answers `res.status(404).json({ message: \"Not found\" })`.",
        "**Error handler:** take `error.status` if it exists, otherwise 500. Print the error with `console.error(error)` so that you can see it in the terminal. Answer `res.status(status).json({ message: ... })`. For a 500, send the fixed message `\"Server error\"`, never `error.message`, because that can leak details.",
        "**Express 5 note:** when an `async` route throws or its promise is rejected, Express 5 sends the error to this handler by itself. In Express 4 you needed a `try` and `catch` with `next(error)`.",
      ],
    },
    {
      type: "code",
      label: "The two last handlers: the shape to write",
      text: 'app.use((req, res) => {\n  res.status(____).json({ message: "Not found" });\n});\n\napp.use((error, req, res, next) => {\n  console.error(error);\n  const status = error.status || ____;\n  const message = status === 500 ? "Server error" : error.message;\n  res.status(status).json({ message });\n});',
    },
    {
      type: "note",
      label: "A temporary test route",
      text: "To test the error handler, add this line **before** the not-found handler: `app.get(\"/api/boom\", () => { throw new Error(\"test\"); });`. Check that `/api/boom` answers `{\"message\":\"Server error\"}` and that the terminal prints the error. Then **delete the line**.",
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "The terminal shows `MongoDB connected` and then `Server running on port 4000`, in that order.",
        "`http://localhost:4000/api/health` still shows `{\"status\":\"ok\"}`.",
        "`http://localhost:4000/api/nothing` shows `{\"message\":\"Not found\"}`.",
        "In a terminal, `curl -i http://localhost:4000/api/health` shows headers such as `x-content-type-options: nosniff` (helmet).",
        "`/api/boom` (while the test route exists) shows `{\"message\":\"Server error\"}`.",
        "`curl -i -H \"Origin: http://localhost:5173\" http://localhost:4000/api/health` shows `access-control-allow-origin: http://localhost:5173` and `access-control-allow-credentials: true`, and the same command with `-H \"Origin: http://evil.test\"` still shows `http://localhost:5173`, not `evil.test`: the server always names the one allowed origin, and the browser compares it with the page and blocks the page when they differ.",
        "If you change one character of the password in `.env` and restart, the program prints `Could not start:` with an authentication error and stops, and `/api/health` does not answer.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`MongooseServerSelectionError: Could not connect to any servers in your MongoDB Atlas cluster ... IP that isn't whitelisted`", "Your current internet address is not in Network Access", "Atlas, Network Access, add your current IP address, and wait about a minute."],
        ["`MongoServerError: bad auth : authentication failed`", "A wrong username or password in the string", "Check `lab-user` and the password. Re-create the password in Database Access if unsure, and update `.env`."],
        ["`Error: querySrv ENOTFOUND _mongodb._tcp.<cluster>...`", "The host name is wrong, or your network blocks the DNS lookup", "Copy the string again from Atlas. Try another network (a phone hotspot) to check."],
        ["`The uri parameter to openUri() must be a string, got \"undefined\"`", "`MONGODB_URI` is missing from `.env`, or the file is not read", "Check the name, that `.env` is in `server`, and that the script has `--env-file=.env`."],
        ["`MongoParseError: Invalid scheme` or `Invalid connection string`", "A space, a quote or a missing `mongodb+srv://` in the line", "The line must be `MONGODB_URI=mongodb+srv://...` with no quotes and no spaces."],
        ["`MongoServerError: user is not allowed to do action [find] on [other.collection]`", "The string names another database than `components-lab`", "Put `components-lab` between `.net/` and `?`."],
        ["The browser console says `blocked by CORS policy: No 'Access-Control-Allow-Origin' header`", "`cors` is missing, comes after the routes, or the origin differs from the page's address", "Put `app.use(cors(...))` before the routes, and check the exact address (including the port)."],
        ["`The value of the 'Access-Control-Allow-Origin' header must not be the wildcard '' when the request's credentials mode is 'include'`", "`origin` is `` or `true` with credentials", "Use the exact address."],
        ["`/api/boom` answers an HTML page with `Error: test` and a stack", "The error handler has three parameters, or it is placed before the routes", "It must have four parameters and be the last `app.use`."],
        ["`Cannot set headers after they are sent to the client`", "A handler answers twice (for example `res.json` and then `next()`)", "Answer once, and use `return res.json(...)`."],
        ["`req.body` or `req.cookies` is `undefined`", "`express.json()` or `cookieParser()` is missing or after the route", "Move the `app.use` line above the routes."],
      ],
    },
    {
      type: "h4",
      text: "How to search for an error",
    },
    {
      type: "list",
      items: [
        "Copy the **first line** of the error, without your own file paths or names, and search for it in quotes with the library name, for example: \"MongooseServerSelectionError\" Atlas IP.",
        "Read the **official documentation first** (mongoosejs.com and the Atlas docs), then Stack Overflow answers with many votes. Check the date: an answer from before 2023 may describe Mongoose 5, and Express 4 answers differ from Express 5.",
        "**Never paste your connection string, your password or your IP address** in a question. Replace them with `<password>` and `<cluster>`.",
        "Change **one thing at a time** and test again. If it still fails, write down what you changed.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why do we call `app.listen` only after the database connects?",
      blocks: [{ type: "p", text: "If the server listened first, requests could arrive while there is no database and fail in strange ways. Connecting first, and stopping the program when it fails, makes a broken start visible at once instead of failing later in the middle of a request." }],
    },
    {
      type: "reveal",
      summary: "How does Express know that a function is an error handler?",
      blocks: [{ type: "p", text: "By its four parameters, `(error, req, res, next)`. Express counts them. A function with three parameters is an ordinary middleware and never receives errors." }],
    },
    {
      type: "reveal",
      summary: "Why must the error handler and the not-found handler be the last `app.use` lines?",
      blocks: [{ type: "p", text: "Express runs the middleware in order. The not-found handler answers every request that no earlier route answered, and the error handler catches errors thrown by earlier code. If they came first, they would catch everything before your routes ran." }],
    },
    {
      type: "reveal",
      summary: "Why does `cors` need `credentials: true`, and why can its origin not be `*` then?",
      blocks: [{ type: "p", text: "A browser sends and accepts cookies across origins only when the server allows credentials. For safety the browser then also requires one exact origin, because with `*` any website could use the signed-in user's cookies." }],
    },
    {
      type: "reveal",
      summary: "Why do we send a fixed \"Server error\" message for a 500 and not `error.message`?",
      blocks: [{ type: "p", text: "The message of an unexpected error can reveal paths, queries or settings. The detail goes to your terminal with `console.error`; the client only learns that something failed on the server." }],
    },

    { type: "h4", text: "Your notes for Step 2" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a connection string, a middleware, an error handler, CORS."],
      ["2. Why", "Why connect before listen; why the order of `app.use` matters; why `credentials: true` needs one exact origin; why the error handler has four parameters."],
      ["3. Code from memory", "Close this page and write `db.js` and the `app.use` lines and the two last handlers from a blank file. Compare."],
      ["4. A mistake", "The error you met (or the first one in the table) and exactly how you found its fix."],
      ["5. Example", "The `curl -i` output with helmet's headers and the CORS header, in your own words."],
    ]),
    {
      type: "say",
      text: "The server connects to MongoDB first and starts listening only when the connection works. The middleware runs in order: security headers, CORS with credentials for one exact origin, then body and cookie parsing, then the routes, then one central error handler that never leaks error details.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/database-and-middleware` and commit with the title `Connect to MongoDB and add the middleware and the error handler`, in the `GIT.md` format. Check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_3: CastwiseSection = {
  id: "lab-step-3",
  group: "Phase 0 and 1: the project and the server",
  level: "core",
  short: "Step 3: register and login (S)",
  heading: "Step 3: register and login (S9)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** two routes. `POST /api/auth/register` creates a user with a hashed password, and `POST /api/auth/login` checks the password. A duplicate email answers 409, a wrong email and a wrong password give the **same** 401, and five wrong passwords lock the account for 15 minutes. Tokens come in the next step; here a good login answers with the user's id and email.",
    },
    {
      type: "p",
      text: "**You will learn:** a Mongoose model and schema, why a password is hashed and not encrypted, how a unique index stops duplicates, `select: false`, input validation on the server, and the status codes 400, 401, 409 and 423.",
    },
    { type: "p", text: "**Before you start:** Step 2 works. Everything here is in the `server` folder. Test with Postman (the easiest), or with `curl` in Git Bash." },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["How is the password stored?", "Hashed with `bcrypt`, never as the real password.", "A hash cannot be turned back into the password. If the database leaks, the passwords do not."],
        ["What is `bcrypt`?", "A slow hash with a random salt inside the result.", "Slow makes guessing expensive. The salt makes two equal passwords produce different hashes."],
        ["How do we stop two users with one email?", "A unique index on `email`.", "Checking with `find` first is not enough: two requests at the same moment can both pass the check. The database index is the only real guard."],
        ["What do we tell a wrong login?", "The same 401 and the same message for a wrong email and a wrong password.", "If the messages differ, an attacker learns which emails exist."],
        ["How do we slow down guessing?", "Count failed logins, and lock for 15 minutes after 5.", "It makes a guessing script too slow to be useful."],
        ["What are the password rules?", "At least 8 characters, one number, one uppercase letter.", "The same rules as the client checklist (C1) that you build later. Check them on the server too, because the client can be bypassed."],
      ],
    },
    {
      type: "note",
      label: "bcrypt or bcryptjs?",
      text: "This step uses `bcryptjs`, which is plain JavaScript and installs on Windows without any build tools. `bcrypt` (the native one) does the same job with the same functions, `hash` and `compare`, and is a drop-in replacement. If you want the native one, change the package and the import.",
    },

    { type: "h4", text: "Part B: the packages" },
    {
      type: "p",
      text: "In the `server` folder run `npm install bcryptjs`. Mongoose is already installed.",
    },

    { type: "h4", text: "Part C: the User model" },
    {
      type: "p",
      text: "A **schema** describes the shape of a document, and a **model** is the object that reads and writes the `users` collection. Mongoose gives the collection the plural, lower-case name of the model, so the model `User` uses the collection `users`.",
    },
    {
      type: "steps",
      items: [
        "Create `server/models/User.js`. **You write it** from the outline below.",
        "The fields are: `email` (a string, required, **unique**, lower-case, trimmed), `password` (a string, required, **`select: false`**), `failedAttempts` (a number, default 0) and `lockUntil` (a date, no default).",
        "Add `{ timestamps: true }` as the second argument of the schema, so that Mongoose keeps `createdAt` and `updatedAt`.",
        "Export the model with `mongoose.model(\"User\", userSchema)`.",
      ],
    },
    {
      type: "list",
      items: [
        "**`unique: true`** does not validate anything; it asks MongoDB to build a **unique index**. The index is built when the server starts, so restart the server after you add it. If you test with duplicates already in the collection, the index cannot be built.",
        "**`lowercase: true` and `trim: true`** change the value before it is saved, so `Ana@Mail.com ` and `ana@mail.com` are the same email.",
        "**`select: false`** hides the field from normal queries (`find`, `findOne`). The password is still in the database; you must ask for it with `.select(\"+password\")`. This protects you from sending a hash by accident.",
      ],
    },
    {
      type: "code",
      label: "server/models/User.js: fill in the blanks",
      text: 'import mongoose from "mongoose";\n\nconst userSchema = new mongoose.Schema(\n  {\n    email: { type: ____, required: true, ____: true, lowercase: true, trim: true },\n    password: { type: String, required: true, select: ____ },\n    failedAttempts: { type: Number, default: ____ },\n    lockUntil: { type: Date },\n  },\n  { timestamps: true }\n);\n\nexport default mongoose.model("User", userSchema);',
    },

    { type: "h4", text: "Part D: the register route" },
    {
      type: "p",
      text: "**The order inside the handler** is the whole logic. Write the comments first, then the code under each:",
    },
    {
      type: "steps",
      items: [
        "Read `email` and `password` from `req.body ?? {}`. In Express 5, `req.body` is `undefined` when the request has no JSON body, and reading a field of `undefined` crashes the handler. `?? {}` means: use an empty object when it is `undefined`.",
        "**Check the types.** Both must be strings. If `email` were an object such as `{ \"$gt\": \"\" }`, it could change the meaning of a database query (this attack is called NoSQL injection). Answer 400 with `{ message: \"Email and password are required\" }` otherwise.",
        "**Clean the email:** `const cleanEmail = email.trim().toLowerCase()`. Use `cleanEmail` from here on. Then **check its shape** with a simple test: it contains `@` and a dot after it, for example the pattern `/^\\S+@\\S+\\.\\S+$/`. Answer 400 `{ message: \"Enter a valid email\" }`.",
        "**Check the password rules:** length at least 8, at least one digit (`/\\d/`) and one uppercase letter (`/[A-Z]/`). Answer 400 with a message that names the rule that failed.",
        "**Hash:** `const hash = await bcrypt.hash(password, 10)`. The number 10 is the cost: each step up doubles the time. 10 is a common choice.",
        "**Create:** `await User.create({ email: cleanEmail, password: hash })` inside a `try` block.",
        "**Catch a duplicate:** in the `catch`, if `error.code === 11000`, answer 409 `{ message: \"Email already registered\" }`. Any other error: `throw error` so that the central handler answers.",
        "**Answer 201** with `{ user: { id: user._id, email: user.email } }`. Never send the password or the hash.",
      ],
    },
    {
      type: "note",
      label: "Where the route lives",
      text: "Create `server/routes/auth.js` with `const router = express.Router()` and `export default router`. In `index.js`, import it and add `app.use(\"/api/auth\", authRouter)` **after** `cookieParser()` and **before** the not-found handler. The route inside the file is then just `router.post(\"/register\", ...)`.",
    },
    {
      type: "code",
      label: "server/routes/auth.js, register: the shape to write",
      text: 'import express from "express";\nimport bcrypt from "bcryptjs";\nimport User from "../models/User.js";\n\nconst router = express.Router();\n\nrouter.post("/register", async (req, res) => {\n  const { email, password } = req.body ?? {};\n  // 1. both must be strings\n  // 2. clean the email, then check its shape\n  // 3. the password rules\n  const cleanEmail = email.trim().toLowerCase();\n  const hash = await bcrypt.____(password, 10);\n  try {\n    const user = await User.____({ email: cleanEmail, password: hash });\n    res.status(____).json({ user: { id: user._id, email: user.email } });\n  } catch (error) {\n    if (error.code === ____) return res.status(409).json({ message: "Email already registered" });\n    throw error;\n  }\n});\n\nexport default router;',
    },

    { type: "h4", text: "Part E: the login route" },
    {
      type: "steps",
      items: [
        "Read `email` and `password` from `req.body ?? {}` and type-check them as before (400 when they are not strings).",
        "**Find the user with the password:** `const user = await User.findOne({ email: email.toLowerCase().trim() }).select(\"+password\")`.",
        "**No user:** answer **401** `{ message: \"Invalid email or password\" }`.",
        "**Locked:** if `user.lockUntil` exists and is later than `Date.now()`, answer **423** `{ message: \"Account locked. Try again later\" }`. Do this **before** you compare the password, so a locked account cannot be guessed at all.",
        "**Compare:** `const ok = await bcrypt.compare(password, user.password)`.",
        "**Wrong password:** add 1 to `user.failedAttempts`. If it reached 5, set `user.lockUntil` to now plus 15 minutes (`new Date(Date.now() + 15  60  1000)`) and set `failedAttempts` back to 0. Save the user, and answer the **same 401** and the **same message** as for an unknown email.",
        "**Right password:** set `failedAttempts` to 0 and `lockUntil` to `undefined`, save, and answer 200 with `{ user: { id: user._id, email: user.email } }`.",
      ],
    },
    {
      type: "note",
      label: "A race you should know about",
      text: "Two wrong passwords sent at the same moment can both read `failedAttempts` as 2 and both save 3. The safe way is to let the database count with `User.findOneAndUpdate({ _id: user._id }, { $inc: { failedAttempts: 1 } }, { new: true })`, which is one atomic step. Write the simple version first, then try the atomic one as an exercise. This is the same idea as the refresh-screen limit in CastWise.",
    },

    { type: "h4", text: "Part F: test it" },
    {
      type: "p",
      text: "In Postman create a request: method POST, address `http://localhost:4000/api/auth/register`, Body, **raw**, type **JSON**, and the body `{ \"email\": \"ana@mail.com\", \"password\": \"Password1\" }`. In Git Bash the same request is: `curl -i -X POST http://localhost:4000/api/auth/register -H \"Content-Type: application/json\" -d '{\"email\":\"ana@mail.com\",\"password\":\"Password1\"}'`. In PowerShell `curl` is a different command: use Postman, Git Bash or `curl.exe`.",
    },
    {
      type: "table",
      head: ["Request", "Expected answer"],
      rows: [
        ["Register ana@mail.com with Password1", "201 and `{ user: { id, email } }`"],
        ["Register the same email again", "409 `Email already registered`"],
        ["Register with `Ana@Mail.com ` (capital letters and a space)", "409 as well (it is the same email after lower-case and trim)"],
        ["Register with the password `password1` (no uppercase)", "400 with the rule that failed"],
        ["Register with the password `Pass1` (too short)", "400"],
        ["Register with no body, or without the JSON header", "400 (and no crash)"],
        ["Register with `{ \"email\": { \"$gt\": \"\" }, \"password\": \"Password1\" }`", "400 (the type check)"],
        ["Login with the right password", "200 and `{ user: { id, email } }`"],
        ["Login with a wrong password", "401 `Invalid email or password`"],
        ["Login with an email that does not exist", "401 with **exactly the same** message"],
        ["Login with a wrong password 5 times, then the right one", "The 6th request answers 423, even with the right password"],
      ],
    },
    {
      type: "list",
      items: [
        "**See the hash.** In Atlas, Database, Browse Collections, the `components-lab` database, the `users` collection: the `password` value starts with `$2b$10$` (older versions write `$2a$`) and is 60 characters long. `select: false` hides it only from your queries, not from the database.",
        "**To unlock a test user,** edit the document in Atlas: delete `lockUntil` and set `failedAttempts` to 0, or register a different email.",
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table above gives the answer shown.",
        "The `users` collection has one document per email, with a hash and no readable password.",
        "No answer ever contains `password`.",
        "After you restart the server, the unique index is still there (Atlas, the `users` collection, Indexes shows `email_1`).",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`TypeError: Cannot destructure property 'email' of 'req.body' as it is undefined`", "The request has no JSON body or no `Content-Type: application/json` header, so `express.json()` left `req.body` undefined (Express 5)", "In Postman choose Body, raw, JSON. Also check that `express.json()` is above the routes."],
        ["`Error: Illegal arguments: undefined, number` from bcrypt", "`password` is `undefined`, so `bcrypt.hash` got nothing", "Check the key name in the body (`password`) and add the type check before hashing."],
        ["`Error: Illegal arguments: string, undefined` from `compare`", "The user came without the password because of `select: false`", "Add `.select(\"+password\")` to the `findOne` of the login."],
        ["`MongoServerError: E11000 duplicate key error collection: components-lab.users index: email_1 dup key`", "A second user with the same email (this is expected)", "Catch `error.code === 11000` and answer 409."],
        ["Two users with one email were created", "The unique index does not exist (the model was changed after the collection existed, or the index build failed)", "In Atlas, Indexes of `users`: if `email_1` is missing, delete the duplicates and restart the server."],
        ["`ValidationError: User validation failed: email: Path email is required.`", "A required field was missing at `User.create`", "Answer 400, or check the body earlier."],
        ["`Cannot find module '/.../models/User.js'` or `ERR_MODULE_NOT_FOUND`", "In ES modules the import path needs the **file extension**", "Write `import User from \"../models/User.js\"` with `.js`."],
        ["`SyntaxError: The requested module ... does not provide an export named 'default'`", "The file uses `export const` but you import it as default (or the reverse)", "Match `export default` with `import X from`, and `export const` with `import { X } from`."],
        ["Login always answers 401, even with the right password", "You compared the password with the plain value instead of the hash, or you hashed it twice", "Hash once in register, and use `bcrypt.compare(plain, hash)` in login."],
        ["The user is locked and a test never passes", "You tested the lock with the same email", "Edit the document in Atlas as described above, or use another email."],
        ["`Cannot set headers after they are sent to the client`", "A handler answered twice (for example `res.status(401).json(...)` and then code that continues)", "Put `return` before every `res...json` that ends the handler."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** search the error with the package name, for example `bcryptjs \"Illegal arguments: undefined\"` or `mongoose E11000 duplicate key`. The Mongoose guides on validation and indexes explain `unique` clearly.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why do we hash a password and not encrypt it?",
      blocks: [{ type: "p", text: "Encryption can be reversed with a key, and a stolen key gives every password. A hash cannot be reversed: to check a login you hash the typed password and compare the two hashes. `bcrypt` is slow on purpose and adds a random salt, so guessing is expensive and equal passwords have different hashes." }],
    },
    {
      type: "reveal",
      summary: "Why is a unique index better than checking with `find` before `create`?",
      blocks: [{ type: "p", text: "Two requests can run at the same moment, both find no user, and both create one. The unique index lives in the database and applies to every write, so only one succeeds and the other gets error 11000." }],
    },
    {
      type: "reveal",
      summary: "Why do a wrong email and a wrong password give the same 401 message?",
      blocks: [{ type: "p", text: "Different messages would tell an attacker which emails have an account. The same message and status give no information. (A very careful system also makes the two cases take about the same time.)" }],
    },
    {
      type: "reveal",
      summary: "What does `select: false` do, and what do you need to read the field?",
      blocks: [{ type: "p", text: "It removes the field from query results by default, so a hash is never sent by accident. You ask for it only where you need it, with `.select(\"+password\")`, as in the login." }],
    },
    {
      type: "reveal",
      summary: "Why do we check the lock before comparing the password?",
      blocks: [{ type: "p", text: "If a locked account still compared passwords, an attacker could keep guessing during the lock and learn when the right one arrives. Checking the lock first makes the lock real." }],
    },

    { type: "h4", text: "Your notes for Step 3" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a schema, a model, a hash, a salt, a unique index, status 409, status 423."],
      ["2. Why", "Why hash, why the same 401 message, why the lock is checked first, why the index and not `find`."],
      ["3. Code from memory", "Close this page and write `User.js`, then the register route, then the login route from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "One request and its answer for each of: 201, 409, 400, 401, 423."],
    ]),
    {
      type: "say",
      text: "I store only a bcrypt hash of the password. A unique index on the email stops duplicates even for simultaneous requests. A wrong email and a wrong password give the same 401, and five wrong passwords lock the account for fifteen minutes.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/register-and-login` and commit with the title `Add register and login with hashed passwords and a lock`, in the `GIT.md` format. Check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_4: CastwiseSection = {
  id: "lab-step-4",
  group: "Phase 0 and 1: the project and the server",
  level: "core",
  short: "Step 4: tokens and the refresh cookie (S)",
  heading: "Step 4: the access token and the refresh cookie (S10)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** after a good login the server gives two tokens. A short **access token** (30 minutes) comes in the response body, and a long **refresh token** (1 day) is set in an `httpOnly` cookie. Two new routes use them: `POST /api/auth/refresh` gives a new access token when the old one has expired, and `POST /api/auth/logout` clears the cookie. Version A is the simple one, as in CastWise. At the end, version B stores and rotates the refresh token, which fixes the main weakness of A.",
    },
    {
      type: "p",
      text: "**You will learn:** what a JWT is made of, why there are two tokens and two secrets, what each cookie flag does, how a silent refresh works, and why a refresh token that the server does not store cannot be cancelled.",
    },
    { type: "p", text: "**Before you start:** Step 3 works (register and login). Everything here is in the `server` folder, and you test with Postman or `curl`." },

    { type: "h4", text: "Part A: why two tokens" },
    {
      type: "table",
      head: ["", "Access token", "Refresh token"],
      rows: [
        ["Lives for", "30 minutes", "1 day"],
        ["Travels in", "The response body. The client keeps it in memory and sends it in the `Authorization` header.", "An `httpOnly` cookie. JavaScript on the page cannot read it, and the browser sends it by itself."],
        ["Used for", "Every request to a protected route (next step).", "Only to get a new access token."],
        ["Signed with", "`JWT_ACCESS_SECRET`", "`REFRESH_TOKEN_SECRET` (a different secret)"],
        ["If it is stolen", "Useful for at most 30 minutes.", "Useful for up to a day. That is why it is hidden from JavaScript."],
      ],
    },
    {
      type: "p",
      text: "**The idea:** a token that lives a short time limits the damage if it leaks, but a user cannot log in again every 30 minutes. So a second, longer token, kept where scripts cannot read it, asks the server for a new short token. The client does this silently, which is why it is called a silent refresh. A **JWT** (JSON Web Token) is three parts joined by dots: a header, a payload (the claims, such as the user's id and the expiry time) and a signature. The payload is only encoded, not secret: anyone can read it. The **signature** proves that the server made it and that nobody changed it.",
    },
    {
      type: "note",
      label: "Never put a secret in a token",
      text: "Anybody who holds a token can decode its payload. Put only the user's id and role in it, never a password, a hash or an email you do not need.",
    },

    { type: "h4", text: "Part B: the packages and the secrets" },
    {
      type: "steps",
      items: [
        "In the `server` folder run `npm install jsonwebtoken`. `cookie-parser` is already installed from step 2.",
        "Create two long random secrets. In a terminal run `node -e \"console.log(require('crypto').randomBytes(48).toString('hex'))\"` twice. Each prints 96 characters.",
        "Add them to `server/.env` as `JWT_ACCESS_SECRET=` and `REFRESH_TOKEN_SECRET=` followed by the two different values, with no quotes. In `server/.env.example` add the same two names with the text `change-me-to-a-long-random-value`.",
        "Add a field to the User model: `role: { type: String, enum: [\"user\", \"admin\"], default: \"user\" }`. The next step uses it. Existing users get the default when they are read.",
      ],
    },
    {
      type: "note",
      label: "Why two different secrets",
      text: "If both tokens used one secret, a refresh token could be accepted as an access token, because both would verify. Different secrets make each token valid only where it belongs. You will test this below.",
    },

    { type: "h4", text: "Part C: a small file for the tokens" },
    {
      type: "p",
      text: "Create `server/utils/tokens.js`. It holds the two signing functions so that no route repeats them. **You write it** from the outline.",
    },
    {
      type: "list",
      items: [
        "At the top, check that both secrets exist, and `throw new Error(\"JWT secrets are missing\")` if one does not. A clear message at start-up is better than a strange one later.",
        "`signAccessToken(user)` returns `jwt.sign({ id: user._id, role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: \"30m\" })`.",
        "`signRefreshToken(user)` returns `jwt.sign({ id: user._id }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: \"1d\" })`.",
        "Export a `refreshCookieOptions` object (you will use it three times, so it is written once): `httpOnly: true`, `sameSite: \"strict\"`, `secure: process.env.NODE_ENV === \"production\"`, `path: \"/api/auth\"`.",
      ],
    },
    {
      type: "code",
      label: "server/utils/tokens.js: fill in the blanks",
      text: 'import ____ from "jsonwebtoken";\n\nif (!process.env.JWT_ACCESS_SECRET || !process.env.REFRESH_TOKEN_SECRET) {\n  throw new Error("JWT secrets are missing");\n}\n\nexport function signAccessToken(user) {\n  return jwt.sign({ id: user._id, role: user.role }, process.env.____, { expiresIn: "____" });\n}\n\nexport function signRefreshToken(user) {\n  return jwt.sign({ id: user._id }, process.env.____, { expiresIn: "1d" });\n}\n\nexport const refreshCookieOptions = {\n  httpOnly: ____,\n  sameSite: "____",\n  secure: process.env.NODE_ENV === "production",\n  path: "/api/auth",\n};',
    },
    {
      type: "table",
      head: ["Cookie option", "What it does", "What happens without it"],
      rows: [
        ["`httpOnly: true`", "JavaScript on the page cannot read the cookie.", "A script injected into the page could steal the refresh token."],
        ["`sameSite: \"strict\"`", "The browser sends the cookie only for requests that start on your own site.", "Another website could make the browser send the cookie to your server (a cross-site request)."],
        ["`secure` in production", "The browser sends the cookie only over HTTPS.", "The cookie could travel in clear text. It is off in development because you use plain `http://localhost`."],
        ["`path: \"/api/auth\"`", "The browser sends the cookie only to addresses that start with `/api/auth`.", "The long-lived token would travel with every API call, which is more exposure than needed."],
        ["`maxAge`", "How long the browser keeps the cookie (in milliseconds). Set it when you set the cookie: one day is `24  60  60 * 1000`.", "The cookie would disappear when the browser closes (a session cookie)."],
      ],
    },

    { type: "h4", text: "Part D: login gives both tokens" },
    {
      type: "steps",
      items: [
        "In `routes/auth.js` import `signAccessToken`, `signRefreshToken` and `refreshCookieOptions` from `../utils/tokens.js`.",
        "In the login route, after the right password and the reset of the failed attempts, create `const refreshToken = signRefreshToken(user)`.",
        "Set the cookie: `res.cookie(\"refreshToken\", refreshToken, { ...refreshCookieOptions, maxAge: 24  60  60 * 1000 })`. The three dots copy the options of the shared object and then add `maxAge`.",
        "Answer with the access token and the user: `res.json({ accessToken: signAccessToken(user), user: { id: user._id, email: user.email } })`.",
        "Test: login in Postman. The body has `accessToken`, and in Postman, under the response, the **Cookies** tab shows `refreshToken` with `HttpOnly` and the path `/api/auth`. In `curl` add `-i` to see the `Set-Cookie` header.",
      ],
    },
    {
      type: "p",
      text: "**Read your own token.** Copy the access token and run `node -e \"console.log(JSON.parse(Buffer.from(process.argv[1].split('.')[1], 'base64url')))\" PASTE_TOKEN_HERE`. You should see `id`, `role`, `iat` (issued at) and `exp` (expires at). `exp` minus `iat` is 1800 seconds, which is 30 minutes. Decode it on your own machine: do not paste real tokens into a website.",
    },

    { type: "h4", text: "Part E: the refresh route" },
    {
      type: "steps",
      items: [
        "`router.post(\"/refresh\", ...)`. Read the token with `const token = req.cookies?.refreshToken`. The `?.` avoids a crash if `req.cookies` is missing.",
        "**No token:** answer 401 `{ message: \"No refresh token\" }`.",
        "**Verify it** in a `try` and `catch`: `const payload = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET)`. `verify` throws when the token is wrong, tampered, signed with another secret or expired. In the `catch`, answer 401 `{ message: \"Invalid refresh token\" }`. Do not tell the client which of the four reasons it was.",
        "**Check the user still exists:** `const user = await User.findById(payload.id)`. If there is none (the account was deleted), answer the same 401.",
        "**Answer** `{ accessToken: signAccessToken(user) }`.",
      ],
    },
    {
      type: "code",
      label: "The refresh route: the shape to write",
      text: 'router.post("/refresh", async (req, res) => {\n  const token = req.cookies?.____;\n  if (!token) return res.status(401).json({ message: "No refresh token" });\n\n  let payload;\n  try {\n    payload = jwt.____(token, process.env.REFRESH_TOKEN_SECRET);\n  } catch (error) {\n    return res.status(____).json({ message: "Invalid refresh token" });\n  }\n\n  const user = await User.findById(payload.____);\n  if (!user) return res.status(401).json({ message: "Invalid refresh token" });\n\n  res.json({ accessToken: signAccessToken(user) });\n});',
    },

    { type: "h4", text: "Part F: the logout route" },
    {
      type: "p",
      text: "`router.post(\"/logout\", ...)` calls `res.clearCookie(\"refreshToken\", refreshCookieOptions)` and answers `{ message: \"Logged out\" }`. The options must **match** the ones used to set the cookie (the same `path`), otherwise the browser treats it as a different cookie and keeps the old one. Add `import jwt from \"jsonwebtoken\"` at the top of `routes/auth.js` for the refresh route.",
    },

    { type: "h4", text: "Part G: test version A" },
    {
      type: "table",
      head: ["Request", "Expected answer"],
      rows: [
        ["Login with a right email and password", "200, `accessToken` in the body, `refreshToken` cookie with `HttpOnly` and `Path=/api/auth`"],
        ["POST `/api/auth/refresh` with the cookie (Postman sends it by itself)", "200 and a new `accessToken`"],
        ["POST `/api/auth/refresh` with the cookie deleted (Postman, Cookies, delete it)", "401 `No refresh token`"],
        ["POST `/api/auth/refresh` with a few letters of the cookie value changed", "401 `Invalid refresh token`"],
        ["POST `/api/auth/refresh` with the access token pasted as the cookie value", "401 (different secrets)"],
        ["POST `/api/auth/logout`", "200, and the cookie is cleared (Postman, Cookies, it is gone)"],
        ["POST `/api/auth/refresh` after the logout (the cookie is gone)", "401 `No refresh token`"],
        ["Temporarily set the refresh `expiresIn` to `\"10s\"`, login, wait 11 seconds, refresh", "401 (the token has expired; print `error.name` in the `catch` and you will see `TokenExpiredError`)"],
      ],
    },
    {
      type: "note",
      label: "Now see the weakness of version A",
      text: "Login, copy the cookie value, then log out. Put the **old** value back in the cookie (Postman lets you add a cookie by hand) and call refresh: it answers **200** and gives a new access token. Logout cleared the cookie in the browser, but the server never remembered the token, so a stolen copy still works until it expires after one day. Version B fixes this.",
    },
    {
      type: "p",
      text: "With `curl`, a cookie jar does what Postman does: `curl -i -c jar.txt -X POST http://localhost:4000/api/auth/login -H \"Content-Type: application/json\" -d '{\"email\":\"ana@mail.com\",\"password\":\"Password1\"}'` saves the cookie, and `curl -i -b jar.txt -X POST http://localhost:4000/api/auth/refresh` sends it. In PowerShell use `curl.exe`.",
    },

    { type: "h4", text: "Part H (extension): version B, store and rotate the refresh token" },
    {
      type: "p",
      text: "**The idea.** The server keeps a **hash** of the refresh token it last gave the user. A refresh is accepted only if the presented token matches that hash, and each refresh gives a **new** refresh token and stores the new hash. So an old token stops working the moment it is used, and logout can end the session for real. This is called **rotation**.",
    },
    {
      type: "table",
      head: ["Question", "The answer used here"],
      rows: [
        ["Why store a hash and not the token?", "If the database leaks, the stored values cannot be used as tokens, just like a password hash."],
        ["Why a fast `sha256` here, and not `bcrypt` as for passwords?", "A refresh token is long and random, so it cannot be guessed. `bcrypt` is slow on purpose to protect weak, human-chosen passwords. A fast hash is enough here."],
        ["Why does each token need a random id (`jwtid`)?", "Two tokens signed with the same payload in the same second are **identical**, so the new token would equal the old one and rotation would do nothing. A random `jwtid` makes every token unique. (This was checked by running it.)"],
        ["What if the user has two tabs?", "Two refreshes at the same moment: the first wins and the second fails, because its token was already replaced. Real systems allow a short grace period. FORGE uses 30 seconds. You can leave it out here."],
      ],
    },
    {
      type: "steps",
      items: [
        "In the User model add `refreshTokenHash: { type: String, select: false }`. It is hidden from normal queries, like the password.",
        "In `utils/tokens.js` add `hashToken(token)` that returns `crypto.createHash(\"sha256\").update(token).digest(\"hex\")` (import `crypto` from `\"crypto\"`), and add `jwtid: crypto.randomUUID()` to the options of `signRefreshToken`.",
        "**Login:** after `signRefreshToken(user)`, set `user.refreshTokenHash = hashToken(refreshToken)` and `await user.save()`.",
        "**Refresh:** load the user with `.select(\"+refreshTokenHash\")`. If `user.refreshTokenHash !== hashToken(token)`, answer 401. Otherwise create a new refresh token, store its hash, set the new cookie, and answer with the new access token.",
        "**Logout:** if there is a cookie, verify it in a `try`, and remove the hash with `User.updateOne({ _id: payload.id }, { $unset: { refreshTokenHash: 1 } })`. Then clear the cookie. The `try` and `catch` keep logout working even when the cookie is already invalid.",
      ],
    },
    {
      type: "table",
      head: ["Test", "Expected with version B"],
      rows: [
        ["Login, then refresh with the cookie", "200, and the answer sets a **new** `refreshToken` cookie"],
        ["Refresh again with the **old** cookie value", "401 (before: version A gave 200)"],
        ["Log out, then refresh with the cookie that was valid before the logout", "401 (before: version A gave 200)"],
        ["In Atlas, the user's document", "has `refreshTokenHash` (64 hexadecimal characters) after login, and no such field after logout"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the version A table (Part G) gives the answer shown, and the old cookie still works after logout (that is the weakness).",
        "With version B, the old cookie fails after a refresh and after a logout, and the user's document holds the hash and loses it at logout.",
        "The access token decodes to `id`, `role`, `iat` and `exp`, and `exp` minus `iat` is 1800 seconds.",
        "`.env` is not in Git, and no token or secret appears in your code.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`Error: JWT secrets are missing` when the server starts", "A secret is missing from `.env`, or the names differ", "Check `JWT_ACCESS_SECRET` and `REFRESH_TOKEN_SECRET` in `server/.env`, and restart."],
        ["`Error: secretOrPrivateKey must have a value`", "`jwt.sign` got `undefined` as the secret (a misspelt `process.env` name)", "Print `process.env.JWT_ACCESS_SECRET`. The name must match exactly."],
        ["`JsonWebTokenError: jwt malformed`", "The value is not a token (an empty string, a cut-off value, or `Bearer ` left in)", "Check what you pass to `verify`."],
        ["`JsonWebTokenError: invalid signature`", "The token was signed with a different secret, or it was changed", "Use the matching secret for each token."],
        ["`TokenExpiredError: jwt expired`", "The token's time is over", "Expected after 30 minutes or 1 day: ask for a new one with the refresh route."],
        ["`TypeError: Cannot read properties of undefined (reading 'refreshToken')`", "`req.cookies` is `undefined`: `cookieParser()` is missing, or it comes after the route", "Put `app.use(cookieParser())` above the routes, and use `req.cookies?.refreshToken`."],
        ["The cookie is not saved in Postman or the browser", "`secure: true` on plain `http`, or the answer was a 4xx or 5xx", "Check the `Set-Cookie` line in the response. In development `secure` must be false."],
        ["The cookie is saved but refresh says `No refresh token`", "The `path` or the address does not match: the cookie is for `/api/auth` and you called another path or host", "Call exactly `/api/auth/refresh` on the same host, and keep `localhost` and `127.0.0.1` apart (they are different sites for cookies)."],
        ["Logout does not remove the cookie", "`clearCookie` was called without the same `path` and options", "Pass `refreshCookieOptions` to `clearCookie`."],
        ["Version B: refresh always answers 401", "The hash was compared with a token from before the rotation, or `.select(\"+refreshTokenHash\")` is missing", "Add the `select`, and use the cookie from the last answer."],
        ["Version B: the new token equals the old one", "No `jwtid`, and both were signed in the same second", "Add `jwtid: crypto.randomUUID()`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** copy the error name and the first words, for example `jsonwebtoken \"invalid signature\"` or `express res.cookie path clearCookie`. The jsonwebtoken documentation on GitHub lists every error name, and the Express documentation of `res.cookie` explains each cookie option.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why do we use two tokens and not one long-lived token?",
      blocks: [{ type: "p", text: "A long-lived token that travels with every request is dangerous if it leaks. The short access token limits the damage, and the long refresh token, hidden in an httpOnly cookie and sent only to the refresh route, lets the user stay signed in." }],
    },
    {
      type: "reveal",
      summary: "Can a client read what is inside a JWT? Is that a problem?",
      blocks: [{ type: "p", text: "Yes, the payload is only base64 encoded, so anyone can read it. It is not a problem as long as nothing secret is in it. The signature stops anyone from changing it." }],
    },
    {
      type: "reveal",
      summary: "What do `httpOnly`, `sameSite: strict`, `secure` and `path` each protect against?",
      blocks: [{ type: "p", text: "`httpOnly` stops scripts from reading the cookie, so a cross-site scripting bug cannot steal it. `sameSite` strict stops other websites from making the browser send it. `secure` keeps it off plain HTTP. `path` sends it only to the auth routes, so it is exposed less." }],
    },
    {
      type: "reveal",
      summary: "In version A, logout clears the cookie. Why can a stolen token still work?",
      blocks: [{ type: "p", text: "Because the server stores nothing. It only checks the signature and the expiry, so any copy of the token that has not expired is valid. Clearing the cookie removes only the browser's copy." }],
    },
    {
      type: "reveal",
      summary: "What does rotation add, and why does each token need a `jwtid`?",
      blocks: [{ type: "p", text: "Rotation stores a hash of the latest refresh token and replaces it on every refresh, so an old or stolen token fails and logout really ends the session. Without a random `jwtid`, two tokens signed in the same second with the same payload are identical, so the new token would not differ from the old one." }],
    },

    { type: "h4", text: "Your notes for Step 4" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a JWT, an access token, a refresh token, a silent refresh, rotation."],
      ["2. Why", "Why two tokens and two secrets; why `httpOnly`, `sameSite`, `secure` and `path`; why the refresh token must be stored to be cancelled."],
      ["3. Code from memory", "Close this page and write `tokens.js`, the changed login, the refresh and the logout routes from a blank file. Compare."],
      ["4. A mistake", "The error you met (or one from the table) and how you found its fix."],
      ["5. Example", "The `Set-Cookie` header from your login, with the token hidden, and what each part means."],
    ]),
    {
      type: "say",
      text: "After a login the server returns a short access token in the body and sets a long refresh token in an httpOnly, same-site cookie. When the access token expires, the client calls the refresh route, which verifies the cookie and issues a new access token. I store a hash of the refresh token and rotate it on every use, so an old or stolen token stops working and logout really ends the session.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/tokens-and-refresh` and commit with the title `Add the access token, the refresh cookie and logout`, in the `GIT.md` format. Check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_5: CastwiseSection = {
  id: "lab-step-5",
  group: "Phase 0 and 1: the project and the server",
  level: "core",
  short: "Step 5: the auth middleware (S)",
  heading: "Step 5: the auth middleware and the protected route (S1)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** two middleware functions and one protected route. `protect` checks the access token on a request and puts the user on `req.user`. `requireAdmin` lets only admins through. `GET /api/auth/me` is the first route that needs a login. Version A reads only the token, as in CastWise. At the end, version B also reads the user from the database, which fixes the weakness of A.",
    },
    {
      type: "p",
      text: "**You will learn:** how a middleware chain works, where a token is carried (the `Authorization` header), why \"who are you\" (401) and \"may you do this\" (403) are different answers, how to tell an expired token from a bad one, and what a token cannot tell you.",
    },
    { type: "p", text: "**Before you start:** Step 4 works (login gives an access token). Everything here is in the `server` folder. You test with Postman or `curl`." },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["Where does the client send the token?", "In the header `Authorization: Bearer <token>`.", "It is the standard place, and it is not stored in a cookie, so other websites cannot make the browser send it."],
        ["What does `protect` do?", "Reads the header, verifies the token, and puts the user's id and role on `req.user`.", "Every later handler can then trust `req.user` and never read the header again."],
        ["What does `requireAdmin` do?", "Checks `req.user.role` and answers 403 when it is not `admin`.", "It runs after `protect`, so it can rely on `req.user`."],
        ["401 or 403?", "401: we do not know who you are (no token, bad token, expired). 403: we know who you are, and you may not do this.", "The client reacts differently: a 401 means refresh or sign in again, a 403 means stop."],
        ["How does the client know that a token expired?", "The message is `Token expired` for an expired token and `Invalid token` for any other bad one.", "On `Token expired` the client calls the refresh route and repeats the request. CastWise gives one message for both, which makes this harder."],
      ],
    },
    {
      type: "p",
      text: "**A middleware chain.** You can give a route several functions: `router.get(\"/me\", protect, handler)`. Express runs them in order. Each one either **answers** (and the chain stops) or calls `next()` (and the next one runs). That is why `requireAdmin` can come after `protect`: if `protect` answered 401, `requireAdmin` never runs.",
    },

    { type: "h4", text: "Part B: the protect middleware" },
    {
      type: "steps",
      items: [
        "Create `server/middleware/auth.js`. It exports two functions, `protect` and `requireAdmin`. **You write them** from the outline.",
        "**Read the header:** `const header = req.headers.authorization`. If it is missing, or it does not start with `\"Bearer \"` (with the space), answer 401 `{ message: \"No token\" }`.",
        "**Cut the token out:** `const token = header.slice(7)`. The word `Bearer ` has seven characters, so the token starts at position 7.",
        "**Verify it:** `const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET)` inside a `try`. If it throws, check `error.name`: when it is `\"TokenExpiredError\"` answer 401 `{ message: \"Token expired\" }`, for anything else answer 401 `{ message: \"Invalid token\" }`.",
        "**Keep the user:** `req.user = { id: payload.id, role: payload.role }`, then call `next()`.",
      ],
    },
    {
      type: "code",
      label: "server/middleware/auth.js, protect: fill in the blanks",
      text: 'import jwt from "jsonwebtoken";\n\nexport function protect(req, res, next) {\n  const header = req.headers.____;\n  if (!header || !header.startsWith("____ ")) {\n    return res.status(____).json({ message: "No token" });\n  }\n  const token = header.slice(____);\n\n  let payload;\n  try {\n    payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);\n  } catch (error) {\n    const message = error.name === "____" ? "Token expired" : "Invalid token";\n    return res.status(401).json({ message });\n  }\n\n  req.user = { id: payload.id, role: payload.role };\n  next();\n}',
    },
    {
      type: "note",
      label: "Why `return` before every answer",
      text: "`return res.status(401).json(...)` ends the function. Without `return`, the code would continue and reach `next()`, and the request would be answered twice (the error `Cannot set headers after they are sent to the client`).",
    },

    { type: "h4", text: "Part C: the requireAdmin middleware" },
    {
      type: "p",
      text: "A second function in the same file. If `req.user?.role` is not `\"admin\"`, answer 403 `{ message: \"Admin only\" }` and return. Otherwise call `next()`. The `?.` stops a crash if `protect` did not run before it.",
    },
    {
      type: "code",
      label: "requireAdmin: fill in the blanks",
      text: 'export function requireAdmin(req, res, next) {\n  if (req.user?.role !== "____") {\n    return res.status(____).json({ message: "Admin only" });\n  }\n  next();\n}',
    },

    { type: "h4", text: "Part D: the protected route" },
    {
      type: "steps",
      items: [
        "In `routes/auth.js` import `protect` from `../middleware/auth.js`.",
        "Add `router.get(\"/me\", protect, handler)`. The handler answers `res.json({ user: req.user })`.",
        "Test it (Part F).",
      ],
    },

    { type: "h4", text: "Part E: a temporary admin route, and how to make an admin" },
    {
      type: "p",
      text: "There is no route that makes an admin, on purpose: that power must not be reachable from the API. To test `requireAdmin` you need to do two small things by hand.",
    },
    {
      type: "steps",
      items: [
        "**Make an admin by hand in Atlas.** Database, Browse Collections, the `components-lab` database, the `users` collection. Open the document of one test user, click the pencil, change the `role` field from `\"user\"` to `\"admin\"` (or add it if the document has none), and click Update. Atlas keeps your change.",
        "**Add a temporary test route** in `server/index.js`, before the not-found handler: `app.get(\"/api/admin/ping\", protect, requireAdmin, (req, res) => res.json({ message: \"pong\" }));`. Import `protect` and `requireAdmin` at the top of `index.js`.",
        "Use it in Part F.",
        "**Afterwards, delete the temporary route.** It exists only to test the middleware, and a leftover test route is a real way for an endpoint to reach production by accident.",
      ],
    },
    {
      type: "note",
      label: "A token carries the role it was signed with",
      text: "A user who becomes an admin in Atlas keeps getting `403` with their **old** token, because the role is written inside the token. They must log in again to get a token with the new role. Version B fixes this.",
    },

    { type: "h4", text: "Part F: test version A" },
    {
      type: "p",
      text: "In Postman, open the request, the **Authorization** tab, choose **Bearer Token**, and paste the access token from the login answer (without the word Bearer). With `curl`: `curl -i http://localhost:4000/api/auth/me -H \"Authorization: Bearer PASTE_TOKEN_HERE\"`.",
    },
    {
      type: "table",
      head: ["Request", "Expected answer"],
      rows: [
        ["GET `/api/auth/me` with no Authorization header", "401 `No token`"],
        ["GET `/api/auth/me` with the header `Token abc` (wrong word)", "401 `No token`"],
        ["GET `/api/auth/me` with `Bearer abc`", "401 `Invalid token`"],
        ["GET `/api/auth/me` with the word `Bearer` pasted twice inside the value", "401 `Invalid token`"],
        ["GET `/api/auth/me` with the refresh token (from the cookie) as the bearer", "401 `Invalid token` (a different secret)"],
        ["GET `/api/auth/me` with a good access token", "200 `{ user: { id, role: \"user\" } }`"],
        ["GET `/api/admin/ping` with a normal user's token", "403 `Admin only`"],
        ["GET `/api/admin/ping` with the admin's token (log in again after the change in Atlas)", "200 `{ message: \"pong\" }`"],
        ["Temporarily change the access token `expiresIn` to `\"10s\"` in `tokens.js`, log in, wait 11 seconds, call `/me`", "401 `Token expired`"],
        ["Then call POST `/api/auth/refresh` (the cookie is still valid) and use the new token on `/me`", "200 (the silent refresh works end to end)"],
      ],
    },
    {
      type: "note",
      label: "Put it back",
      text: "After the expiry test, change `expiresIn` back to `\"30m\"`.",
    },
    {
      type: "p",
      text: "**See the weakness of version A.** Make Ana an admin in Atlas, then call `/api/admin/ping` with Ana's **old** token: it answers 403 (the token still says `user`). Now delete a user in Atlas and call `/me` with that user's token: it still answers **200**, because `protect` reads only the token and never asks the database. The user is gone, but the token is valid until it expires in 30 minutes.",
    },

    { type: "h4", text: "Part G (extension): version B, read the user from the database" },
    {
      type: "p",
      text: "**The idea.** After the token is verified, `protect` loads the user with `User.findById(payload.id)`. If there is none, the account was deleted, so answer 401 `User no longer exists`. Otherwise `req.user` is built from the database, so the role is always the current one. The price is one database read for every protected request. Many systems accept that price, and add a cache when the load grows.",
    },
    {
      type: "steps",
      items: [
        "Import the `User` model at the top of `middleware/auth.js`, and make `protect` an `async` function.",
        "After the `try` and `catch`, add `const user = await User.findById(payload.id)`.",
        "If `!user`, `return res.status(401).json({ message: \"User no longer exists\" })`.",
        "Replace the line that sets `req.user` with `req.user = { id: user._id.toString(), role: user.role, email: user.email }`. The `toString()` turns the database id into plain text.",
      ],
    },
    {
      type: "table",
      head: ["Test", "Version A", "Version B"],
      rows: [
        ["A user becomes admin in Atlas, then calls `/api/admin/ping` with the old token", "403", "200 at once"],
        ["A user is deleted in Atlas, then calls `/me` with the old token", "200 (still works)", "401 `User no longer exists`"],
        ["`/me` answers the user's email", "no (only id and role)", "yes"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the version A table (Part F) gives the answer shown.",
        "You saw the two weaknesses of A (a stale role and a deleted user), and with version B both are fixed.",
        "The temporary route `/api/admin/ping` is deleted and `expiresIn` is back to `30m`.",
        "`req.user` is never read before `protect` has run on that route.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`TypeError: Cannot read properties of undefined (reading 'startsWith')`", "The header is missing and the check for it was left out", "Check `!header` first, as in the outline."],
        ["Always `401 Invalid token`, even with a good token", "The `Bearer ` prefix is still in the string, or you pasted a refresh token", "In Postman paste only the token. Cut with `slice(7)`."],
        ["`JsonWebTokenError: invalid signature`", "The token was signed with the other secret", "Verify access tokens with `JWT_ACCESS_SECRET`."],
        ["`/me` answers 200 without a token", "`protect` is missing from the route, or the order of the arguments is wrong", "`router.get(\"/me\", protect, handler)`: the middleware comes before the handler."],
        ["`TypeError: Cannot read properties of undefined (reading 'id')` in the route", "`req.user` is empty because `protect` did not run on that route", "Add `protect` to the route."],
        ["The admin route answers 403 for an admin", "The token was made before the role changed in Atlas", "Log in again to get a new token (or use version B)."],
        ["`Cannot set headers after they are sent to the client`", "A missing `return` before an answer, so `next()` ran too", "Write `return res.status(...).json(...)`."],
        ["The temporary route is still there later", "It was never deleted", "Search for `/api/admin/ping` in the code and remove it before you commit."],
        ["Version B: always 401 `User no longer exists`", "`payload.id` is not the id of a user in this database (a token from another database), or the id is read from the wrong field", "Log in again and use the new token."],
        ["A 403 for an admin after `findById` in version B", "`req.user.role` is read from the token and not from the user", "Build `req.user` from `user.role`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** search the first words of the error with the library, for example `express middleware req.user undefined` or `jsonwebtoken TokenExpiredError`. The Express documentation page on writing middleware explains `next()` and the order of the chain.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "What is the difference between 401 and 403?",
      blocks: [{ type: "p", text: "401 means the server does not know who you are: there is no token, or it is bad or expired. 403 means the server knows who you are and you are not allowed to do this. The client reacts differently: it refreshes or signs in again after a 401, and it stops after a 403." }],
    },
    {
      type: "reveal",
      summary: "Why do we send the access token in a header and not in a cookie?",
      blocks: [{ type: "p", text: "A browser sends a cookie by itself, even when another website makes the request, so a cookie needs extra protection against cross-site requests. A header is added by your own code, so only your own client can send it. The refresh token needs the cookie because JavaScript must not be able to read it." }],
    },
    {
      type: "reveal",
      summary: "Why does `requireAdmin` come after `protect`?",
      blocks: [{ type: "p", text: "Because `requireAdmin` reads `req.user`, which only `protect` sets. Express runs the functions of a route in order, and if `protect` answers 401 the chain stops, so `requireAdmin` never runs without a user." }],
    },
    {
      type: "reveal",
      summary: "What is the weakness of reading only the token?",
      blocks: [{ type: "p", text: "A token is valid until it expires, whatever happens to the account. A deleted user keeps working, and a changed role is not seen until a new token is issued. Reading the user from the database in `protect` fixes both, at the cost of one read for every protected request." }],
    },
    {
      type: "reveal",
      summary: "Why answer `Token expired` and `Invalid token` differently?",
      blocks: [{ type: "p", text: "An expired token is normal and means \"ask for a new one\", so the client calls the refresh route and repeats the request. A bad token is not normal and the client should sign in again. One message for both would hide this difference." }],
    },

    { type: "h4", text: "Your notes for Step 5" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a middleware, `req.user`, a bearer token, 401, 403."],
      ["2. Why", "Why the header and not a cookie; why the order protect then requireAdmin; why a token cannot know about a deleted user."],
      ["3. Code from memory", "Close this page and write `protect`, `requireAdmin` and the `/me` route from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "The six answers of the version A table, in your own words."],
    ]),
    {
      type: "say",
      text: "A protect middleware reads the bearer token from the Authorization header, verifies it, and puts the user's id and role on the request. A second middleware checks the role and answers 403 for non-admins. An expired token gets its own message so that the client can refresh silently. Because a token alone cannot know about a deleted user or a changed role, I extend protect to read the user from the database.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/auth-middleware` and commit with the title `Add the auth middleware and the protected me route`, in the `GIT.md` format. Check that the temporary route is gone and that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_6: CastwiseSection = {
  id: "lab-step-6",
  group: "Phase 0 and 1: the project and the server",
  level: "core",
  short: "Step 6: rate limits (S)",
  heading: "Step 6: rate limits on login and register",
  blocks: [
    {
      type: "p",
      text: "**Goal:** slow down anyone who sends too many requests to the two doors of your API. After 10 login requests in 15 minutes, or 5 register requests in an hour, from one address, the server answers `429 Too Many Requests` and does not run the handler. This finishes phase 1: you now have a complete, protected sign-in server.",
    },
    {
      type: "p",
      text: "**You will learn:** what a rate limit is and how it differs from the account lock, what a time window is, what the rate limit headers say, and why a limiter behind a proxy needs one more setting.",
    },
    { type: "p", text: "**Before you start:** Step 5 works. Everything is in the `server` folder, and you test with Postman or `curl` in Git Bash." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Install the package: `npm install express-rate-limit` in the `server` folder.",
        "Create `server/middleware/rateLimit.js` with two limiters: `loginLimiter` and `registerLimiter`.",
        "Put each limiter in front of its route: `router.post(\"/login\", loginLimiter, handler)` and the same for register.",
        "Test: send 11 login requests in a row and see the 11th answer `429`. Then send 6 register requests and see the 6th answer `429`.",
        "Read the rate limit headers with `curl -i`.",
        "Restart the server to reset the counters, because they live in the server's memory.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["What is a rate limit?", "A cap on how many requests one client may send in a time window. Over the cap, the server answers 429.", "It makes guessing passwords and flooding the server too slow to be useful."],
        ["How is it different from the account lock of step 3?", "The lock counts wrong passwords on **one account**, from any address. The rate limit counts requests from **one address**, for any account.", "An attacker can try one password on a thousand accounts (the lock never triggers, the rate limit does), or many passwords on one account from a thousand addresses (the rate limit never triggers, the lock does). You need both."],
        ["What is a window?", "A stretch of time, in milliseconds (`windowMs`). The count starts at the first request and resets when the window ends.", "15 minutes is `15  60  1000`."],
        ["Where are the counts kept?", "In the server's memory (the default store).", "Simple, but they vanish on a restart, and each server instance has its own counts. Real systems with several servers use a shared store such as Redis."],
        ["Which numbers?", "Login: 10 requests per 15 minutes. Register: 5 requests per hour.", "Enough for a real person who mistypes, too few for a script."],
      ],
    },

    { type: "h4", text: "Part B: the limiters" },
    {
      type: "steps",
      items: [
        "Create `server/middleware/rateLimit.js`. **You write it** from the outline.",
        "Import `rateLimit` with `import { rateLimit } from \"express-rate-limit\"`.",
        "Make a shared message object `{ message: \"Too many attempts. Try again later\" }`, so that a blocked client gets JSON like every other error.",
        "Create and export `loginLimiter`: `windowMs` 15 minutes, `limit` 10, `standardHeaders: \"draft-7\"`, `legacyHeaders: false`, `message` as above.",
        "Create and export `registerLimiter`: `windowMs` one hour, `limit` 5, the same other options.",
      ],
    },
    {
      type: "code",
      label: "server/middleware/rateLimit.js: fill in the blanks",
      text: 'import { rateLimit } from "express-rate-limit";\n\nconst tooMany = { message: "Too many attempts. Try again later" };\n\nexport const loginLimiter = rateLimit({\n  windowMs: 15  60  ____,\n  limit: ____,\n  standardHeaders: "draft-7",\n  legacyHeaders: false,\n  message: tooMany,\n});\n\nexport const registerLimiter = rateLimit({\n  windowMs: 60  60  ____,\n  limit: ____,\n  standardHeaders: "draft-7",\n  legacyHeaders: false,\n  message: tooMany,\n});',
    },
    {
      type: "table",
      head: ["Option", "What it does"],
      rows: [
        ["`windowMs`", "The length of the window in milliseconds."],
        ["`limit`", "How many requests one client may make in a window. Older tutorials write `max`, which is still accepted as the old name."],
        ["`standardHeaders: \"draft-7\"`", "Adds the standard `RateLimit` and `RateLimit-Policy` headers, and `Retry-After` on a 429, so a client can see its remaining budget."],
        ["`legacyHeaders: false`", "Turns off the older `X-RateLimit-*` headers, so only one style is sent."],
        ["`message`", "The body of the 429 answer. A string is sent as text and an object is sent as JSON."],
      ],
    },

    { type: "h4", text: "Part C: put them in front of the routes" },
    {
      type: "steps",
      items: [
        "In `routes/auth.js` import both limiters from `../middleware/rateLimit.js`.",
        "Change `router.post(\"/register\", async (req, res) => {` to `router.post(\"/register\", registerLimiter, async (req, res) => {`. The limiter goes **between the path and the handler**.",
        "Do the same for the login route with `loginLimiter`.",
        "Leave `/refresh`, `/logout` and `/me` without a limiter for now. (An exercise: add a more generous limiter to `/refresh`, for example 60 requests per 15 minutes.)",
      ],
    },
    {
      type: "note",
      label: "Why the limiter comes before the handler",
      text: "A middleware runs in the order you write it. If the limiter came after the handler, the handler would already have done the work (hashed a password, queried the database) before the limiter could stop it, which defeats the purpose.",
    },

    { type: "h4", text: "Part D: test it" },
    {
      type: "p",
      text: "In Git Bash run this loop. It sends 11 login requests with a wrong password for an email that does not exist, and prints only the status codes: `for i in $(seq 1 11); do curl -s -o /dev/null -w \"%{http_code}\\n\" -X POST http://localhost:4000/api/auth/login -H \"Content-Type: application/json\" -d '{\"email\":\"nobody@mail.com\",\"password\":\"Wrong123\"}'; done`. You should see ten `401` lines and then one `429`.",
    },
    {
      type: "table",
      head: ["Request", "Expected answer"],
      rows: [
        ["Login requests 1 to 10 (wrong password, unknown email)", "401 each time"],
        ["Login request 11", "429 `{ \"message\": \"Too many attempts. Try again later\" }`"],
        ["Register requests 1 to 5 (an invalid body is fine, it is still counted)", "400 each time"],
        ["Register request 6", "429"],
        ["GET `/api/health` after both limits are reached", "200 (it has no limiter)"],
        ["`curl -i` on a login request: the `RateLimit` header", "`ratelimit: limit=10, remaining=9, reset=900` on the first request (the numbers change), and `ratelimit-policy: 10;w=900`"],
        ["`curl -i` on the blocked request", "the same headers, and `retry-after: 900` (seconds until the window ends)"],
        ["Restart the server (stop it, run `npm run dev` again), then one login request", "401 again (the counters were in memory)"],
      ],
    },
    {
      type: "note",
      label: "Your own tests will hit the limit",
      text: "While you test other steps later, you may suddenly get 429 on login. It is the limiter doing its job. Restart the server to reset it, or raise the numbers in `rateLimit.js` while you work and put them back afterwards.",
    },

    { type: "h4", text: "Part E: what changes behind a proxy (read it now, do it at deployment)" },
    {
      type: "p",
      text: "On Render, a request reaches your server through a proxy, so the address your server sees is the proxy's, the same for everyone. All users would then share one counter. The proxy passes the real address in the header `X-Forwarded-For`, and Express reads it only if you tell it how many proxies to trust: `app.set(\"trust proxy\", 1)` (the number of proxies in front of your server). If the header arrives and `trust proxy` is not set, the library prints a warning that you can search for. The deployment step explains how to find the right number (CastWise needed 5 because of two layers of proxies, and FORGE needs 1). Do not set it on your laptop.",
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "The 11th login request in a window answers 429 with the JSON message, and the first 10 do not.",
        "The 6th register request in an hour answers 429.",
        "`/api/health` is never limited.",
        "`curl -i` shows the `ratelimit` and `ratelimit-policy` headers, and `retry-after` on the 429.",
        "You can explain in one sentence why you need both the account lock and the rate limit.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["The limit never triggers", "The limiter is after the handler, or it is not on that route", "`router.post(\"/login\", loginLimiter, handler)`: the limiter goes before the handler."],
        ["429 on the very first request", "`windowMs` or `limit` is wrong (for example `limit: 0`), or someone else on your network address already used the budget", "Print the options, and restart the server."],
        ["The window seems to last for seconds, not 15 minutes", "`windowMs` was written in seconds, not milliseconds", "Multiply by 1000: `15  60  1000`."],
        ["`ValidationError: The 'X-Forwarded-For' header is set but the Express 'trust proxy' setting is false (default)` and code `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR`", "A request came through a proxy and `trust proxy` is not set", "Set `app.set(\"trust proxy\", N)` with the right number of proxies, at deployment. On localhost it should not appear."],
        ["Everyone gets blocked together after deployment", "All users share the proxy's address", "Set `trust proxy` to the number of proxies in front of the server."],
        ["The counters reset by themselves", "The server restarted (for example `--watch` after you saved a file)", "Expected: the counts are in memory."],
        ["`SyntaxError: The requested module 'express-rate-limit' does not provide an export named ...`", "A wrong import name", "Use `import { rateLimit } from \"express-rate-limit\"`."],
        ["`TypeError: rateLimit is not a function`", "The import is not what you think (a different package or a wrong name)", "Print `typeof rateLimit`, and check the import line."],
        ["The 429 body is an HTML page", "`message` was not given, or another error handler answered", "Pass the `message` object, as in Part B."],
        ["The login lock and the limiter confuse your tests", "Both can block, and the 423 and 429 answers look similar", "423 is the account lock and 429 is the rate limit. Use a new email for each test."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** the error name is the best search, for example `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR`. The library's own documentation (express-rate-limit.github.io) has a page for every error code.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "What does a rate limit protect against, and what does the account lock protect against?",
      blocks: [{ type: "p", text: "A rate limit counts requests from one address and slows a flood or a guessing script. The account lock counts wrong passwords on one account, whatever address they come from, and protects a single user from being guessed. One attack tries many accounts from one address, another tries one account from many addresses, so you need both." }],
    },
    {
      type: "reveal",
      summary: "Why must the limiter run before the handler?",
      blocks: [{ type: "p", text: "Express runs the functions of a route in order. The limiter must refuse the request before the expensive work (hashing, a database query) is done. Otherwise the limiter would protect nothing." }],
    },
    {
      type: "reveal",
      summary: "What is the weakness of counting in memory?",
      blocks: [{ type: "p", text: "The counts vanish when the server restarts, and each server instance counts on its own, so an attacker who is spread across two instances gets twice the budget. A shared store such as Redis keeps one count for all instances." }],
    },
    {
      type: "reveal",
      summary: "What goes wrong behind a proxy if you do nothing?",
      blocks: [{ type: "p", text: "The server sees the proxy's address for every request, so all users share one counter and are blocked together. Setting `trust proxy` to the number of proxies lets Express read the real address from `X-Forwarded-For`." }],
    },
    {
      type: "reveal",
      summary: "What does the `Retry-After` header tell the client?",
      blocks: [{ type: "p", text: "On a 429 it says how many seconds the client should wait before trying again, so a well-behaved client can pause and a user can see a real wait time." }],
    },

    { type: "h4", text: "Your notes for Step 6" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a rate limit, a window, status 429, the `Retry-After` header."],
      ["2. Why", "Why limit by address and also lock by account; why the limiter comes before the handler; why memory counts have limits; why `trust proxy` is needed behind a proxy."],
      ["3. Code from memory", "Close this page and write `rateLimit.js` and the two changed routes from a blank file. Compare."],
      ["4. A mistake", "The error you met (or one from the table) and how you found its fix."],
      ["5. Example", "The status codes of your loop (ten 401 and one 429), and the headers you saw."],
    ]),
    {
      type: "say",
      text: "I rate limit login and register by address with a time window, and I lock an account after repeated wrong passwords, because they stop different attacks. The limiter runs before the handler so no expensive work is done for a blocked request. The counts are in memory, so with several servers I would use a shared store, and behind a proxy I set trust proxy so that the real address is counted.",
    },
    {
      type: "note",
      label: "Commit, and phase 1 is complete",
      text: "When everything works, create the branch `feature/rate-limits` and commit with the title `Add rate limits on login and register`, in the `GIT.md` format. Phase 1 (the server foundation) is now complete: the connection, register and login, tokens, the middleware and the limits.",
    },
  ],
};

export const LAB_STEP_7: CastwiseSection = {
  id: "lab-step-7",
  group: "Phase 6: the mini CastWise server",
  level: "core",
  short: "Step 7: the data models (S)",
  heading: "Step 7: the data models and their routes (content, playlists, screens)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** three models and nine routes. A user can create, list and delete their own **content** (a short text message), build **playlists** (an ordered list of their content) and register **screens** (devices). Every route needs a login, and a user can never see or change another user's data. This is the data that the next steps (assignments, pairing, the manifest, MQTT) build on.",
    },
    {
      type: "p",
      text: "**You will learn:** how models refer to each other with ids, how to check ownership on every route, why `userId` always comes from the token, what mass assignment is and how an allow-list stops it, how `populate` joins documents, and how to clean up links when something is deleted.",
    },
    { type: "p", text: "**Before you start:** Steps 1 to 6 work. Everything here is in the `server` folder. You need two registered users to test ownership." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Create three models: `models/Content.js`, `models/Playlist.js` and `models/Device.js`.",
        "Create the helper `utils/owned.js` with the function `getOwned` that finds a document and checks its owner.",
        "Teach the central error handler one more error: a Mongoose `ValidationError` answers 400.",
        "Create `routes/content.js`, `routes/playlists.js` and `routes/devices.js`. Each starts with `router.use(protect)`.",
        "Mount them in `index.js`: `/api/content`, `/api/playlists` and `/api/devices`, before the not-found handler.",
        "Write the content routes first and test them, then the playlist routes, then the device routes.",
        "Test with two users: everything of your own works, everything of the other user answers 403.",
        "Check in Atlas that every document has the right `userId`.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Model", "What it is", "Fields", "Refers to"],
      rows: [
        ["`Content`", "One short message to show on a screen (text for now, images later).", "`userId`, `type` (`text`), `text` (up to 200 characters)", "`User`"],
        ["`Playlist`", "An ordered list of the user's content, with a name.", "`userId`, `name` (up to 50), `contentItems` (a list of content ids), `skippedSlots` (a list of positions)", "`User` and `Content`"],
        ["`Device`", "A screen that the user owns.", "`userId`, `name` (up to 50), `status` (`online` or `offline`, default `offline`), `lastSeenAt`", "`User`"],
      ],
    },
    {
      type: "list",
      items: [
        "**Models refer to each other with ids, not copies.** A playlist stores the ids of its content. When you edit a message, every playlist shows the new text. `populate` turns the ids back into documents when you ask for them.",
        "**`userId` comes from the token.** The body never says whose data it is. Your routes always read `req.user.id`, which `protect` set from the verified token.",
        "**Every route checks ownership.** A user may touch only documents with their own `userId`: 403 for someone else's, 404 when it does not exist, 400 when the id is not even an id.",
        "**An allow-list, not the whole body.** A route copies only the fields it expects (`text`, `name`, and so on). CastWise copied the whole body into the document, so a user could send `userId` and take over someone else's data. This is called mass assignment, and your review course covers it. Here you do it the safe way from the start.",
        "**Later models:** `Assignment` (step 8) and `PairingCode` (step 9) come with the logic that needs them. The skipped slots of a playlist are used by the manifest in step 10.",
      ],
    },

    { type: "h4", text: "Part B: the three models" },
    {
      type: "p",
      text: "A model file looks like the `User` model of step 3: a schema, then `export default mongoose.model(\"Name\", schema)`. **Write all three** from the outline. A new idea here is a field that holds an id of another model: `{ type: mongoose.Schema.Types.ObjectId, ref: \"User\", required: true, index: true }`. The `ref` is the name of the model it points to, and `index: true` makes finding \"all documents of this user\" fast.",
    },
    {
      type: "code",
      label: "server/models/Content.js: fill in the blanks",
      text: 'import mongoose from "mongoose";\n\nconst contentSchema = new mongoose.Schema(\n  {\n    userId: { type: mongoose.Schema.Types.____, ref: "____", required: true, index: true },\n    type: { type: String, enum: ["text"], default: "text" },\n    text: { type: String, required: true, trim: true, maxlength: ____ },\n  },\n  { timestamps: true }\n);\n\nexport default mongoose.model("Content", contentSchema);',
    },
    {
      type: "list",
      items: [
        "**Playlist:** `userId` as above, `name` (a string, required, trimmed, up to 50 characters), `contentItems` as a list of ids that refer to `Content`: `[{ type: mongoose.Schema.Types.ObjectId, ref: \"Content\" }]`, and `skippedSlots` as a list of numbers with the default `[]`. Add `{ timestamps: true }`.",
        "**Device:** `userId` as above, `name` (a string, required, trimmed, up to 50), `status` (a string, `enum: [\"online\", \"offline\"]`, default `\"offline\"`) and `lastSeenAt` (a date). Add `{ timestamps: true }`.",
        "A playlist may list the **same content twice** (the same message can appear twice in one loop). That is why `contentItems` is a plain list and not a set.",
      ],
    },

    { type: "h4", text: "Part C: the ownership helper" },
    {
      type: "p",
      text: "Three routes repeat the same four checks, so write them once. Create `server/utils/owned.js` with two functions. The error handler from step 2 already answers `error.status` and `error.message`, so the helper only has to **throw an error that has a status**. Express 5 sends an error thrown in an `async` route to the central handler by itself.",
    },
    {
      type: "steps",
      items: [
        "`httpError(status, message)`: create `new Error(message)`, set `error.status = status`, and return it.",
        "`getOwned(Model, id, userId)` is `async`. First: if `!mongoose.isValidObjectId(id)`, throw `httpError(400, \"Invalid id\")`. This stops a `CastError` (see the error table).",
        "Then `const doc = await Model.findById(id)`. If there is none, throw `httpError(404, \"Not found\")`.",
        "Then compare the owner: `doc.userId.toString() !== userId`. If they differ, throw `httpError(403, \"Not allowed\")`. The `toString()` matters: a database id is an object and `userId` from the token is text, so without it the two never compare equal and everything answers 403.",
        "Otherwise return `doc`.",
      ],
    },
    {
      type: "code",
      label: "server/utils/owned.js: fill in the blanks",
      text: 'import mongoose from "mongoose";\n\nexport function httpError(status, message) {\n  const error = new Error(message);\n  error.status = ____;\n  return error;\n}\n\nexport async function getOwned(Model, id, userId) {\n  if (!mongoose.____(id)) throw httpError(400, "Invalid id");\n  const doc = await Model.findById(id);\n  if (!doc) throw httpError(____, "Not found");\n  if (doc.userId.____() !== userId) throw httpError(403, "Not allowed");\n  return doc;\n}',
    },

    { type: "h4", text: "Part D: the error handler learns one more error" },
    {
      type: "p",
      text: "If a user sends a text of 201 characters, Mongoose throws a `ValidationError`, and your central handler answers `500 Server error`, which is wrong: the user made a mistake, not the server. In `index.js`, at the **top** of the error handler, add: if `error.name === \"ValidationError\"`, answer 400 with `{ message: \"Some fields are not valid\", fields: Object.keys(error.errors) }` and return. The `fields` list says which fields failed, without repeating what the user typed.",
    },

    { type: "h4", text: "Part E: the routes" },
    {
      type: "p",
      text: "Each router file starts the same way: `const router = express.Router();` then `router.use(protect);`. That one line puts the login check in front of **every** route of the file, so you cannot forget it on one of them. End the file with `export default router`.",
    },
    {
      type: "table",
      head: ["Route", "What it does", "Answers"],
      rows: [
        ["`POST /api/content`", "Read `text` from `req.body ?? {}`. It must be a non-empty string: else 400. Create with `userId: req.user.id`.", "201 `{ content }`"],
        ["`GET /api/content`", "`Content.find({ userId: req.user.id })` sorted by `createdAt`, newest first.", "200 `{ items }`"],
        ["`DELETE /api/content/:id`", "`getOwned`, then remove the id from every playlist of the user (Part G), then delete.", "204 with no body"],
        ["`POST /api/playlists`", "Read `name` and `contentItems` (default `[]`). Check the name, then `checkItems`. Create with `userId: req.user.id`.", "201 `{ playlist }`"],
        ["`GET /api/playlists`", "The user's playlists.", "200 `{ items }`"],
        ["`GET /api/playlists/:id`", "`getOwned`, then `await playlist.populate(\"contentItems\")` so that the answer holds the messages and not only ids.", "200 `{ playlist }`"],
        ["`PATCH /api/playlists/:id`", "`getOwned`, then the allow-list (below), then `save`.", "200 `{ playlist }`"],
        ["`DELETE /api/playlists/:id`", "`getOwned`, then `deleteOne`.", "204"],
        ["`POST /api/devices`, `GET`, `DELETE /api/devices/:id`", "The same shape as content, with `name`.", "201, 200 and 204"],
      ],
    },
    {
      type: "p",
      text: "**`checkItems(ids, userId)`** is a small function in `routes/playlists.js`. It makes sure every id in the list is a content item of this user. Steps: 1) if `ids` is not an array of valid object ids, throw `httpError(400, \"contentItems must be a list of ids\")`; 2) make the set of distinct ids: `new Set(ids.map(String))`; 3) count how many of them belong to the user: `await Content.countDocuments({ _id: { $in: [...distinct] }, userId })`; 4) if the count is not `distinct.size`, throw `httpError(403, \"Some content is not yours\")`. Counting distinct ids matters because a playlist may list the same item twice.",
    },
    {
      type: "p",
      text: "**The allow-list in `PATCH`.** Read three fields from the body, and only those: `const { name, contentItems, skippedSlots } = req.body ?? {};`. For each one that is not `undefined`, check it and assign it to the document: `name` must be a non-empty string; `contentItems` goes through `checkItems`; `skippedSlots` must be an array of whole numbers (`Array.isArray(...)` and `every(Number.isInteger)`), else 400. Anything else in the body, such as `userId`, is never read, so it can never be saved.",
    },
    {
      type: "code",
      label: "The start of routes/content.js: the shape to write",
      text: 'import express from "express";\nimport Content from "../models/Content.js";\nimport Playlist from "../models/Playlist.js";\nimport { protect } from "../middleware/auth.js";\nimport { getOwned, httpError } from "../utils/owned.js";\n\nconst router = express.Router();\nrouter.use(____);\n\nrouter.post("/", async (req, res) => {\n  const { text } = req.body ?? {};\n  if (typeof text !== "string" || !text.trim()) throw httpError(400, "Text is required");\n  const content = await Content.create({ userId: req.user.____, text });\n  res.status(____).json({ content });\n});',
    },
    {
      type: "note",
      label: "Import every model you use",
      text: "`populate` and `find` need the model to be registered, and a model is registered when its file is imported once. If a route populates `Content` and nothing ever imported `models/Content.js`, you get a `MissingSchemaError`. Import the models at the top of the files that use them.",
    },

    { type: "h4", text: "Part F: deleting content must clean the playlists" },
    {
      type: "p",
      text: "If you delete a content item and leave its id in a playlist, the playlist keeps an id that points to nothing (an orphan). Later, the manifest would try to read it and fail or skip it. CastWise did not clean these up. In the delete route, before `deleteOne`, run `await Playlist.updateMany({ userId: req.user.id, contentItems: content._id }, { $pull: { contentItems: content._id } })`. `$pull` removes every occurrence of the id from the list in one database operation. You will check it in the tests.",
    },

    { type: "h4", text: "Part G: test it" },
    {
      type: "p",
      text: "Register and log in two users (Ana and Bob) and keep both access tokens. In Postman put each token in the Authorization tab (Bearer Token). Send bodies as raw JSON.",
    },
    {
      type: "table",
      head: ["Request", "Expected answer"],
      rows: [
        ["POST `/api/content` with no token", "401 `No token`"],
        ["POST `/api/content` as Ana with `{ \"text\": \"Welcome\", \"userId\": \"someone else's id\", \"type\": \"image\" }`", "201, and the saved `userId` is Ana's and `type` is `text` (the extra fields were ignored)"],
        ["POST `/api/content` with `{ \"text\": \"  \" }`", "400 `Text is required`"],
        ["POST `/api/content` with a text of 201 characters", "400 `Some fields are not valid` with `fields: [\"text\"]`"],
        ["GET `/api/content` as Ana", "200, only Ana's items"],
        ["DELETE Bob's content as Ana", "403 `Not allowed`"],
        ["DELETE `/api/content/abc`", "400 `Invalid id`"],
        ["DELETE `/api/content/` followed by a valid id that does not exist (change one character of a real id)", "404 `Not found`"],
        ["POST `/api/playlists` with Bob's content id in `contentItems`", "403 `Some content is not yours`"],
        ["POST `/api/playlists` with the same content id twice", "201 (duplicates are allowed)"],
        ["GET `/api/playlists/:id`", "200, and `contentItems` holds the texts, in order"],
        ["PATCH the playlist with `{ \"name\": \"Lobby 2\", \"userId\": \"someone else's id\", \"skippedSlots\": [1] }`", "200, the name and the slots changed, and the owner is still Ana"],
        ["PATCH with `{ \"skippedSlots\": [\"a\"] }`", "400 `skippedSlots must be whole numbers`"],
        ["PATCH Ana's playlist as Bob", "403"],
        ["DELETE one content item that is in a playlist, then GET the playlist", "the playlist no longer lists it (no orphan)"],
        ["POST `/api/devices` with `{ \"name\": \"Lobby TV\" }`", "201, `status` is `offline`"],
        ["DELETE Ana's device as Bob, then as Ana", "403, then 204"],
      ],
    },
    {
      type: "p",
      text: "**In Atlas** (Browse Collections, `components-lab`): the `contents`, `playlists` and `devices` collections exist (Mongoose pluralises the model names in lower case), every document has a `userId`, and a playlist's `contentItems` holds object ids.",
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the answer shown.",
        "No route reads `userId` from the body, and no route copies the whole body.",
        "Every router file begins with `router.use(protect)`.",
        "The playlists never keep an id of a deleted content item.",
        "A user who is not the owner always gets 403, never the data.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`CastError: Cast to ObjectId failed for value \"abc\" (type string) at path \"_id\" for model \"Content\"` and a 500 answer", "A route passed a bad id to `findById` without checking it", "Check `mongoose.isValidObjectId(id)` first and answer 400."],
        ["`ValidationError: Content validation failed: text: Path text is required.` (or a `maxlength` message) and a 500 answer", "A required field is missing or too long, and the handler does not know `ValidationError`", "Add the `ValidationError` branch from Part D, and check the input before `create`."],
        ["`TypeError: Cannot read properties of null (reading 'userId')`", "`findById` found nothing and the code read the owner anyway", "Answer 404 before you read `doc.userId` (`getOwned` does)."],
        ["Everything answers 403, even your own data", "You compared an object id with text: `doc.userId !== req.user.id`", "Compare `doc.userId.toString() !== userId`."],
        ["`TypeError: Cannot read properties of undefined (reading 'id')`", "`req.user` is empty: `protect` is not applied to that router", "Put `router.use(protect)` at the top of the file."],
        ["`MissingSchemaError: Schema hasn't been registered for model \"Content\"`", "A route populates a model that no file imported", "Import `models/Content.js` in the file that populates it."],
        ["`Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../models/Content'`", "An import path without the `.js` extension (ES modules need it)", "Write `../models/Content.js`."],
        ["The 404 \"Not found\" page answers for `/api/content`", "The router is mounted after the not-found handler, or not mounted", "Mount all three routers before the not-found handler."],
        ["A user can save someone else's `userId`", "The route copied the body, for example `Content.create(req.body)`", "Copy only the named fields, and set `userId` from `req.user.id`."],
        ["The playlist shows only ids, not texts", "`populate` was not called", "`await playlist.populate(\"contentItems\")` before `res.json`."],
        ["A 500 `Server error` with no clue", "The real error is only in the terminal", "Read the terminal: the central handler prints every unexpected error with `console.error`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** search the Mongoose error name with the first words, for example `mongoose CastError Cast to ObjectId failed` or `mongoose populate MissingSchemaError`. The Mongoose guides on populate and validation answer most of the table above.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why does `userId` come from the token and never from the request body?",
      blocks: [{ type: "p", text: "The body is controlled by whoever sends the request, so a user could write someone else's id and create or read data in their name. The token was signed by the server, so `req.user.id` is the id the server itself decided." }],
    },
    {
      type: "reveal",
      summary: "What is mass assignment, and how does an allow-list stop it?",
      blocks: [{ type: "p", text: "Mass assignment is copying a whole request body into a document, so an extra field such as `userId` or `role` gets saved. An allow-list reads only the fields the route expects, so unknown fields are ignored and cannot be saved." }],
    },
    {
      type: "reveal",
      summary: "Why 403 and 404 and 400 for three different cases?",
      blocks: [{ type: "p", text: "400 means the request itself is wrong (not a valid id). 404 means it is a valid id but nothing is there. 403 means it exists but belongs to someone else. The client can react differently to each one. (Some systems answer 404 for someone else's data on purpose, so as not to reveal that it exists. CastWise answers 403.)" }],
    },
    {
      type: "reveal",
      summary: "What does `populate` do, and what does a playlist store instead?",
      blocks: [{ type: "p", text: "A playlist stores only the ids of its content. `populate` makes a second query and replaces the ids with the documents, so the answer holds the messages. Storing ids keeps one copy of each message, and editing it changes every playlist." }],
    },
    {
      type: "reveal",
      summary: "What is an orphan, and how do you prevent it here?",
      blocks: [{ type: "p", text: "An orphan is an id that points to a document that no longer exists. Deleting content leaves its id in playlists, so the delete route first removes the id from every playlist of the user with `$pull`, then deletes the content." }],
    },

    { type: "h4", text: "Your notes for Step 7" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a schema, a reference, `populate`, an allow-list, an orphan."],
      ["2. Why", "Why `userId` from the token; why 400, 403 and 404; why `toString()` in the owner check; why the cleanup with `$pull`."],
      ["3. Code from memory", "Close this page and write `Content.js`, `getOwned` and the content routes from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "Three requests as Ana and as Bob, with their answers."],
    ]),
    {
      type: "say",
      text: "Every protected route takes the user from the verified token and checks ownership before it touches a document: 400 for a bad id, 404 when it is missing and 403 when it belongs to someone else. I copy only named fields from the body, so mass assignment is impossible, and deleting content removes its id from the playlists, so no orphans are left behind.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/content-playlists-devices` and commit with the title `Add the content, playlist and device models and routes`, in the `GIT.md` format. Check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_8: CastwiseSection = {
  id: "lab-step-8",
  group: "Phase 6: the mini CastWise server",
  level: "core",
  short: "Step 8: assignments (S)",
  heading: "Step 8: assignments, time windows and ownership (S3)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** an **assignment** says \"this screen plays this playlist from this time to that time\". You build the model and four routes. The server checks that the screen and the playlist both belong to the user, that the dates are real, that the start is before the end, and that two assignments on one screen never overlap. This is the S3 item of your list, written the safe way.",
    },
    {
      type: "p",
      text: "**You will learn:** how to link two models in one record, how to validate dates, how to write an overlap query, why a client-side check is not enough, and how to delete the records that depend on something you delete.",
    },
    { type: "p", text: "**Before you start:** Step 7 works (you have users, content, playlists and screens). Everything is in the `server` folder, and you test with Postman." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Create `models/Assignment.js` with `userId`, `deviceId`, `playlistId`, `beginDT` and `endDT`.",
        "Create `routes/assignments.js` and begin it with `router.use(protect)`.",
        "Write two helpers in that file: `parseDate` (a strict date check) and `checkOverlap` (the overlap query).",
        "Write `POST /`: validate dates, check both ownerships, check the overlap, then create.",
        "Write `GET /` (with an optional `?deviceId=`), `PATCH /:id` (allow-list) and `DELETE /:id`.",
        "Mount the router in `index.js` as `/api/assignments`, before the not-found handler.",
        "Go back to step 7: when a playlist or a screen is deleted, delete its assignments too (two lines).",
        "Test the 20 cases in the table, with two users.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["What is in an assignment?", "`userId` (the owner), `deviceId` (which screen), `playlistId` (what to play), `beginDT` and `endDT` (when).", "It is a link between two things you own, plus a time window. `DT` stands for date and time."],
        ["How are dates sent?", "As text in the ISO 8601 form with a `Z`, for example `2026-12-10T09:00:00Z`.", "`Z` means UTC, so the server and every screen mean the same moment, whatever the local time zone."],
        ["What does the route check, in order?", "1) the dates; 2) the screen is yours; 3) the playlist is yours; 4) no overlap; 5) create.", "Cheap checks first, database checks after, so a bad request fails fast."],
        ["What is an overlap?", "Two time windows on the same screen that share any moment.", "A screen can play only one playlist at a time, so overlapping windows would be ambiguous."],
        ["May one window start exactly when another ends?", "Yes. 09:00 to 12:00 and then 12:00 to 15:00 do not overlap.", "The end of one is the start of the next: no moment is shared."],
        ["Why can a PATCH not change `deviceId`?", "To move an assignment to another screen, delete it and create a new one.", "CastWise copied the whole body, so a user could point an assignment at someone else's screen. With a fixed `deviceId` that is impossible."],
        ["Why check overlaps on the server?", "The server is the only place that always runs.", "In CastWise the overlap was checked only in the browser, so any other client skipped it."],
      ],
    },
    {
      type: "p",
      text: "**The overlap rule, in one line.** Two windows overlap when each one **starts before the other ends**: `existing.begin < new.end` **and** `existing.end > new.begin`. Look at the cases (the new window is 10:00 to 12:00):",
    },
    {
      type: "table",
      head: ["Existing window", "Overlaps?", "Why"],
      rows: [
        ["08:00 to 09:00", "No", "It ends before the new one starts."],
        ["09:00 to 10:00", "No", "It ends exactly when the new one starts."],
        ["09:00 to 11:00", "Yes", "It starts before the new one ends, and it ends after the new one starts."],
        ["10:30 to 11:30", "Yes", "It is inside the new window."],
        ["09:00 to 13:00", "Yes", "It contains the whole new window."],
        ["12:00 to 14:00", "No", "It starts exactly when the new one ends."],
      ],
    },
    {
      type: "note",
      label: "A common mistake",
      text: "Checking only \"does the new start fall inside an existing window\" misses the case where the new window contains an old one. The two-sided rule above catches all the cases. Use strict `<` and `>`, so that back-to-back windows are allowed.",
    },

    { type: "h4", text: "Part B: the model" },
    {
      type: "p",
      text: "Create `server/models/Assignment.js`. **You write it** from the outline. `userId` and `deviceId` refer to `User` and `Device` (with `index: true`), `playlistId` refers to `Playlist`, and `beginDT` and `endDT` are dates, both required. Add `{ timestamps: true }`.",
    },
    {
      type: "code",
      label: "server/models/Assignment.js: fill in the blanks",
      text: 'import mongoose from "mongoose";\n\nconst assignmentSchema = new mongoose.Schema(\n  {\n    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },\n    deviceId: { type: mongoose.Schema.Types.ObjectId, ref: "____", required: true, index: true },\n    playlistId: { type: mongoose.Schema.Types.ObjectId, ref: "____", required: true },\n    beginDT: { type: ____, required: true },\n    endDT: { type: ____, required: true },\n  },\n  { timestamps: true }\n);\n\nexport default mongoose.model("Assignment", assignmentSchema);',
    },

    { type: "h4", text: "Part C: the two helpers" },
    {
      type: "p",
      text: "Put both at the top of `routes/assignments.js`, under the imports.",
    },
    {
      type: "steps",
      items: [
        "**`parseDate(value, field)`.** If `typeof value` is not a string, throw `httpError(400, field + \" must be a date such as 2026-12-10T09:00:00Z\")`. Make `const date = new Date(value)`. If `Number.isNaN(date.getTime())`, throw the same error. Otherwise return `date`. The string check is on purpose: `new Date(1765360800000)` accepts a plain number as a time, and you want clients to send ISO text only.",
        "**`checkOverlap(deviceId, begin, end, ignoreId)`.** Build the filter `{ deviceId, beginDT: { $lt: end }, endDT: { $gt: begin } }`. This reads: an existing assignment on this screen whose start is before the new end and whose end is after the new start. If `ignoreId` is given, add `filter._id = { $ne: ignoreId }`, so that a PATCH does not collide with itself. Then `if (await Assignment.exists(filter)) throw httpError(409, \"This screen already has an assignment in that time\")`.",
      ],
    },
    {
      type: "code",
      label: "The overlap helper: fill in the blanks",
      text: 'async function checkOverlap(deviceId, begin, end, ignoreId) {\n  const filter = { deviceId, beginDT: { $____: end }, endDT: { $____: begin } };\n  if (ignoreId) filter._id = { $ne: ignoreId };\n  if (await Assignment.____(filter)) {\n    throw httpError(409, "This screen already has an assignment in that time");\n  }\n}',
    },
    {
      type: "p",
      text: "`$lt` means \"less than\" and `$gt` means \"greater than\". `Assignment.exists(filter)` answers with a document id or `null`, so it is cheaper than loading the whole document. 409 means \"conflict with the current state\".",
    },

    { type: "h4", text: "Part D: the routes" },
    {
      type: "table",
      head: ["Route", "What it does", "Answers"],
      rows: [
        ["`POST /api/assignments`", "Read `deviceId`, `playlistId`, `beginDT`, `endDT` from `req.body ?? {}`. Parse both dates, check `begin < end` (else 400), `getOwned(Device, ...)`, `getOwned(Playlist, ...)`, `checkOverlap`, then create with `userId: req.user.id`.", "201 `{ assignment }`"],
        ["`GET /api/assignments`", "The user's assignments sorted by `beginDT`. If `req.query.deviceId` is present, it must be a valid id (else 400) and it filters by that screen.", "200 `{ items }`"],
        ["`PATCH /api/assignments/:id`", "`getOwned(Assignment, ...)`. Read only `playlistId`, `beginDT` and `endDT`. A new `playlistId` goes through `getOwned(Playlist, ...)`. Parse the dates, recheck `begin < end`, `checkOverlap` with `ignoreId` set to this assignment, then save.", "200 `{ assignment }`"],
        ["`DELETE /api/assignments/:id`", "`getOwned`, then `deleteOne`.", "204"],
      ],
    },
    {
      type: "list",
      items: [
        "**`deviceId` is not in the PATCH allow-list.** Anything the body says about `deviceId` or `userId` is never read.",
        "**The order inside POST matters.** Dates first (no database), then the two ownership checks, then the overlap. If the screen is not yours you must answer 403 and never reveal that it has assignments.",
        "**Create is not atomic.** Two requests at the same instant could both pass `checkOverlap` and both create. A real system closes this with a unique rule or a transaction. Write the simple version, and keep this in mind for the interview.",
        "**`new Date` and time zones.** A text without `Z` is read as local time of the server, which may differ from your laptop. Always send `Z`.",
      ],
    },

    { type: "h4", text: "Part E: mount it, then clean up in step 7" },
    {
      type: "steps",
      items: [
        "In `index.js` import the router and add `app.use(\"/api/assignments\", assignmentRouter)` next to the other routers, before the not-found handler.",
        "Open `routes/playlists.js`. In the DELETE route, before `deleteOne`, add `await Assignment.deleteMany({ playlistId: playlist._id })`. Import the `Assignment` model at the top.",
        "Open `routes/devices.js`. In the DELETE route, before `deleteOne`, add `await Assignment.deleteMany({ deviceId: device._id })`, and import `Assignment`.",
        "Why: an assignment that points to a playlist or a screen that no longer exists is an orphan. The player would try to play something that is not there. CastWise left such orphans. You clean them in the same request that deletes the parent.",
      ],
    },

    { type: "h4", text: "Part F: test it" },
    {
      type: "p",
      text: "Use the two users from step 7 (Ana and Bob). Create for Ana two screens (Lobby and Hall), two playlists (Morning and Evening), and for Bob one screen and one playlist. Then send these requests as Ana, unless the table says another user.",
    },
    {
      type: "table",
      head: ["Request", "Expected answer"],
      rows: [
        ["POST with Lobby, Morning, `2026-12-10T09:00:00Z` to `2026-12-10T12:00:00Z`, and an extra `userId` of Bob in the body", "201, and the saved `userId` is Ana's"],
        ["POST on Lobby from `11:00` to `13:00` (overlaps the first)", "409 `This screen already has an assignment in that time`"],
        ["POST on Lobby from `12:00` to `15:00` with Evening (starts exactly when the first ends)", "201"],
        ["POST on Hall at the same time as the first", "201 (another screen)"],
        ["POST with Bob's screen id", "403 `Not allowed`"],
        ["POST with Bob's playlist id", "403 `Not allowed`"],
        ["POST with `beginDT` after `endDT`", "400 `beginDT must be before endDT`"],
        ["POST with `beginDT` as `\"tomorrow\"`", "400 `beginDT must be a date such as 2026-12-10T09:00:00Z`"],
        ["POST with `beginDT` as a number", "400, the same message"],
        ["POST with no `deviceId`", "400 `Invalid id`"],
        ["GET `/api/assignments?deviceId=` followed by the Lobby id", "200, the 2 assignments of Lobby, oldest first"],
        ["GET `/api/assignments?deviceId=abc`", "400 `Invalid id`"],
        ["GET as Bob", "200 with an empty list"],
        ["PATCH the first with a new `playlistId`, `endDT` 11:30, and extra `deviceId` and `userId`", "200, the screen and the owner are unchanged"],
        ["PATCH the first with `endDT` 13:00 (it would overlap the next one)", "409"],
        ["PATCH with Bob's playlist id", "403"],
        ["PATCH and DELETE Ana's assignment as Bob", "403 for both"],
        ["DELETE the playlist Evening, then GET the assignments", "the assignments that used it are gone"],
        ["DELETE the screen Hall", "its assignments are gone too"],
        ["DELETE an assignment as Ana", "204"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the answer shown.",
        "Two windows that share only a boundary are accepted, and every real overlap is refused.",
        "No route reads `userId` from the body, and `deviceId` can never be changed by a PATCH.",
        "Deleting a playlist or a screen leaves no assignment behind.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`CastError: Cast to ObjectId failed for value \"abc\" (type string) at path \"deviceId\" for model \"Assignment\"`", "The query value `?deviceId=abc` went straight into `find`", "Check `mongoose.isValidObjectId` first and answer 400."],
        ["`RangeError: Invalid time value`", "You called `toISOString()` (or saved) on an invalid date", "Check `Number.isNaN(date.getTime())` right after `new Date(value)`."],
        ["`ValidationError: Assignment validation failed: beginDT: Cast to date failed ...`", "A value that is not a date reached the model", "Parse the dates with `parseDate` before `create`."],
        ["A real overlap is accepted", "The overlap filter tests only one side, or compares the wrong fields", "Use both sides: `beginDT < newEnd` and `endDT > newBegin`."],
        ["Back-to-back windows are refused", "You used `<=` and `>=`", "Use strict `$lt` and `$gt`."],
        ["A PATCH always answers 409", "The assignment collides with itself", "Exclude it with `_id: { $ne: id }`."],
        ["Times are two or five hours off", "A date was sent without `Z` and read as local time", "Always send the `Z` form (UTC)."],
        ["`Cannot read properties of null (reading 'userId')`", "A route read the owner without checking that the document exists", "Use `getOwned`."],
        ["`TypeError: Cannot read properties of undefined (reading '_id')`", "`getOwned` was called without `await`, so you hold a promise", "Write `const device = await getOwned(...)`."],
        ["An assignment survives after its playlist is deleted", "The cascade lines in step 7 were not added", "Add `Assignment.deleteMany(...)` to both DELETE routes."],
        ["`Error [ERR_MODULE_NOT_FOUND]`", "An import without `.js`", "Write `../models/Assignment.js`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** for the overlap query search `mongodb find overlapping date ranges`, and for dates `javascript Date invalid date check`. The MongoDB documentation on `$lt` and `$gt` explains the operators.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Write the condition for two time windows overlapping. Why strict inequalities?",
      blocks: [{ type: "p", text: "They overlap when the existing window starts before the new one ends and ends after the new one starts: `existing.begin < new.end && existing.end > new.begin`. Strict inequalities mean that a window that ends exactly when the next begins is allowed, because no moment is shared." }],
    },
    {
      type: "reveal",
      summary: "Why must the overlap be checked on the server and not only in the browser?",
      blocks: [{ type: "p", text: "A browser check can be skipped by any other client or by a script that calls the API directly. The server is the only place that every request must pass through, so the rule that protects the data belongs there. The browser check is only a convenience for the user." }],
    },
    {
      type: "reveal",
      summary: "Why is `deviceId` left out of the PATCH allow-list?",
      blocks: [{ type: "p", text: "If a PATCH could change it, a user could point their assignment at another user's screen, which the ownership check on the screen would then have to repeat. Fixing the screen at creation, and deleting and recreating to move it, removes that whole class of mistakes." }],
    },
    {
      type: "reveal",
      summary: "Why must a date be a string and not a number?",
      blocks: [{ type: "p", text: "`new Date` happily turns a number into a moment in 1970 or 2025, so a client could send a wrong value without any error. Accepting only ISO text with a `Z` makes every value explicit and in UTC, and anything else is a clear 400." }],
    },
    {
      type: "reveal",
      summary: "What is an orphan, and where do you prevent it in this step?",
      blocks: [{ type: "p", text: "An orphan is a record that points to a document that no longer exists. An assignment that points to a deleted playlist or screen would break the player. The DELETE routes of playlists and screens remove their assignments first with `deleteMany`." }],
    },

    { type: "h4", text: "Your notes for Step 8" },
    NOTES_TABLE([
      ["1. What", "One sentence each: an assignment, an ISO date, `$lt` and `$gt`, status 409, an orphan."],
      ["2. Why", "Why the overlap is checked on the server; why strict inequalities; why `deviceId` cannot be patched; why dates are text with `Z`."],
      ["3. Code from memory", "Close this page and write the model, `checkOverlap` and the POST route from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "Three requests and their answers: a 201, a 409 for an overlap and a 403 for someone else's screen."],
    ]),
    {
      type: "say",
      text: "An assignment links a screen and a playlist for a time window. The server validates the dates as UTC text, checks that I own both the screen and the playlist, and refuses any overlap on the same screen with a two-sided query, because a client-side check can be skipped. The screen cannot be changed by an update, and deleting a playlist or a screen deletes its assignments, so there are no orphans.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/assignments` and commit with the title `Add assignments with ownership and overlap checks`, in the `GIT.md` format. Check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_9: CastwiseSection = {
  id: "lab-step-9",
  group: "Phase 6: the mini CastWise server",
  level: "core",
  short: "Step 9: pairing codes (S)",
  heading: "Step 9: pairing a screen with a short code (S5)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** a new screen (the TV) has no account. It asks the server for a **six-digit code** and shows it. You type that code in the dashboard, and the server links the screen to your account. This is the S5 item of your list. You also meet three new ideas: a **TTL index** (the database deletes old documents by itself), a **retry on a duplicate key**, and a secret that only the screen knows.",
    },
    {
      type: "p",
      text: "**You will learn:** `crypto.randomInt`, a unique index and its error 11000, a TTL index, an atomic \"claim\" with `findOneAndUpdate`, a poll secret that is stored hashed, and a limit of three screens for each user.",
    },
    { type: "p", text: "**Before you start:** Step 8 works. Everything is in the `server` folder, and you test with Postman. The fake TV is only Postman calls with a header." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Open `models/Device.js` (step 7) and add one field: `tokenHash`, a string with `select: false`.",
        "Create `models/PairingCode.js` with the code, the hash of the poll secret, `expiresAt` (with the TTL index), `claimed`, and three fields that the claim fills in.",
        "Create `utils/pairing.js` with `createPairingCode()`: a random code, a retry on error 11000, and the poll secret.",
        "Add two more limiters to `middleware/rateLimit.js`: one for the status route and one for the claim route.",
        "Create `routes/pairing.js` with three routes: `POST /request`, `GET /status/:code` and `POST /claim`.",
        "Mount the router in `index.js` as `/api/pairing`, before the not-found handler.",
        "Test the 26 cases in the table, then wait two minutes and look at the collection in Atlas.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "diagram",
      label: "The pairing flow",
      text: "TV (no account)                Server                  You (signed in)\n   | POST /request  ------->  |                          |\n   | <-- code + poll secret   |  (stored: code, hash)    |\n   | shows 482913             |                          |\n   | GET /status/482913 ----> |  \"waiting\"               |\n   |                          | <---- POST /claim -------|\n   |                          |  code 482913, name       |\n   |                          |  creates the Device      |\n   | GET /status/482913 ----> |  \"paired\" + screen token |\n   |                          |  (the code is deleted)   |",
    },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["Which routes need a sign-in?", "Only `/claim`. `/request` and `/status` are called by the TV, which has no account yet.", "The TV is the one thing that cannot sign in. That is why the route is public and why it needs its own protection."],
        ["How is the code made?", "`crypto.randomInt(0, 1000000)`, turned into text and padded to six digits (`\"004817\"`).", "`Math.random` is predictable. `crypto` gives numbers that cannot be guessed from earlier ones. CastWise used `Math.random`."],
        ["What if two screens get the same code?", "The `code` field has a unique index. The second insert fails with error 11000, and the server tries a new code, up to 5 times.", "A six-digit code has only one million values, so a clash will happen sometimes."],
        ["How long does a code live?", "10 minutes. `expiresAt` holds the end time.", "A code on a screen is a secret. The shorter it lives, the less time anyone has to guess it."],
        ["Who deletes old codes?", "MongoDB, through a TTL index on `expiresAt`.", "No cleanup code, no cron job. The database does it. It is a good interview answer to \"how do you expire data?\""],
        ["Why does the TV need a poll secret?", "`/request` returns a long random `pollSecret` once. `/status` needs it in the header `x-poll-secret`.", "Without it, anyone who knows or guesses the six digits could read the status, and take the screen token. CastWise had exactly that issue."],
        ["Why is the secret stored hashed?", "Only its SHA-256 hash is stored.", "A leaked database must not contain a usable secret. Same idea as the refresh token of step 4."],
        ["How many screens may one user have?", "3. The claim answers 403 after that.", "It limits the damage of a stolen account, and it is a rule you can test."],
        ["What does the TV get at the end?", "A **screen token**: 32 random bytes. The server stores only its hash on the Device and gives the plain token once, then deletes the code.", "Later steps use it to let the TV talk to the server without an account."],
      ],
    },
    {
      type: "note",
      label: "The TTL index does not delete at once",
      text: "MongoDB checks TTL indexes about **every 60 seconds**. A code can stay in the collection up to a minute after it expired. So never trust the collection alone: every query that looks for a code also asks for `expiresAt` greater than now (`$gt: new Date()`).",
    },
    {
      type: "note",
      label: "Why the claim must be one atomic step",
      text: "If you first read the code (\"is it free?\") and then update it, two people could read at the same time and both win. `findOneAndUpdate` with the condition inside the filter (`claimed: false`) does the check and the change in one operation, so only one request gets the document and the other gets `null`.",
    },

    { type: "h4", text: "Part B: the two models" },
    {
      type: "p",
      text: "**1. The screen token.** In `models/Device.js` add `tokenHash` as a `String` with `select: false`, the same way you hid the password hash in step 3. A normal query never returns it.",
    },
    {
      type: "p",
      text: "**2. The pairing code.** Create `server/models/PairingCode.js`. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "server/models/PairingCode.js: fill in the blanks",
      text: 'import mongoose from "mongoose";\n\nconst pairingCodeSchema = new mongoose.Schema({\n  code: { type: String, required: true, ____: true },\n  pollSecretHash: { type: String, required: true },\n  expiresAt: { type: Date, required: true, index: { expireAfterSeconds: ____ } },\n  claimed: { type: Boolean, default: ____ },\n  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },\n  deviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Device" },\n  screenToken: String,\n});\n\nexport default mongoose.model("PairingCode", pairingCodeSchema);',
    },
    {
      type: "list",
      items: [
        "**`unique: true`** builds a unique index on `code`. A second document with the same code fails with error 11000.",
        "**`expireAfterSeconds: 0`** means \"delete the document when the clock passes the date in `expiresAt`\". The date itself says when, so the number of seconds is 0. A TTL index works only on a date field.",
        "**The plain `screenToken` sits in this document** until the TV reads it, because the server must hand it over once. The document lives at most 10 minutes (the TTL) and is deleted as soon as the TV reads it. Note this trade-off for the interview.",
        "**Indexes are built in the background** when the app starts. If you test the duplicate behaviour in the first second, the unique index may not exist yet. Your server connects first and listens after, so by the time you send requests it is ready.",
      ],
    },

    { type: "h4", text: "Part C: making the code, with a retry" },
    {
      type: "p",
      text: "Create `server/utils/pairing.js`. It exports `createPairingCode` and `hashSecret`. **You write it** from the outline.",
    },
    {
      type: "steps",
      items: [
        "**`hashSecret(value)`:** `crypto.createHash(\"sha256\").update(value).digest(\"hex\")`. You wrote the same line as `hashToken` in step 4. Reuse that function if you prefer.",
        "**`generateCode()`:** `String(crypto.randomInt(0, 1000000)).padStart(6, \"0\")`. The upper limit of `randomInt` is excluded, so this gives 0 to 999999. `padStart` turns `4817` into `\"004817\"`. The code is **text**, because a number would lose the leading zeros.",
        "**`createPairingCode()`:** make `pollSecret = crypto.randomBytes(24).toString(\"hex\")`. Then loop from 1 to 5. Inside, `try` to `PairingCode.create({ code: generateCode(), pollSecretHash: hashSecret(pollSecret), expiresAt: new Date(Date.now() + 10 * 60 * 1000) })` and return `{ doc, pollSecret }`. In `catch`, if `error.code !== 11000` throw the error again; otherwise let the loop try a new code. After the loop, throw `httpError(503, \"Could not make a code, try again\")`.",
      ],
    },
    {
      type: "code",
      label: "The loop of createPairingCode: fill in the blanks",
      text: 'for (let attempt = 1; attempt <= ____; attempt++) {\n  try {\n    const doc = await PairingCode.create({\n      code: generateCode(),\n      pollSecretHash: hashSecret(pollSecret),\n      expiresAt: new Date(Date.now() + 10 * 60 * ____),\n    });\n    return { doc, pollSecret };\n  } catch (error) {\n    if (error.code !== ____) throw error;\n  }\n}\nthrow httpError(503, "Could not make a code, try again");',
    },
    {
      type: "note",
      label: "Why not check first and then insert",
      text: "\"Look if the code exists, and insert if it does not\" has the same race as the claim: two requests can both see it free. Let the **unique index decide**, and handle its error. The database is the only place that sees every request.",
    },

    { type: "h4", text: "Part D: the limiters" },
    {
      type: "p",
      text: "These three routes are used by a TV or a stranger, so they all get a limit. Open `middleware/rateLimit.js` (step 6) and add three exports with the same options as before (`standardHeaders: \"draft-7\"`, `legacyHeaders: false`, the same `tooMany` message).",
    },
    {
      type: "table",
      head: ["Export", "Window", "Limit", "Why this number"],
      rows: [
        ["`requestLimiter`", "15 minutes", "20", "A TV restarts a few times. A script that fills the collection with codes is stopped."],
        ["`statusLimiter`", "1 minute", "60", "The TV asks every 3 seconds, which is 20 a minute. 60 leaves room, and guessing is blocked."],
        ["`claimLimiter`", "15 minutes", "20", "A person types a code a few times. A script that tries all one million codes is stopped."],
      ],
    },

    { type: "h4", text: "Part E: the three routes" },
    {
      type: "p",
      text: "Create `server/routes/pairing.js`. Import `express`, the two models (`PairingCode`, `Device`), `crypto`, `protect`, the three limiters, `httpError`, and your two helpers. Write a small `checkCode(code)` that throws `httpError(400, \"Code must be 6 digits\")` unless `code` is a string of exactly six digits (`/^\\d{6}$/`). The strict string check also refuses a number such as `123456`.",
    },
    {
      type: "table",
      head: ["Route", "What it does", "Answers"],
      rows: [
        ["`POST /request` (`requestLimiter`)", "`createPairingCode()`, then send `{ code, pollSecret, expiresAt }`. Public.", "201"],
        ["`GET /status/:code` (`statusLimiter`)", "`checkCode`. Read the header with `req.get(\"x-poll-secret\") ?? \"\"`. Find the document by `code` **and** `expiresAt: { $gt: new Date() }`. If it is missing, or the secret's hash is not equal to `pollSecretHash`, answer 404 `Code not found or expired` (the same message for both). If not claimed: `{ status: \"waiting\" }`. If claimed: delete the document, and send `{ status: \"paired\", deviceId, screenToken }`.", "200, or 400, or 404"],
        ["`POST /claim` (`claimLimiter`, then `protect`)", "Read `code` and `name` from `req.body ?? {}`. `checkCode`; the name must be text, not empty, at most 50 characters. Count the user's devices: 3 or more is 403. Claim the code. Make the screen token. Create the Device. Fill the code document. Send `{ device }` without the hash.", "201, or 400, 403, 404"],
      ],
    },
    {
      type: "p",
      text: "**The status route in detail.** Compare the two hashes with `crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b))`. It takes the same time whether the first or the last character differs, so an attacker cannot learn the secret from response times. Both values are SHA-256 hex strings of 64 characters, which `timingSafeEqual` requires (it throws on different lengths). Hash what the client sent first, then compare.",
    },
    {
      type: "p",
      text: "**The delete before the answer.** Delete with `PairingCode.deleteOne({ _id: doc._id })` and check `deletedCount`. If it is 0, another request already took the token, so answer 404. This way the plain token is handed over once only.",
    },
    {
      type: "p",
      text: "**The claim in detail.**",
    },
    {
      type: "steps",
      items: [
        "Check the count of the user's devices **before** the claim. If the limit is reached, the code stays free for someone else (you test this).",
        "Claim with one operation: `PairingCode.findOneAndUpdate({ code, claimed: false, expiresAt: { $gt: new Date() } }, { claimed: true, userId: req.user.id }, { returnDocument: \"after\" })`. If it returns `null`, throw 404 `Code not found or already used`. An unknown, expired and already used code give the same answer on purpose.",
        "Make `screenToken = crypto.randomBytes(32).toString(\"hex\")`. Create the Device with `userId: req.user.id`, the name and `tokenHash: hashSecret(screenToken)`.",
        "Store `deviceId` and `screenToken` on the code document and save it. That is what the next `/status` call hands to the TV.",
        "Answer 201 with the device. **A document you just created still has `tokenHash` in it** (`select: false` only hides it from queries). Remove it with `const { tokenHash, ...safe } = device.toObject()` and send `safe`.",
      ],
    },
    {
      type: "code",
      label: "The claim, the heart of it: fill in the blanks",
      text: 'const claimed = await PairingCode.____(\n  { code, claimed: false, expiresAt: { $____: new Date() } },\n  { claimed: true, userId: req.user.id },\n  { returnDocument: "____" }\n);\nif (!claimed) throw httpError(404, "Code not found or already used");',
    },
    {
      type: "list",
      items: [
        "**The limiter comes before `protect`** on the claim, so even requests without a token are counted.",
        "**The count and the claim are two steps.** Two claims at the same instant could pass the count and give a fourth screen. The simple version accepts this; a real system would count inside a transaction. Keep it for the interview.",
        "**If creating the Device fails after the claim**, the code is used and no screen exists. The user must ask the TV for a new code. Mention it, do not hide it.",
        "**Never put the poll secret in the URL.** Addresses are written in logs. A header is not.",
      ],
    },

    { type: "h4", text: "Part F: mount it" },
    {
      type: "p",
      text: "In `index.js` import the router and add `app.use(\"/api/pairing\", pairingRouter)` next to the other routers, before the not-found handler. Restart the server.",
    },

    { type: "h4", text: "Part G: test it" },
    {
      type: "p",
      text: "Use Ana and Bob. Where the table says \"TV\", send no token. For the TV calls that need the secret, add the header `x-poll-secret` with the value you got from `/request`. Keep the `code` and the `pollSecret` of the first request.",
    },
    {
      type: "table",
      head: ["Request", "Expected answer"],
      rows: [
        ["TV: POST `/api/pairing/request`", "201 with `code` (six digits, as text), `pollSecret` (48 characters) and `expiresAt` 10 minutes ahead"],
        ["Look in Atlas at the new document", "`pollSecretHash` of 64 characters, which is not the secret itself"],
        ["TV: GET `/status/<code>` with the right header", "200 `{ \"status\": \"waiting\" }`"],
        ["TV: the same with a wrong secret", "404 `Code not found or expired`"],
        ["TV: the same with no header", "404, the same message"],
        ["TV: GET `/status/000000` (a code that does not exist)", "404, the same message"],
        ["TV: GET `/status/abc`", "400 `Code must be 6 digits`"],
        ["POST `/claim` with no token", "401 `No token`"],
        ["Ana: POST `/claim` with `000000`", "404 `Code not found or already used`"],
        ["Ana: `/claim` with `12345`, and with the number `123456`", "400 `Code must be 6 digits` for both"],
        ["Ana: `/claim` with the real code and no name, and with a name of 51 characters", "400 `Name is required (up to 50 characters)`"],
        ["Ana: `/claim` with the real code, the name `Lobby`, and an extra `userId` of Bob", "201 with the device. `userId` is Ana's, and there is no `tokenHash` in the answer"],
        ["Bob: `/claim` with the same code", "404 `Code not found or already used`"],
        ["TV: GET `/status/<code>` with the right header", "200 `paired`, with `deviceId` and a `screenToken` of 64 characters"],
        ["TV: the same request again", "404 (the code was deleted when the token was handed over)"],
        ["In Atlas, read the Device with its `tokenHash`", "It equals the SHA-256 of the screen token (check with any SHA-256 tool)"],
        ["Ana pairs two more screens, `Hall` and `Lab` (a new code each time)", "201 for both"],
        ["Ana pairs a fourth screen", "403 `Screen limit reached (3)`"],
        ["Bob claims the code that Ana's refused claim used", "201 (the refusal did not use the code)"],
        ["In Atlas, insert by hand a code with `expiresAt` one minute ago, then Ana (or Bob) claims it", "404 `Code not found or already used`, even though the document still exists"],
        ["Wait up to two minutes, then look at that document again", "It is gone (the TTL index)"],
        ["Make two codes, and in Atlas change the second to the value of the first", "Atlas refuses with `E11000 duplicate key error` (the unique index works)"],
        ["TV: GET `/status/123456` more than 60 times in one minute", "429 `Too many attempts. Try again later`, with a `Retry-After` header"],
        ["TV: POST `/request` more than 20 times in 15 minutes", "429, the same message"],
        ["Ana: `/claim` more than 20 times in 15 minutes", "429, the same message"],
        ["Restart the server and ask for a new code", "It works (the limiters reset on a restart)"],
      ],
    },
    {
      type: "note",
      label: "Testing the retry",
      text: "A clash of two random six-digit codes is rare, so you will not see the retry in normal use. To see it, temporarily make `generateCode` return `\"111111\"` always. The first request works, and the second one tries 5 times, then answers 503 `Could not make a code, try again`. Put the real function back afterwards.",
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the answer shown.",
        "A code can be claimed once, by one user, within 10 minutes, and an expired code is refused even before MongoDB removes it.",
        "The TV reads the screen token once, and the database holds only hashes of the poll secret and of the screen token (the plain token stays only until it is read).",
        "A fourth screen is refused and does not use up the code.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`MongoServerError: E11000 duplicate key error collection: ... index: code_1 dup key: { code: \"111111\" }`", "Two documents got the same code (this is the unique index working)", "In `createPairingCode`, catch it when `error.code === 11000` and try a new code. Do not let it reach the user."],
        ["`MongoServerError: An equivalent index already exists with the same name but different options` (code 85, `IndexOptionsConflict`)", "You first created the index with other options (for example without `expireAfterSeconds`) and then changed the schema", "Mongoose does not change an existing index. In Atlas open the collection, Indexes, drop `expiresAt_1`, and restart the server. Or drop the collection while you are still testing."],
        ["The expired code is still found", "The TTL monitor runs about once a minute, so the document is still there", "Add `expiresAt: { $gt: new Date() }` to the query. Do not rely on the deletion."],
        ["The TTL index never deletes anything", "The field is not a date (for example text), or the index was not created", "Check in Atlas that `expiresAt` shows as a date, and that the index `expiresAt_1` lists `expireAfterSeconds: 0`."],
        ["The code on the screen has four or five digits, like `4817`", "The number was not padded, or the code was kept as a number", "Turn the number into text and pad it to six digits with `padStart`."],
        ["`RangeError [ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH]: Input buffers must have the same byte length`", "`timingSafeEqual` got two strings of different length", "Hash the client's value first, so both are 64 characters, then compare."],
        ["`TypeError [ERR_INVALID_ARG_TYPE]: The \"data\" argument must be of type string or an instance of Buffer, TypedArray, or DataView. Received undefined`", "`req.get(\"x-poll-secret\")` is `undefined` when the header is missing", "Write `req.get(\"x-poll-secret\") ?? \"\"`."],
        ["`ValidationError: PairingCode validation failed: expiresAt`, followed by the words: Path expiresAt is required", "A document was created without the end time", "Set `expiresAt` in `create`."],
        ["The answer of `/claim` shows `tokenHash`", "`select: false` hides a field from queries only. A document you just created still has it", "Send `device.toObject()` without that field (the destructuring in Part E)."],
        ["Two claims on one code both succeed", "You read the code first and updated after", "Use one `findOneAndUpdate` with `claimed: false` in the filter."],
        ["`TypeError: Cannot read properties of null (reading 'screenToken')`", "You read the claimed document without checking that it exists", "Throw the 404 when `findOneAndUpdate` returns `null`."],
        ["Every `/status` call answers 429 while you test", "Your testing used up the 60 requests of the minute", "Wait a minute, or restart the server, or raise the limit while you test."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `mongodb ttl index expireAfterSeconds 0`, `mongoose unique index E11000`, and `node crypto randomInt`. The MongoDB manual page \"Expire Data from Collections by Setting TTL\" is short and has a note about the 60 second check.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why `crypto.randomInt` and not `Math.random`?",
      blocks: [{ type: "p", text: "`Math.random` is not built to be secret: its numbers can be predicted if someone sees enough of them. `crypto.randomInt` uses the operating system's secure source, so a code cannot be guessed from earlier ones. A pairing code opens access to an account, so it must be unpredictable." }],
    },
    {
      type: "reveal",
      summary: "Two screens get the same code at the same moment. What happens, and how do you handle it?",
      blocks: [{ type: "p", text: "The unique index lets the first insert in and refuses the second with error 11000. The code catches that error and generates a new code, up to five times. The check is done by the database and not by a \"does it exist\" query, because two requests could both pass such a query at the same time." }],
    },
    {
      type: "reveal",
      summary: "What is a TTL index, and why must you still check `expiresAt` in your query?",
      blocks: [{ type: "p", text: "A TTL index tells MongoDB to delete a document when the date in an indexed field has passed. A background task does it about once a minute, so an expired document can live up to a minute longer. A query that must not return expired data therefore adds its own condition on the date." }],
    },
    {
      type: "reveal",
      summary: "Why is the claim one `findOneAndUpdate` and not a find followed by a save?",
      blocks: [{ type: "p", text: "With a find and then a save, two requests can both read the code as free and both claim it. With one `findOneAndUpdate` whose filter contains `claimed: false`, MongoDB checks and changes the document in one step, so only one request gets it and the other gets `null`." }],
    },
    {
      type: "reveal",
      summary: "Why does `/status` need a poll secret, and why is it stored hashed?",
      blocks: [{ type: "p", text: "The code is only six digits and is shown on a screen, so anyone could try it. Without a secret, a stranger who guesses a paired code could read the status and take the screen token. The secret is known only to the TV that asked for the code. It is stored as a hash, so a leaked database does not give a usable secret." }],
    },
    {
      type: "reveal",
      summary: "Why do a wrong secret, an unknown code and an expired code all answer the same 404?",
      blocks: [{ type: "p", text: "Different answers would tell an attacker which codes exist. One message gives them nothing to learn from. It is the same idea as the same 401 for a wrong email and a wrong password in step 3." }],
    },

    { type: "h4", text: "Your notes for Step 9" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a pairing code, a TTL index, a unique index, error 11000, an atomic claim, a poll secret, a screen token."],
      ["2. Why", "Why `crypto.randomInt`; why the database decides about duplicates; why the claim is one operation; why the secret is hashed; why the three limiters have those numbers."],
      ["3. Code from memory", "Close this page and write the model, `createPairingCode` and the claim from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "The whole story as requests and answers: request, waiting, claim, paired, and the 404 on the second read."],
    ]),
    {
      type: "say",
      text: "A new screen asks the server for a six-digit code made with `crypto.randomInt`. The code lives ten minutes: a TTL index removes it, and every query also checks the date because the deletion can lag by a minute. A unique index rejects duplicates and the server retries. The owner claims the code with one atomic update, the number of screens is limited to three, and the screen reads a one-time token with a secret that is stored hashed.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/pairing-codes` and commit with the title `Add screen pairing with short codes and a TTL index`, in the `GIT.md` format. Check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_10: CastwiseSection = {
  id: "lab-step-10",
  group: "Phase 6: the mini CastWise server",
  level: "core",
  short: "Step 10: the manifest (S)",
  heading: "Step 10: the manifest composer, what a screen plays right now (S6)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** a screen should not have to think. It asks \"what do I play now?\" and gets a plain list. You write the **composer**: a function that finds the assignment that is active at a given moment, loads its playlist with the content filled in, drops the **skipped slots**, and returns a **manifest**. This is the S6 item of your list. The next steps (MQTT) will send this manifest to the screens.",
    },
    {
      type: "p",
      text: "**You will learn:** `populate` and what it does with a missing reference, working with positions in a list, a half-open time window (`begin` included, `end` excluded), a version stamp that tells whether the manifest changed, and why the server decides and the screen only obeys.",
    },
    { type: "p", text: "**Before you start:** Steps 7, 8 and 9 work (content, playlists, screens and assignments). Everything is in the `server` folder, and you test with Postman." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Move `parseDate` from `routes/assignments.js` into a new file `utils/dates.js`, export it, and import it in both places.",
        "Create `utils/manifest.js` with `composeManifest(deviceId, at)`.",
        "Inside it, find the active assignment with the half-open rule, and answer an empty manifest when there is none.",
        "Load the playlist with `populate`, keeping the empty places (`retainNullValues`), and drop the skipped slots by position.",
        "Add the `version` stamp and `nextChangeAt` to the answer.",
        "In `routes/devices.js` add `GET /:id/manifest` with an optional `?at=` date.",
        "Test the 16 cases in the table, with two users.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["What is a manifest?", "The list of what one screen plays now: `{ deviceId, at, playlistId, version, items, nextChangeAt }`.", "The screen needs no knowledge of users, playlists or dates. It plays the list it was given."],
        ["Which assignment is active?", "The one with `beginDT <= at` and `endDT > at`.", "Half-open window: the start is included and the end is not. At exactly 12:00 the first window (09:00 to 12:00) has ended and the second (12:00 to 15:00) has begun, so exactly one is active."],
        ["What if nothing is active?", "An empty list, `playlistId: null`, and `nextChangeAt` set to the start of the next assignment (or `null`).", "An empty manifest is a valid answer, not an error. The screen shows nothing and asks again at `nextChangeAt`."],
        ["What are skipped slots?", "Positions in the playlist (0 is the first) that are temporarily not played.", "You can hide one item without removing it from the playlist."],
        ["What is `version`?", "The first 12 characters of a SHA-256 hash of the playlist id and the item ids.", "A screen that already has this version does nothing. A new version means the list changed."],
        ["What is `nextChangeAt`?", "The end of the active assignment, or the start of the next one.", "It tells the screen when to ask again, so it does not ask every second."],
        ["Why `?at=` on the route?", "It asks \"what would play at this moment?\".", "You can test every case now, without waiting for the clock. The TV will not use it."],
      ],
    },
    {
      type: "note",
      label: "Skipped slots are positions, so position must not move",
      text: "`populate` **removes** a reference whose document no longer exists. If you skip by position **after** that, every item after the missing one moves one place down, and you skip the wrong item. Keep the empty places while you filter (`retainNullValues: true`), skip by position, and only then drop the empty ones. You will see this in the test table.",
    },

    { type: "h4", text: "Part B: move parseDate" },
    {
      type: "p",
      text: "You wrote `parseDate` in step 8, inside `routes/assignments.js`. Now two files need it, so give it a home. Create `server/utils/dates.js`, move the function there, and put `export` before it. It needs `httpError` from `./owned.js`. In `routes/assignments.js` delete the function and import it: `import { parseDate } from \"../utils/dates.js\"`. Run the step 8 tests again: nothing may change.",
    },

    { type: "h4", text: "Part C: the composer" },
    {
      type: "p",
      text: "Create `server/utils/manifest.js`. It exports one function, `composeManifest(deviceId, at)`, and does no request or response work, so the next steps can reuse it. **You write it** from the outline.",
    },
    {
      type: "steps",
      items: [
        "Import `crypto`, and the models `Assignment` and `Playlist`.",
        "Start with the empty answer: `{ deviceId, at, playlistId: null, version: null, items: [], nextChangeAt: null }`.",
        "**The active assignment:** `Assignment.findOne({ deviceId, beginDT: { $lte: at }, endDT: { $gt: at } })`. `$lte` means \"less than or equal\".",
        "**If there is none:** find the next one with `Assignment.findOne({ deviceId, beginDT: { $gt: at } }).sort({ beginDT: 1 })`. Set `nextChangeAt` to its `beginDT`, or leave `null`. Return the empty answer.",
        "**If there is one:** set `nextChangeAt` to its `endDT`. Load the playlist with `Playlist.findById(...).populate({ path: \"contentItems\", options: { retainNullValues: true } })`. If the playlist is missing, return what you have.",
        "**Skip by position:** `playlist.contentItems.filter((item, index) => item && !playlist.skippedSlots.includes(index))`. The `item &&` drops an empty place. Then `map` each item to `{ id: item._id, type: item.type, text: item.text }`, so the screen gets only what it needs.",
        "**The version:** `crypto.createHash(\"sha256\").update(JSON.stringify([playlist._id, ids])).digest(\"hex\").slice(0, 12)`, where `ids` is the list of the item ids.",
        "Set `playlistId`, `items` and `version`, and return the manifest.",
      ],
    },
    {
      type: "code",
      label: "The composer, the heart of it: fill in the blanks",
      text: 'export async function composeManifest(deviceId, at) {\n  const manifest = { deviceId, at, playlistId: null, version: null, items: [], nextChangeAt: null };\n\n  const current = await Assignment.findOne({\n    deviceId,\n    beginDT: { $____: at },\n    endDT: { $____: at },\n  });\n\n  if (!current) {\n    const next = await Assignment.findOne({ deviceId, beginDT: { $gt: at } }).sort({ beginDT: ____ });\n    manifest.nextChangeAt = next ? next.beginDT : null;\n    return manifest;\n  }\n\n  manifest.nextChangeAt = current.____;\n  const playlist = await Playlist.findById(current.playlistId).populate({\n    path: "contentItems",\n    options: { ____: true },\n  });\n  if (!playlist) return manifest;\n\n  const items = playlist.contentItems\n    .filter((item, index) => item && !playlist.skippedSlots.____(index))\n    .map((item) => ({ id: item._id, type: item.type, text: item.text }));\n  // version, playlistId and items go into the manifest here\n  return manifest;\n}',
    },
    {
      type: "list",
      items: [
        "**One query for the next assignment is enough**, because you sort by `beginDT` ascending and take the first.",
        "**The same item may appear twice** in a playlist, and the manifest keeps both. That is on purpose: the owner chose it.",
        "**The manifest holds copies** of `type` and `text`, not the whole documents. CastWise sent the whole documents, which made the message big and leaked fields. Send only what the screen needs.",
        "**`skippedSlots` can contain numbers that do not exist** (such as 9 or -1). `includes` simply never matches them, so they do no harm.",
      ],
    },

    { type: "h4", text: "Part D: the route" },
    {
      type: "p",
      text: "In `routes/devices.js` import `composeManifest` and `parseDate`, and add the route next to the other screen routes. The router already has `protect`.",
    },
    {
      type: "table",
      head: ["Route", "What it does", "Answers"],
      rows: [
        ["`GET /api/devices/:id/manifest`", "`getOwned(Device, req.params.id, req.user.id)`. If `req.query.at` is `undefined`, use `new Date()`, otherwise `parseDate(req.query.at, \"at\")`. Send `{ manifest: await composeManifest(device._id, at) }`.", "200, or 400, 401, 403, 404"],
      ],
    },
    {
      type: "note",
      label: "Who may call this",
      text: "Here only the owner may ask, because the route uses `protect`. The screen itself will use a different route in the MQTT steps, where the manifest is sent to it. The function is the same, only the way to ask is different.",
    },

    { type: "h4", text: "Part E: test it" },
    {
      type: "p",
      text: "**Set up (as Ana):** two screens, Lobby and Hall. Four content items: `One`, `Two`, `Three`, `Four`. A playlist `Morning` with all four in that order and `skippedSlots` of `[1]` (use PATCH from step 7). A playlist `Evening` with `Four` twice. Two assignments on Lobby (from step 8): Morning from `2026-12-10T09:00:00Z` to `2026-12-10T12:00:00Z`, and Evening from `12:00` to `15:00` the same day. Then send the requests below. Replace the screen ids with yours.",
    },
    {
      type: "table",
      head: ["Request (GET `/api/devices/<Lobby>/manifest...`)", "Expected answer"],
      rows: [
        ["`?at=2026-12-10T10:00:00Z`", "200. Items `One`, `Three`, `Four` (slot 1 is skipped). `playlistId` is set, `version` has 12 characters, `nextChangeAt` is `12:00`"],
        ["`?at=2026-12-10T09:00:00Z`", "The same as above (the start is included)"],
        ["`?at=2026-12-10T12:00:00Z`", "Items `Four`, `Four`, `nextChangeAt` `15:00`, and another `version`"],
        ["`?at=2026-12-10T08:00:00Z`", "Items empty, `playlistId` `null`, `version` `null`, `nextChangeAt` `09:00`"],
        ["`?at=2026-12-10T15:00:00Z`", "Items empty, `nextChangeAt` `null` (the end is excluded, and no assignment follows)"],
        ["Hall, which has no assignment", "Items empty, `nextChangeAt` `null`"],
        ["Lobby with no `at`, when the date is before 10 December", "Items empty, `nextChangeAt` `2026-12-10T09:00:00.000Z`"],
        ["`?at=tomorrow`", "400 `at must be a date such as 2026-12-10T09:00:00Z`"],
        ["Lobby with no token", "401 `No token`"],
        ["Lobby as Bob", "403 `Not allowed`"],
        ["`/api/devices/abc/manifest`", "400 `Invalid id`"],
        ["`?at=...T10:00:00Z` and then `?at=...T11:00:00Z`", "The same `version` in both (same list, only the time moved)"],
        ["PATCH `Morning` with `skippedSlots` `[]`, then ask at 10:00", "All four items, and a new `version`"],
        ["PATCH `Morning` with `skippedSlots` `[0, 9, -1]`, then ask at 10:00", "`Two`, `Three`, `Four` (9 and -1 do not exist and are ignored)"],
        ["PATCH `Morning` with `[1]`, delete `One` (step 7), then ask at 10:00", "`Two`, `Four`. Look closely: the playlist is now `Two`, `Three`, `Four`, so position 1 is `Three`. **Positions move when an item is removed.** Note it for your notes and for the interview"],
        ["In Atlas delete the content `Three` by hand (the playlist still points to it), set `skippedSlots` to `[2]`, ask at 10:00", "Only `Two`. The missing place kept its position, so `Four` at position 2 was the one skipped"],
      ],
    },
    {
      type: "note",
      label: "The honest limit of skipped slots",
      text: "Skipped slots are positions, so a change in the list can move them. A safer design stores the **content ids** to skip, not positions. CastWise used positions, and so does this step, because the S6 item is about the composer. If an interviewer asks what you would improve, this is a good answer.",
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the answer shown.",
        "At exactly the end of one assignment and the start of the next, exactly one of them is active.",
        "The manifest never contains a whole document, only `id`, `type` and `text`.",
        "An empty manifest is a normal answer with a `nextChangeAt`, and never an error.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`MissingSchemaError: Schema hasn't been registered for model \"Content\".`", "`populate` needs the `Content` model to be loaded, and no file imported it", "Import the model somewhere that runs, for example `import \"../models/Content.js\"` at the top of `utils/manifest.js`."],
        ["`TypeError: Cannot read properties of null (reading 'contentItems')`", "The playlist was deleted, and `findById` answered `null`", "Check `if (!playlist) return manifest;` before you read it."],
        ["`RangeError: Invalid time value`", "A date was invalid when you called `toISOString()`", "Always use `parseDate`, and check `Number.isNaN(date.getTime())`."],
        ["At exactly 09:00 the manifest is empty", "You used `$lt` instead of `$lte` for `beginDT`", "The start is included: `$lte`."],
        ["At exactly 12:00 two assignments match, or none does", "You used `$lte` for both ends, or `$lt` for both", "`beginDT` uses `$lte`, `endDT` uses `$gt`."],
        ["The wrong item is skipped", "You skipped after `populate` dropped a missing item, so the positions moved", "Use `retainNullValues: true`, and filter by position before you drop the empty places."],
        ["Nothing is skipped", "You compared the item (or its id) with `skippedSlots`, which holds numbers", "Compare the **index**: `filter((item, index) => ...)`."],
        ["The answer has long documents with `__v` and dates", "You sent the populated documents", "`map` them to `{ id, type, text }`."],
        ["`Cast to ObjectId failed for value \"abc\"`", "The id was not checked", "`getOwned` already answers 400. Use it."],
        ["`ReferenceError: crypto is not defined`", "The `crypto` import is missing", "`import crypto from \"crypto\"`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `mongoose populate retainNullValues`, `mongodb find the document active at a given time`, and `javascript array filter index`.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why is the active window `begin <= at < end` and not `<=` on both sides?",
      blocks: [{ type: "p", text: "With `<=` on both sides, a moment that is the end of one assignment and the start of the next would match both, and the screen would not know which to play. With the end excluded, every moment belongs to at most one window, and back-to-back windows work." }],
    },
    {
      type: "reveal",
      summary: "What does `populate` do with a reference whose document is gone, and why does it matter here?",
      blocks: [{ type: "p", text: "It removes that place from the array, so the list becomes shorter and every later item moves one position down. Skipped slots are positions, so the wrong item would be skipped. `retainNullValues: true` keeps an empty place, so positions stay as they were until you have filtered." }],
    },
    {
      type: "reveal",
      summary: "What are `version` and `nextChangeAt` for?",
      blocks: [{ type: "p", text: "`version` is a short hash of what the screen will play. If it is the same as the one the screen already has, nothing needs to change. `nextChangeAt` says when the answer will change by itself (an assignment ends or starts), so the screen asks again then and not every second." }],
    },
    {
      type: "reveal",
      summary: "Why does the composer return only `id`, `type` and `text`?",
      blocks: [{ type: "p", text: "The screen needs only what it plays. Whole documents are bigger, slow down the message, and may carry fields that the screen has no right to see, such as the owner id. Sending a small, fixed shape is also easier to keep stable." }],
    },
    {
      type: "reveal",
      summary: "Why is an empty manifest not an error?",
      blocks: [{ type: "p", text: "A screen with nothing scheduled is a normal situation, for example at night. An error would make the screen think something broke and retry or show a failure. An empty list with the time of the next change tells it exactly what to do." }],
    },

    { type: "h4", text: "Your notes for Step 10" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a manifest, the half-open window, a skipped slot, `populate`, `version`, `nextChangeAt`."],
      ["2. Why", "Why the server decides what plays; why the end is excluded; why positions must be kept while you filter; why the manifest holds copies."],
      ["3. Code from memory", "Close this page and write `composeManifest` from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "Three requests with `?at=` and their answers: inside a window, exactly at a boundary, and outside every window."],
    ]),
    {
      type: "say",
      text: "The composer finds the assignment that is active at a given moment, using a window where the start is included and the end is not, loads its playlist with the content filled in, skips the hidden positions, and returns a small manifest with a version and the time of the next change. An empty list is a normal answer. The weak point is that skipped slots are positions, so removing an item can move them, and I would store content ids instead.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/manifest-composer` and commit with the title `Add the manifest composer for what a screen plays now`, in the `GIT.md` format. Check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_11: CastwiseSection = {
  id: "lab-step-11",
  group: "Phase 6: the mini CastWise server",
  level: "core",
  short: "Step 11: the RSS proxy (S)",
  heading: "Step 11: the RSS proxy and the guard against SSRF (S12)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** a screen can show a news line from an RSS feed. The browser cannot read most feeds directly, so the **server fetches the feed for the user** and sends back a small list. That is a **proxy**. A proxy that fetches **any address a user sends** is dangerous: the user can make your server call things only your server can reach. This attack is **SSRF** (server-side request forgery). This is the S12 item of your list, and the step is mostly about the guard.",
    },
    {
      type: "p",
      text: "**You will learn:** what SSRF is and why it matters on a cloud host, how to refuse private addresses in the **right place** (at connection time, not only in the text of the address), limits on size and time, careful redirect handling, and a small RSS parser.",
    },
    { type: "p", text: "**Before you start:** Steps 5 to 7 work (`protect`, the rate limit file and `httpError`). Everything is in the `server` folder. You need internet to test a real feed, and Postman." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Create `utils/ssrf.js` with a `BlockList` of private ranges, `isPrivateAddress(ip)` and `safeLookup`.",
        "Create `utils/feed.js` with `checkUrl(url)`, `requestOnce(url)` (size limit, time limit, no automatic redirects) and `fetchFeedText(address)` (up to 3 redirects, each checked again).",
        "Create `utils/rss.js` with `parseFeed(xml)`.",
        "Add `rssLimiter` to `middleware/rateLimit.js`.",
        "Create `routes/rss.js` with `GET /` and mount it in `index.js` as `/api/rss`, behind `protect`.",
        "Test the 19 cases of phase 1 (guard on) and install the fake feed server for the 10 cases of phase 2.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "p",
      text: "**What SSRF is.** Your server lives inside a network. On Render, or on any cloud host, it can reach things a visitor cannot: `localhost`, other machines of the host, and a special address `169.254.169.254` that many clouds use to give a machine its **secret credentials**. If a user sends `?url=http://169.254.169.254/...` and your proxy fetches it, the answer comes back to the user. The attacker never touched the private network. Your server did it for them.",
    },
    {
      type: "table",
      head: ["Layer", "What it checks", "What it stops"],
      rows: [
        ["1. The text of the address", "Only `http` and `https`; no user name or password; port empty, 80 or 443.", "`file:///...`, `ftp://`, services on odd ports, tricks with `user@host`."],
        ["2. A literal IP address", "If the host is an IP, test it against the private ranges.", "`127.0.0.1`, `10.0.0.5`, `[::1]`. The URL parser also turns `2130706433` and `0x7f.1` into `127.0.0.1`, so they are caught here."],
        ["3. The name lookup, at connection time", "When the server turns a name into an IP, `safeLookup` tests the **real** answer.", "`localhost`, and a name that **you do not control** but points to a private IP (an attacker's own domain with a DNS record of `10.0.0.5`)."],
        ["4. Redirects", "No automatic redirects. Follow at most 3, and run layers 1 to 3 again for each.", "A public address that answers `302` to `http://169.254.169.254/`."],
        ["5. Size and time", "At most 1,000,000 bytes and 8 seconds in total.", "A huge answer that fills the memory, and a server that sends one byte a second to keep you waiting."],
        ["6. The answer", "Return a small list of `title`, `link` and `date`, only text, and only `http` or `https` links.", "Leaking the raw body of any internal page, and `javascript:` links."],
      ],
    },
    {
      type: "note",
      label: "Why layer 3 is the important one",
      text: "Checking only the text is not enough. `evil.example.com` looks harmless, but its DNS can point to `127.0.0.1`. And a check done **before** the connection can be fooled if the name answers differently the second time (**DNS rebinding**). So the check is placed **inside the lookup that the connection itself uses**: the address that was tested is the address that is connected. One more detail: Node does **not** call the lookup for an address that is already an IP, which is why layer 2 exists.",
    },
    {
      type: "note",
      label: "What this guard does not cover",
      text: "It does not stop a name that resolves to a public address of a service you should not call, and it does not cover `64:ff9b::/96` (a translation range). It is a solid base for a lab. In production you also place the server in a network that has no access to private services. Say both in the interview.",
    },

    { type: "h4", text: "Part B: the private ranges" },
    {
      type: "p",
      text: "Create `server/utils/ssrf.js`. Node has a built-in `net.BlockList` that stores ranges and answers `check(address, family)`. It also understands an IPv4 address written inside IPv6 (`::ffff:10.0.0.1`). **You write it** from the outline.",
    },
    {
      type: "table",
      head: ["Range", "What it is"],
      rows: [
        ["`0.0.0.0/8`", "\"This network\", which many systems treat as the local machine"],
        ["`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`", "Private networks"],
        ["`100.64.0.0/10`", "Shared address space of some providers"],
        ["`127.0.0.0/8`", "Loopback (`localhost`)"],
        ["`169.254.0.0/16`", "Link-local, and the cloud metadata address"],
        ["`192.0.0.0/24`, `198.18.0.0/15`", "Reserved and test ranges"],
        ["`224.0.0.0/4`, `240.0.0.0/4`", "Multicast and reserved"],
        ["IPv6: `::`, `::1`, `fc00::/7`, `fe80::/10`, `ff00::/8`", "Unspecified, loopback, private, link-local, multicast"],
      ],
    },
    {
      type: "code",
      label: "server/utils/ssrf.js: fill in the blanks",
      text: 'import dns from "node:dns";\nimport net from "node:net";\n\nconst blocked = new net.BlockList();\nblocked.addSubnet("10.0.0.0", ____, "ipv4");\nblocked.addSubnet("127.0.0.0", 8, "ipv4");\nblocked.addSubnet("169.254.0.0", 16, "ipv4");\nblocked.addSubnet("::1", ____, "ipv6");\n// ...add the other ranges of the table in the same way\n\nexport function isPrivateAddress(ip) {\n  const family = net.isIP(ip); // 0 when it is not an IP, 4 or 6\n  if (family === ____) return true; // refuse anything that is not an address\n  return blocked.check(ip, family === 6 ? "ipv6" : "ipv4");\n}\n\nexport function safeLookup(hostname, options, callback) {\n  dns.lookup(hostname, options, (error, address, family) => {\n    if (error) return callback(error);\n    // with options.all the answer is a list of { address, family }, otherwise one string\n    const list = Array.isArray(address) ? address : [{ address, family }];\n    if (list.some((entry) => isPrivateAddress(entry.____))) {\n      const blockedError = new Error("Blocked address");\n      blockedError.code = "BLOCKED_ADDRESS";\n      return callback(blockedError);\n    }\n    callback(null, address, family);\n  });\n}',
    },
    {
      type: "list",
      items: [
        "**Give back what you received.** Newer Node versions call the lookup with `all: true` and expect a **list**. Passing back one string is a mistake (see the errors table). The code above passes `address` unchanged, so it works for both shapes.",
        "**Refuse when any answer is private.** A name can return several addresses. If one of them is private, refuse them all.",
        "**`BLOCKED_ADDRESS` is your own code.** The route will turn it into a 400.",
      ],
    },

    { type: "h4", text: "Part C: fetching with limits" },
    {
      type: "p",
      text: "Create `server/utils/feed.js` with the Node modules `node:http` and `node:https`, not `fetch`, because they accept the `lookup` option that makes layer 3 possible. Import `net`, `httpError`, and your two helpers. Three constants: `MAX_BYTES = 1_000_000`, `TOTAL_MS = 8000`, `MAX_REDIRECTS = 3`.",
    },
    {
      type: "p",
      text: "**1. `checkUrl(url)` (layers 1 and 2).** It takes a `URL` object and throws `httpError(400, ...)`. In this order:",
    },
    {
      type: "steps",
      items: [
        "**The development exception (explained below):** `const devHost = process.env.NODE_ENV === \"production\" ? undefined : process.env.DEV_FEED_HOST;` and `if (devHost && url.host === devHost) return;`.",
        "If `url.protocol` is not `\"http:\"` and not `\"https:\"`: 400 `Only http and https addresses are allowed`.",
        "If `url.username` or `url.password` is set: 400 `Addresses with a user name or password are not allowed`.",
        "If `url.port` is not `\"\"`, `\"80\"` or `\"443\"`: 400 `Only the ports 80 and 443 are allowed`.",
        "Take the host without the square brackets of an IPv6 address: `url.hostname.replace(/^\\[|\\]$/g, \"\")`. If `net.isIP(host) !== 0` and `isPrivateAddress(host)`: 400 `That address cannot be used`.",
      ],
    },
    {
      type: "note",
      label: "The development exception, and why it is narrow",
      text: "To test the size, time and redirect rules you need a feed that you control, and that feed runs on `127.0.0.1`, which the guard refuses. So one **exact** host and port, written in the environment variable `DEV_FEED_HOST` (for example `127.0.0.1:4000`), skips the checks, and only when `NODE_ENV` is not `production`. It is not a switch that turns the guard off: every other address is still checked, including a redirect from the fake feed to somewhere else. Never set it on Render.",
    },
    {
      type: "p",
      text: "**2. `requestOnce(url)`.** It returns a promise and makes **one** request. Build it with `lib.get(url, options, callback)`, where `lib` is `https` for `https:` and `http` otherwise.",
    },
    {
      type: "steps",
      items: [
        "Options: `lookup: safeLookup`, `signal: AbortSignal.timeout(TOTAL_MS)` (the whole request, including the body, is cancelled after 8 seconds), and `headers` with `Accept` and a `User-Agent`. Some feed servers refuse a request without a `User-Agent`.",
        "In the callback, read `response.statusCode`. If it is 300 to 399 and there is a `location` header: call `response.resume()` (it throws the body away) and **resolve** `{ redirect: new URL(response.headers.location, url) }`. The second argument of `new URL` makes a relative `Location` such as `/good` absolute.",
        "If the status is not 200: `response.resume()` and reject with `httpError(502, \"The feed answered with status \" + status)`.",
        "If the `content-type` header does not contain `\"xml\"`: reject with `httpError(502, \"The address did not return an XML feed\")`. This stops you from relaying an internal HTML page.",
        "Collect the chunks of the body in an array and add their lengths. When the total is above `MAX_BYTES`, call `response.destroy()` and reject with `httpError(502, \"The feed is too large\")`.",
        "On `\"end\"`, resolve `{ text: Buffer.concat(chunks).toString(\"utf8\") }`.",
        "On the request's `\"error\"` event: `error.code === \"BLOCKED_ADDRESS\"` gives 400 `That address cannot be used`; `error.name === \"AbortError\"` gives 502 `The feed took too long`; anything else gives 502 `Could not read the feed`. Never put the original error message in the answer: it can reveal what is on your network.",
      ],
    },
    {
      type: "code",
      label: "The shape of requestOnce: fill in the blanks",
      text: 'function requestOnce(url) {\n  return new Promise((resolve, reject) => {\n    const lib = url.protocol === "https:" ? https : http;\n    const request = lib.get(\n      url,\n      { lookup: ____, signal: AbortSignal.timeout(TOTAL_MS), headers: { /* Accept and User-Agent */ } },\n      (response) => {\n        const status = response.statusCode ?? 0;\n        if (status >= 300 && status < 400 && response.headers.location) {\n          response.resume();\n          return resolve({ redirect: new URL(response.headers.____, url) });\n        }\n        // status 200 and content-type checks, then the body with the size limit\n      }\n    );\n    request.on("error", (error) => {\n      // BLOCKED_ADDRESS -> 400, AbortError -> 502 too long, else 502\n    });\n  });\n}',
    },
    {
      type: "p",
      text: "**3. `fetchFeedText(address)` (layer 4).** Export it. Turn the text into a `URL` with `new URL(address)` inside `try`; on an error throw `httpError(400, \"url must be a full address such as https://example.com/feed.xml\")`. Then loop `hop` from 0 to `MAX_REDIRECTS`: run `checkUrl(url)`, `await requestOnce(url)`, and if the result has `text` return it; otherwise set `url = result.redirect` and loop. After the loop throw `httpError(502, \"Too many redirects\")`. Because `checkUrl` runs for **every** hop, a redirect to a private address is refused like a direct request.",
    },
    {
      type: "list",
      items: [
        "**Why not `redirect: \"follow\"`?** Automatic redirects would skip your checks on the second address. You follow them yourself, so each hop passes the guard.",
        "**Why `response.resume()` and `destroy()`?** An unread response keeps the connection open. `resume` reads and drops it, and `destroy` closes it at once when the limit is passed.",
        "**The time limit counts everything.** A server that sends one byte a second never triggers an idle timeout, but it does trigger the 8 second signal.",
      ],
    },

    { type: "h4", text: "Part D: reading the feed" },
    {
      type: "p",
      text: "Create `server/utils/rss.js` with `parseFeed(xml)`. It is a small reader for RSS 2.0, built on regular expressions so that you add no package. A real product would use a parser library; say this in the interview. **You write it** from the outline.",
    },
    {
      type: "steps",
      items: [
        "`clean(raw)`: remove the `<![CDATA[ ... ]]>` wrapper but keep what is inside, remove every tag with `/<[^>]*>/g`, then replace the entities `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&apos;` and `&#39;` by their characters, `trim()` and `slice(0, 200)`. Tags are removed **before** the entities are decoded, so a title of `&lt;script&gt;` stays plain text.",
        "`textOf(block, tag)`: find `<tag ...>content</tag>` with `new RegExp(\"<\" + tag + \"[^>]*>([\\\\s\\\\S]*?)</\" + tag + \">\", \"i\")` and return `clean(match[1])`, or `\"\"` if there is no match. `[\\s\\S]*?` means \"any characters, as few as possible\".",
        "`parseFeed`: the items are `xml.match(/<item[\\s>][\\s\\S]*?<\\/item>/gi) ?? []`. The channel title is the first `<title>` **before** the first item. Keep at most 20 items. Each item becomes `{ title, link, date }` from the tags `title`, `link` and `pubDate`.",
        "Keep only the items that have a title **and** a link that starts with `http://` or `https://` (`/^https?:\\/\\//i`). This removes `javascript:` links.",
        "Return `{ title, items }`.",
      ],
    },
    {
      type: "list",
      items: [
        "**Atom feeds** (`<entry>` and `<link href=\"...\"/>`) give an empty list here. That is a known limit. A part of an interview answer is: \"I supported RSS 2.0 only, and I would use a parser library for the rest.\"",
        "**The answer holds text only.** The client will show it as text, so a title cannot run as HTML.",
      ],
    },

    { type: "h4", text: "Part E: the limiter and the route" },
    {
      type: "p",
      text: "In `middleware/rateLimit.js` add `rssLimiter` with the same options as before: 15 minutes, a limit of 30. Each request makes your server call a stranger's site, so it needs its own, tighter limit.",
    },
    {
      type: "p",
      text: "Create `server/routes/rss.js`. Use `router.use(protect)` first, so only a signed-in user can use the proxy: an open proxy would be used by strangers. Then one route:",
    },
    {
      type: "table",
      head: ["Route", "What it does", "Answers"],
      rows: [
        ["`GET /api/rss?url=...` (`rssLimiter`)", "`const url = req.query.url`. If `typeof url !== \"string\"` or it is empty: `httpError(400, \"url is required\")`. The type check matters: Express 5 gives an array when the parameter is sent twice. Then `const xml = await fetchFeedText(url)` and send `{ feed: parseFeed(xml) }`.", "200, or 400, 401, 429, 502"],
      ],
    },
    {
      type: "p",
      text: "Mount it in `index.js` as `app.use(\"/api/rss\", rssRouter)` before the not-found handler. Restart the server.",
    },

    { type: "h4", text: "Part F: a fake feed server for phase 2" },
    {
      type: "p",
      text: "Phase 1 of the tests needs only your server. Phase 2 needs a server that behaves badly on purpose. Create `server/tools/fake-feed.js` (not part of the app) with `http.createServer` listening on `127.0.0.1:4000`. It answers by the path of the request:",
    },
    {
      type: "table",
      head: ["Path", "What it sends"],
      rows: [
        ["`/good`", "Status 200, `Content-Type: application/rss+xml`, an RSS feed with 25 items. The titles may contain `<![CDATA[Item 1 <b>bold</b>]]>`, and one extra item has the link `javascript:alert(1)`"],
        ["`/big`", "Status 200, `application/xml`, and a body of 3,000,000 characters"],
        ["`/slow`", "Status 200, `application/xml`, then one small piece of text every second with `setInterval` and never an end (stop the timer when the response closes)"],
        ["`/html`", "Status 200, `text/html`"],
        ["`/missing`", "Status 404"],
        ["`/redirect-good`", "Status 302 with `Location: /good`"],
        ["`/redirect-private`", "Status 302 with `Location: http://169.254.169.254/latest/meta-data/`"],
        ["`/redirect-other-port`", "Status 302 with `Location: http://127.0.0.1:5000/api/health` (your own server)"],
        ["`/loop`", "Status 302 with `Location: /loop`"],
      ],
    },
    {
      type: "p",
      text: "Run it in a second terminal with `node tools/fake-feed.js`. Add `DEV_FEED_HOST=127.0.0.1:4000` to your `.env` **only for phase 2**, and restart the main server. Remove it afterwards.",
    },

    { type: "h4", text: "Part G: test it" },
    {
      type: "p",
      text: "Send every request with your access token. In Postman put the feed address in the `url` parameter and let Postman encode it. **Phase 1 (no `DEV_FEED_HOST`):**",
    },
    {
      type: "table",
      head: ["`url` or request", "Expected answer"],
      rows: [
        ["`https://feeds.bbci.co.uk/news/rss.xml`", "200, `feed.title` `BBC News`, 20 items, each with a title, an `https` link and a date"],
        ["The same request with no token", "401 `No token`"],
        ["`http://localhost/`", "400 `That address cannot be used` (layer 3: the name resolves to a private address)"],
        ["`http://127.0.0.1:4000/good`", "400 `Only the ports 80 and 443 are allowed`"],
        ["`http://127.0.0.1/`", "400 `That address cannot be used`"],
        ["`http://169.254.169.254/latest/meta-data/`", "400 `That address cannot be used`"],
        ["`http://[::1]/` and `http://[::ffff:7f00:1]/`", "400 `That address cannot be used` for both"],
        ["`http://0.0.0.0/`", "400, the same message"],
        ["`http://2130706433/`", "400, the same message (the URL parser turns it into `127.0.0.1`)"],
        ["`http://0x7f.1/`", "400, the same message"],
        ["`http://192.168.1.1/`", "400, the same message"],
        ["`https://example.com:8443/`", "400 `Only the ports 80 and 443 are allowed`"],
        ["`file:///etc/passwd`", "400 `Only http and https addresses are allowed`"],
        ["`ftp://example.com/feed`", "400, the same message"],
        ["`http://user:pw@example.com/`", "400 `Addresses with a user name or password are not allowed`"],
        ["`not a url`", "400 `url must be a full address such as https://example.com/feed.xml`"],
        ["`https://nothing-here-xyz.invalid/feed`", "502 `Could not read the feed`"],
        ["No `url` parameter at all", "400 `url is required`"],
        ["`?url=a&url=b` (the parameter twice)", "400 `url is required`"],
      ],
    },
    {
      type: "p",
      text: "**Phase 2 (fake server running, `DEV_FEED_HOST=127.0.0.1:4000` in `.env`, server restarted):**",
    },
    {
      type: "table",
      head: ["`url`", "Expected answer"],
      rows: [
        ["`http://127.0.0.1:4000/good`", "200, title `Fake & Local`, **20** items (the cap), titles without tags (`Item 1 bold`), and no item with a `javascript:` link"],
        ["`http://127.0.0.1:4000/html`", "502 `The address did not return an XML feed`"],
        ["`http://127.0.0.1:4000/missing`", "502 `The feed answered with status 404`"],
        ["`http://127.0.0.1:4000/big`", "502 `The feed is too large`"],
        ["`http://127.0.0.1:4000/slow`", "502 `The feed took too long`, after about 8 seconds"],
        ["`http://127.0.0.1:4000/redirect-good`", "200, the same feed (the redirect was followed and checked)"],
        ["`http://127.0.0.1:4000/redirect-private`", "400 `That address cannot be used` (the second address was checked)"],
        ["`http://127.0.0.1:4000/redirect-other-port`", "400 `Only the ports 80 and 443 are allowed`"],
        ["`http://127.0.0.1:4000/loop`", "502 `Too many redirects`"],
        ["Start the server with `NODE_ENV=production` and ask for `/good`", "400: in production the development host is ignored"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of both tables gives the answer shown.",
        "A real public feed works, and every private, local or odd address is refused with the same short message, so the answer reveals nothing about your network.",
        "The size limit, the time limit and the redirect limit all work, and a redirect to a private address is refused.",
        "The answer is a small list of text and `http(s)` links, never the raw body.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`TypeError [ERR_INVALID_IP_ADDRESS]: Invalid IP address: undefined`", "Your `safeLookup` gave back one string while Node asked for a list (`all: true`)", "Pass `address` and `family` back exactly as `dns.lookup` gave them."],
        ["`TypeError [ERR_INVALID_URL]: Invalid URL`", "`new URL(\"not a url\")` has no protocol", "Wrap it in `try` and answer 400."],
        ["`Error: getaddrinfo ENOTFOUND nothing-here-xyz.invalid`", "The name does not exist", "Catch it and answer 502 `Could not read the feed`. Do not send the original message."],
        ["`Error: connect ECONNREFUSED 127.0.0.1:4000`", "The fake feed server is not running", "Start `node tools/fake-feed.js` in a second terminal."],
        ["`AbortError: The operation was aborted` (code `ABORT_ERR`)", "The 8 second signal ended the request", "This is the limit working. Turn it into 502 `The feed took too long`."],
        ["`http://localhost/` is accepted", "You checked only literal IP addresses, and not the lookup", "Use `lookup: safeLookup` in the request options."],
        ["`http://127.0.0.1/` is accepted", "The lookup is not called for an address that is already an IP", "Also test literal IPs in `checkUrl` with `net.isIP` and `isPrivateAddress`."],
        ["A redirect to a private address is followed", "The request followed redirects on its own, or `checkUrl` ran only once", "Do not follow automatically. Run `checkUrl` on every hop."],
        ["`http://[::1]/` is accepted", "The host still has its square brackets, so `net.isIP` says 0", "Remove the brackets: `hostname.replace(/^\\[|\\]$/g, \"\")`."],
        ["The big feed fills the memory, or the slow feed hangs", "No size or total time limit", "Count the bytes and call `response.destroy()`. Use `AbortSignal.timeout`, not only an idle timeout."],
        ["Every feed answers 403", "Some servers refuse a request without a `User-Agent`", "Send a `User-Agent` header."],
        ["The titles show `&amp;` or `<b>`", "The cleaning is missing or runs in the wrong order", "Remove CDATA and tags first, then decode the entities."],
        ["`Error [ERR_MODULE_NOT_FOUND]`", "An import without `.js`", "Write `./ssrf.js`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `owasp server side request forgery`, `node net BlockList`, `node http.get lookup option` and `dns rebinding ssrf`. The OWASP page on SSRF is short and lists the same layers.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "What is SSRF, and why is it dangerous on a cloud host?",
      blocks: [{ type: "p", text: "The attacker makes your server send a request to an address that the attacker chooses. The server can reach private things, such as `localhost`, other machines and the cloud metadata address that holds credentials. The answer comes back through your server, so the attacker reads something they could never reach themselves." }],
    },
    {
      type: "reveal",
      summary: "Why is checking the text of the address not enough?",
      blocks: [{ type: "p", text: "A harmless-looking name can point to a private IP, because the attacker controls their own DNS. Numbers such as `2130706433` hide `127.0.0.1`. And a name can answer differently when it is asked a second time. So the real address must be tested at the moment of the connection." }],
    },
    {
      type: "reveal",
      summary: "Why do you pass `lookup` to the request and also check literal IP addresses?",
      blocks: [{ type: "p", text: "The lookup runs when a name is turned into an address, and it tests the exact address that will be connected, so a rebinding trick cannot change it afterwards. Node does not call the lookup when the host is already an IP, so those need their own check in `checkUrl`. The two checks together cover both cases." }],
    },
    {
      type: "reveal",
      summary: "Why do you follow redirects yourself?",
      blocks: [{ type: "p", text: "A public address can answer with a redirect to a private one. If the library follows it automatically, your checks never see the second address. By following at most three redirects by hand and running the full guard on each, a redirect gets no special treatment." }],
    },
    {
      type: "reveal",
      summary: "Why do a private address and an unreachable address give different answers, and why are the messages short?",
      blocks: [{ type: "p", text: "A refused destination is a bad request (400) with one fixed message, and a network failure is 502 with another. The messages never include the original error, because detailed errors (\"connection refused\", \"timed out\") let an attacker scan your internal network by watching which ones differ." }],
    },
    {
      type: "reveal",
      summary: "Why a total time limit and a size limit?",
      blocks: [{ type: "p", text: "Without a size limit one answer can fill the memory of the server. An idle timeout does not help against a server that sends one byte every second. A timer on the whole request, with the body, always ends it. Both stop a stranger from tying up your free server." }],
    },

    { type: "h4", text: "Your notes for Step 11" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a proxy, SSRF, a private range, a lookup, a redirect, DNS rebinding."],
      ["2. Why", "Why the check is inside the lookup; why literal IPs need their own check; why redirects are followed by hand; why errors are short."],
      ["3. Code from memory", "Close this page and write `isPrivateAddress`, `safeLookup` and the loop of `fetchFeedText` from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "Three requests and their answers: a real feed (200), `169.254.169.254` (400) and a redirect to a private address (400)."],
    ]),
    {
      type: "say",
      text: "The proxy fetches a feed for a signed-in user, so I guard it against SSRF in layers: only http and https on ports 80 and 443, a block list of private ranges applied to literal IP addresses and, through a custom lookup, to the real address of every name at connection time, redirects followed by hand with the whole guard on each hop, and limits of one megabyte and eight seconds. The answer is a small list of text and web links, and errors are short so that they reveal nothing about the network. I would add a network that cannot reach private services as the second line of defence.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/rss-proxy-ssrf-guard` and commit with the title `Add the RSS proxy with an SSRF guard and size and time limits`, in the `GIT.md` format. Remove `DEV_FEED_HOST` from `.env`, keep `tools/fake-feed.js` out of the commit or add a line about it in the README, and check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_12: CastwiseSection = {
  id: "lab-step-12",
  group: "Phase 6: the mini CastWise server",
  level: "core",
  short: "Step 12: password reset (S)",
  heading: "Step 12: a plain password reset, with no email (S9 extra)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** a user who forgot the password can set a new one. Two routes: `POST /api/auth/forgot-password` creates a **one-time token** and prints a reset link in the server log (there is no email in this project), and `POST /api/auth/reset-password` checks the token and sets the new password. The design is the real one: the token is random, **stored only as a hash**, valid for **one hour** and works **once**. Only the delivery is simple, a log line instead of an email.",
    },
    {
      type: "p",
      text: "**You will learn:** why a reset token is treated like a password, one-time and expiring tokens, why a route must not reveal which emails exist, how to make \"use once\" safe when two requests arrive together, and what a reset must clean up (the lock and the old sessions).",
    },
    { type: "p", text: "**Before you start:** Steps 3 and 4 work (the `User` model, register, login and `hashToken`). Everything is in the `server` folder, and you test with Postman and the server log." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "In `models/User.js` add two fields: `resetTokenHash` and `resetExpires`, both with `select: false`.",
        "Move the password rules of the register route into `utils/password.js` as `passwordProblem(password)`, and use it in register.",
        "Add `forgotLimiter` to `middleware/rateLimit.js`.",
        "In `routes/auth.js` write `POST /forgot-password`.",
        "In `routes/auth.js` write `POST /reset-password` with one atomic `findOneAndUpdate`.",
        "Test the 17 cases in the table.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "diagram",
      label: "The reset flow",
      text: "User            Server                          Log / email\n |  forgot(email) -->  |                              |\n |                     | token = random 32 bytes     |\n |                     | stores hash(token) + 1 hour |\n |                     | -----------------------> link with the token\n |  <-- same answer    |                              |\n |  opens the link     |                              |\n |  reset(token, pw) ->| finds hash(token), not past  |\n |                     | sets pw, deletes the token   |\n |  <-- password changed                              |",
    },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["What is the reset token?", "32 random bytes from `crypto.randomBytes`, written as 64 hexadecimal characters.", "It must be impossible to guess. A reset token is as strong as a password for as long as it lives."],
        ["What does the database keep?", "Only `hashToken(token)` and the expiry time.", "A leaked database must not contain a usable link. Same idea as the refresh token of step 4."],
        ["How long does it live?", "One hour, and it works once.", "A short life limits the damage of a link found in an old log or mailbox."],
        ["What does `forgot-password` answer for an email that is not registered?", "Exactly the same 200 and the same message.", "Different answers would tell an attacker which emails have an account. Step 3 uses the same idea for login."],
        ["Why print the link in the log?", "Render's free plan blocks normal email, and this project has no email.", "The log line stands where the email would be. In a real product you send the link by email and never log it."],
        ["What must a reset clean up?", "The token, the failed-login counter, the 15-minute lock and the stored refresh token.", "The user can sign in at once, and every old session ends, which matters if the reason for the reset was a stolen password."],
        ["How is \"works once\" made safe?", "One `findOneAndUpdate` that finds the token and changes the document in the same operation.", "The same idea as the claim in step 9. With a read and then a save, two requests could both use the token."],
      ],
    },
    {
      type: "note",
      label: "Honest limits of this version",
      text: "A link printed in a log is only as private as the log. On Render the log is visible to you only, which is fine for a lab. Also, an email that exists makes a database write and one that does not makes none, so the **time** of the answer can differ a little. A real product sends the email in a background job so that both take the same time. Say both when you explain the design.",
    },

    { type: "h4", text: "Part B: two fields on the User" },
    {
      type: "p",
      text: "In `models/User.js` add `resetTokenHash` (a `String`) and `resetExpires` (a `Date`), both with `select: false`, like `refreshTokenHash` in step 4. A normal query will never return them. You can still **filter** on a hidden field, which the reset route does.",
    },

    { type: "h4", text: "Part C: one place for the password rules" },
    {
      type: "p",
      text: "Register already checks the password rules, and reset needs the same rules. Two copies would drift apart, so write them once. Create `server/utils/password.js` with one exported function, `passwordProblem(password)`. It returns the **message** of the first rule that fails, or `null` when the password is good. **You write it** from the outline.",
    },
    {
      type: "steps",
      items: [
        "If `typeof password !== \"string\"` or its length is below 8: return the message about the length.",
        "If it has no digit (`/\\d/`): return the message about the number.",
        "If it has no uppercase letter (`/[A-Z]/`): return the message about the uppercase letter.",
        "Otherwise return `null`.",
        "In `routes/auth.js` register, replace the three checks by `const problem = passwordProblem(password); if (problem) return res.status(400).json({ message: problem });`. Test register again: nothing may change.",
      ],
    },

    { type: "h4", text: "Part D: the limiter" },
    {
      type: "p",
      text: "In `middleware/rateLimit.js` add `forgotLimiter`: window 1 hour, limit 5, the same options as the others. Without it, anyone could fill your log, and your database, with reset requests. For `reset-password` reuse `loginLimiter` (10 requests in 15 minutes), because guessing a token is a kind of guessing a password.",
    },

    { type: "h4", text: "Part E: forgot-password" },
    {
      type: "p",
      text: "In `routes/auth.js` add the route with `forgotLimiter`. **You write it** from the outline:",
    },
    {
      type: "steps",
      items: [
        "Read `email` from `req.body ?? {}`. If it is not a string or is empty after `trim()`: 400 `Email is required`.",
        "Find the user with `User.findOne({ email: email.trim().toLowerCase() })`. The email is cleaned in the same way as in register.",
        "**Only if the user exists:** make `const token = crypto.randomBytes(32).toString(\"hex\")`. Set `user.resetTokenHash = hashToken(token)` and `user.resetExpires = new Date(Date.now() + 60 * 60 * 1000)`. `await user.save()`. A second request replaces the first token, so only the newest link works.",
        "Print the link: `console.log(\"Reset link:\", (process.env.CLIENT_URL ?? \"http://localhost:5173\") + \"/reset-password?token=\" + token)`. The page behind it comes with the client steps. For now you copy the token from the log.",
        "**Always, found or not:** answer 200 with `{ message: \"If that email is registered, a reset link was created\" }`.",
      ],
    },
    {
      type: "code",
      label: "The heart of forgot-password: fill in the blanks",
      text: 'const token = crypto.____(32).toString("hex");\nuser.resetTokenHash = ____(token);\nuser.resetExpires = new Date(Date.now() + 60 * ____ * 1000);\nawait user.save();\nconsole.log("Reset link:", baseUrl + "/reset-password?token=" + token);',
    },
    {
      type: "list",
      items: [
        "**Never store or log the token anywhere else.** The log line is the only place the plain token appears, on purpose.",
        "**The answer never contains the token.** If it did, anyone who knows an email could reset that account.",
      ],
    },

    { type: "h4", text: "Part F: reset-password" },
    {
      type: "p",
      text: "Add the route with `loginLimiter`. The order matters, and it is the whole lesson:",
    },
    {
      type: "steps",
      items: [
        "Read `token` and `password` from `req.body ?? {}`.",
        "**Check the shape of the token:** it must be a string of exactly 64 hexadecimal characters (`/^[a-f0-9]{64}$/`). Otherwise 400 `This reset link is not valid or has expired`.",
        "**Check the password with `passwordProblem` before you touch the token.** A user who typed a weak password must be able to try again with the same link. If you used the token first, a typing mistake would burn it. Answer 400 with the message.",
        "**Hash the new password:** `const newHash = await bcrypt.hash(password, 10)`.",
        "**Use the token in one step:** `User.findOneAndUpdate(filter, update)` where the filter is `{ resetTokenHash: hashToken(token), resetExpires: { $gt: new Date() } }` and the update has `$set: { password: newHash, failedAttempts: 0 }` and `$unset: { resetTokenHash: 1, resetExpires: 1, lockUntil: 1, refreshTokenHash: 1 }`.",
        "If it returns `null`, answer 400 with the same `This reset link is not valid or has expired`. A wrong, an expired and an already used token all look the same.",
        "Otherwise answer 200 with `{ message: \"Password changed. You can sign in now\" }`.",
      ],
    },
    {
      type: "code",
      label: "The atomic use of the token: fill in the blanks",
      text: 'const user = await User.____(\n  { resetTokenHash: hashToken(token), resetExpires: { $____: new Date() } },\n  {\n    $set: { password: newHash, failedAttempts: 0 },\n    $____: { resetTokenHash: 1, resetExpires: 1, lockUntil: 1, refreshTokenHash: 1 },\n  }\n);\nif (!user) return res.status(400).json({ message: "This reset link is not valid or has expired" });',
    },
    {
      type: "list",
      items: [
        "**Why one operation.** With `findOne`, then `save`, two requests with the same token could both find it and both change the password. Here MongoDB finds the document and removes the token in one step, so only one of them gets a document back.",
        "**`$unset` removes a field.** `{ field: 1 }` means \"remove it\"; the number is only a placeholder.",
        "**`refreshTokenHash` ends the old sessions** if you built version B in step 4. If you built version A there is nothing to remove, and the line does no harm.",
        "**The body may contain other fields** (a `userId`, for example). The route reads only `token` and `password`, so they do nothing.",
      ],
    },

    { type: "h4", text: "Part G: test it" },
    {
      type: "p",
      text: "Register a user first (the password `OldPass1`). Read the reset links from the **server terminal**. Every request is a POST with a JSON body.",
    },
    {
      type: "table",
      head: ["Request", "Expected answer"],
      rows: [
        ["`/api/auth/forgot-password` with `{ \"email\": \" Ana@Mail.com \" }` (spaces and capitals on purpose)", "200 `If that email is registered, a reset link was created`, and a line `Reset link: ...?token=` followed by 64 characters in the server log"],
        ["Look at the user in Atlas", "`resetTokenHash` has 64 characters and is **not** the token from the log, and `resetExpires` is about one hour ahead"],
        ["`forgot-password` with an email that is not registered", "200 with exactly the same message, and no link in the log"],
        ["`forgot-password` with no body, and with `{ \"email\": 5 }`", "400 `Email is required` for both"],
        ["`reset-password` with 64 letters `a` as the token", "400 `This reset link is not valid or has expired`"],
        ["`reset-password` with the token `abc`, and with no body", "400, the same message for both"],
        ["`reset-password` with the real token and the password `short`", "400 `Password must ...` (your message for the length rule)"],
        ["Look at the user in Atlas again", "`resetTokenHash` is still there: the weak password did not use the token"],
        ["Ask for a second link, then use the **first** link", "400 (a new request replaced the old token)"],
        ["Use the **second** link with the password `NewPass1` and an extra `\"userId\": \"x\"` in the body", "200 `Password changed. You can sign in now`"],
        ["Login with `NewPass1`, then with `OldPass1`", "200, then 401"],
        ["Look at the user in Atlas", "`failedAttempts` is 0, and `lockUntil`, `resetTokenHash`, `resetExpires` and (version B) `refreshTokenHash` are gone"],
        ["Use the same second link again", "400 `This reset link is not valid or has expired`"],
        ["Ask for a link, then in Atlas set `resetExpires` to a time in the past, then use the link", "400, the same message"],
        ["Lock the account with 5 wrong logins (423), then reset the password", "After the reset the login works at once"],
        ["Ask for a link, then send two `reset-password` requests with it at the same moment (two terminals, or `curl ... &`)", "One answers 200 and the other 400"],
        ["Send `forgot-password` 6 times within an hour", "The 6th answers 429 `Too many attempts. Try again later`"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the answer shown.",
        "The database never holds the plain token, and the answer never contains it.",
        "A token works once, for one hour, and only the newest token works.",
        "A registered and an unknown email get the same answer, and a wrong, an expired and a used token get the same answer.",
        "After a reset the user can sign in at once, and no old session survives.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`TypeError: Cannot read properties of undefined (reading 'trim')`", "The request had no body or no `email`, and you called `trim()` on it", "Read the body with `?? {}` and check `typeof email === \"string\"` first."],
        ["`ReferenceError: crypto is not defined`", "The import is missing", "`import crypto from \"crypto\"`."],
        ["A valid link always answers 400", "The hash is made with another function than in forgot-password, or the `$gt` and `$lt` are swapped, or the token was cut when you copied the link", "Use the same `hashToken` in both routes, `resetExpires: { $gt: new Date() }`, and copy the whole 64 characters."],
        ["After a weak password the link no longer works", "The token was used before the password was checked", "Call `passwordProblem` first, and use the token last."],
        ["Two requests with one link both answer 200", "You read the user with `findOne` and then saved it", "Use one `findOneAndUpdate` with the token in its filter."],
        ["The link in the log ends with `token=undefined`, or starts with `undefined`", "The variable has another name, or `CLIENT_URL` is not set and there is no fallback", "Print the variable you made, and give the base address a fallback with `??`."],
        ["The password changes but the old refresh cookie still works", "`refreshTokenHash` was not removed (version B of step 4)", "Add it to the `$unset`."],
        ["The user is still locked after the reset", "`lockUntil` and `failedAttempts` were not cleared", "`$set` the counter to 0 and `$unset` the lock."],
        ["The unknown email answers 404 or 400", "You returned early when the user was not found", "Do the work only inside `if (user)`, and always send the same 200."],
        ["`Error [ERR_MODULE_NOT_FOUND]`", "An import without `.js`", "Write `../utils/password.js`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `owasp forgot password cheat sheet` is a short list of exactly these rules (same answer for every email, random token, stored hash, short life, one use). Also `mongodb $unset` and `node crypto randomBytes`.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why is the reset token stored as a hash?",
      blocks: [{ type: "p", text: "While it is valid, the token is as powerful as a password: whoever has it can take over the account. If the database leaks and the plain token is inside, the attacker can use it. A hash cannot be turned back into the token, so the leak gives nothing usable." }],
    },
    {
      type: "reveal",
      summary: "Why does `forgot-password` answer the same for an unknown email?",
      blocks: [{ type: "p", text: "A different answer tells a stranger which emails have an account. They could collect them, and use them for guessing or for attacks. One fixed message gives them nothing. The honest cost is a small difference in time, which a real product removes by sending the email in a background job." }],
    },
    {
      type: "reveal",
      summary: "Why is the password checked before the token is used?",
      blocks: [{ type: "p", text: "A token works once. If the weak password is discovered after the token is used, the user has lost the link because of a typing mistake and must start again. Checking first costs nothing and keeps the link alive for the retry." }],
    },
    {
      type: "reveal",
      summary: "How do you make \"use once\" safe when two requests arrive together?",
      blocks: [{ type: "p", text: "With one atomic update that finds the document by the token and removes the token in the same operation. MongoDB handles one of the two first, and the other finds nothing and gets 400. Reading first and saving after leaves a gap where both succeed." }],
    },
    {
      type: "reveal",
      summary: "What else must a reset do, besides changing the password?",
      blocks: [{ type: "p", text: "Remove the token, clear the failed-login counter and the lock so that the user can sign in, and end the old sessions by removing the stored refresh token. The reset may have been needed because someone else knew the old password, so their sessions must stop too." }],
    },

    { type: "h4", text: "Your notes for Step 12" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a reset token, `crypto.randomBytes`, a hash, an expiry, `$unset`, an atomic update."],
      ["2. Why", "Why the token is hashed; why every email gets the same answer; why the password is checked first; why \"use once\" is one operation."],
      ["3. Code from memory", "Close this page and write both routes from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "The whole story as requests and answers: forgot, reset, login with the new password, and the second use of the link (400)."],
    ]),
    {
      type: "say",
      text: "The reset works with a random token of 32 bytes. The database stores only its hash and an expiry of one hour, so a leaked database gives no usable link, and the token works once because it is found and removed in one atomic update. The request route answers the same for every email, so nobody can learn which accounts exist. After a reset the lock and the old sessions are cleared. Here the link goes to the log, and in a real product I would send it by email in a background job.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/password-reset` and commit with the title `Add a password reset with a hashed one-time token`, in the `GIT.md` format. Check that `.env` is not in the commit.",
    },
  ],
};

export const LAB_STEP_13: CastwiseSection = {
  id: "lab-step-13",
  group: "Phase 6: the mini CastWise server",
  level: "core",
  short: "Step 13: MQTT (S)",
  heading: "Step 13: MQTT, the retained manifest and the heartbeat (S7 and S8)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** the server **pushes** the manifest of step 10 to a screen, and the screen **reports that it is alive**. You use **MQTT**, a small messaging protocol made for devices. The server publishes the manifest as a **retained message**, so a screen that switches on later still gets the last manifest at once. The screen sends a **heartbeat** every 10 seconds, and the server marks it **offline** when 20 seconds pass without one. These are the S7 and S8 items of your list. This step is optional in the roadmap, so do it when you want to understand MQTT.",
    },
    {
      type: "p",
      text: "**You will learn:** broker, topic, publish and subscribe, retained messages, QoS, wildcards, a topic prefix per environment, how a screen proves who it is, and how a server detects that a device went silent.",
    },
    { type: "p", text: "**Before you start:** Steps 7, 9 and 10 work. You need the **id** and the **screen token** of a screen paired in step 9, an assignment that is active now (step 8), and a broker (Part B). The fake screen is a small Node script, so no real TV is needed." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Check whether a broker already runs on your laptop, and install Mosquitto if not (Part B). Run `npm install mqtt` in `server`.",
        "Add `MQTT_URL` and `MQTT_PREFIX` to `.env` (and `.env.example`).",
        "Create `services/mqtt.js`: connect, subscribe to the heartbeats, publish the manifest, clear it, send a control message, the offline checker and the sync loop.",
        "In `index.js` start the three background parts after the database connects and before `listen`.",
        "Add two routes to `routes/devices.js` (`POST /:id/publish` and `POST /:id/control`) and clear the retained message when a screen is deleted.",
        "In `routes/assignments.js` call `safePublish` after a create, a patch and a delete.",
        "Write `tools/fake-tv.js`, the fake screen.",
        "Test the 17 cases in the table with `mosquitto_sub` as your eyes.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "diagram",
      label: "Who talks to whom",
      text: "Server (Express)             Broker              Screen (TV)\n   | publish manifest ---->  | (keeps the last one) |\n   |  retain = true          | --------------------> manifest\n   |                         | <---- heartbeat ----- every 10 s\n   | <---- heartbeat ------  |\n   | marks the screen online |\n   | no heartbeat for 20 s   |\n   | marks it offline        |",
    },
    {
      type: "table",
      head: ["Word", "What it means", "Why it matters here"],
      rows: [
        ["Broker", "A server that receives messages and passes them on. Mosquitto is one.", "The server and the screens never talk to each other directly. Both talk to the broker."],
        ["Topic", "A path-like name such as `lab-dev/devices/<id>/manifest`.", "Who publishes and who subscribes is decided by the topic."],
        ["Publish and subscribe", "A client publishes to a topic. Every client that subscribed to it receives the message.", "One publish can reach many screens, and the publisher does not know them."],
        ["Retained message", "The broker keeps the **last** message of a topic (published with `retain: true`) and gives it to every **new** subscriber at once.", "A screen that starts at 8 am gets the current manifest without waiting for the next change."],
        ["QoS", "How sure the delivery is: 0 at most once, 1 at least once, 2 exactly once.", "This step uses 1: the sender waits for an acknowledgement. A message may arrive twice, which is harmless here."],
        ["Wildcards", "`+` stands for one level, `#` for all the rest.", "The server subscribes to `lab-dev/devices/+/heartbeat` and hears every screen with one subscription."],
        ["Prefix", "The first part of every topic, from `MQTT_PREFIX`.", "Development, staging and production can share one broker without hearing each other."],
        ["Keepalive and heartbeat", "MQTT has its own keepalive between a client and the broker. A heartbeat is **your** message that says \"this screen works\".", "The broker cannot tell you that a screen's **app** is alive. Your own heartbeat can."],
      ],
    },
    {
      type: "table",
      head: ["Topic", "Who publishes", "Retained?", "Payload"],
      rows: [
        ["`<prefix>/devices/<id>/manifest`", "The server", "Yes", "The manifest of step 10, as JSON"],
        ["`<prefix>/devices/<id>/control`", "The server", "No", "`{ \"command\": \"reload\" }`. A command is for now only: a screen that is off must not run an old command later"],
        ["`<prefix>/devices/<id>/heartbeat`", "The screen", "No", "`{ \"token\": \"<screen token>\" }`"],
      ],
    },
    {
      type: "note",
      label: "Why the heartbeat carries the screen token",
      text: "Anyone who can reach the broker can publish to any topic. If a heartbeat were only \"I am screen 5\", anyone could keep a dead screen online. So the heartbeat holds the **screen token** from step 9, and the server compares its hash with `tokenHash` on the Device. CastWise did not check this. Two honest limits: on plain MQTT the token travels unencrypted (a cloud broker should be reached over TLS, `mqtts://`), and the broker itself should also limit who may subscribe to which topic. Say both in the interview.",
    },

    { type: "h4", text: "Part B: the broker and the package" },
    {
      type: "steps",
      items: [
        "**Check first:** open a terminal and run `netstat -ano | findstr :1883`. A line with `LISTENING` means a broker already runs. On your laptop one may remain from CastWise. You can use it. Your prefix `lab-dev` keeps your topics apart from any others.",
        "**If nothing listens,** install Mosquitto from the download page of mosquitto.org (the Windows installer). It runs as a Windows service named Mosquitto Broker. Check the port again.",
        "**Local only by default:** a Mosquitto 2.x whose configuration has no `listener` line accepts only connections from the same machine, and allows anonymous clients. That is what you want for learning. If you add a `listener` line, anonymous access is **off** until you also write `allow_anonymous true` (see the errors table).",
        "**Your eyes:** the installer also puts `mosquitto_sub.exe` in its folder (usually `C:\\Program Files\\mosquitto`; the folder is not in the PATH, so write the full path in quotes). `mosquitto_sub -h localhost -t \"lab-dev/#\" -v` prints every message of your prefix, with its topic.",
        "**The package:** in `server` run `npm install mqtt` (version 5 or newer: it has `publishAsync`).",
        "**The settings:** add to `.env` `MQTT_URL=mqtt://localhost:1883` and `MQTT_PREFIX=lab-dev`, and the same two names with no values to `.env.example`. For a cloud broker you will also use `MQTT_USER` and `MQTT_PASSWORD`, which stay empty now.",
      ],
    },

    { type: "h4", text: "Part C: the MQTT service" },
    {
      type: "p",
      text: "Create `server/services/mqtt.js`. It holds everything that talks to the broker, so the routes stay small. **You write it** from the outline, function by function.",
    },
    {
      type: "table",
      head: ["Function", "What it does"],
      rows: [
        ["`connectMqtt()`", "`mqtt.connect(process.env.MQTT_URL ?? \"mqtt://localhost:1883\", options)`. Options: `clientId` of `\"lab-server-\"` plus a few random characters, `username` and `password` from the settings (empty means `undefined`), and `reconnectPeriod: 3000`. **Inside `client.on(\"connect\", ...)`** subscribe to `prefix + \"/devices/+/heartbeat\"` with `{ qos: 1 }`, so the subscription is made after every connection. Log `MQTT connected`. On `\"error\"` log `MQTT error:` and the message; the server keeps running and the client reconnects by itself. On `\"message\"` call `onMessage`."],
        ["`onMessage(topic, payload)` (the heartbeat)", "In one `try`/`catch` that ignores every problem, because a bad message must never stop the listener. Cut the prefix and `/devices/` off the topic and split the rest by `/`. It must have exactly two parts, the second is `heartbeat`, and the first passes `mongoose.isValidObjectId`. Parse the payload as JSON and take `token`; it must be a string. Load the Device with `.select(\"+tokenHash\")`. Compare `device.tokenHash` with the SHA-256 hash of the token using `crypto.timingSafeEqual` on two buffers. If everything fits, `Device.updateOne({ _id }, { status: \"online\", lastSeenAt: new Date() })`."],
        ["`publishManifest(deviceId)`", "If `!client?.connected` throw an error with `status` 503 and the message `MQTT is not connected`. `composeManifest(deviceId, new Date())` from step 10. `await client.publishAsync(topic, JSON.stringify(manifest), { qos: 1, retain: true })`. Remember `manifest.version` in a `Map` named `lastVersion`. Return the version."],
        ["`publishIfChanged(deviceId)`", "Compose the manifest. If `lastVersion` has an entry for this device and it equals the new version, return `false`. Otherwise call `publishManifest` and return `true`."],
        ["`safePublish(deviceId)`", "`publishIfChanged` inside `try`/`catch` that only logs `MQTT publish failed:` and the message. A change of an assignment must not fail only because the broker is down."],
        ["`clearManifest(deviceId)`", "Publish an **empty string** with `{ qos: 1, retain: true }` to the manifest topic. An empty retained message deletes the retained message. Remove the device from `lastVersion`."],
        ["`publishControl(deviceId, command)`", "Publish `JSON.stringify({ command })` to the control topic with `{ qos: 1 }` and **no** retain."],
        ["`startOfflineChecker()`", "`setInterval` every 5 seconds: `Device.updateMany({ status: \"online\", lastSeenAt: { $lt: new Date(Date.now() - 20000) } }, { status: \"offline\" })`."],
        ["`startManifestSync()`", "`setInterval` every 30 seconds: load the ids of the devices with `status: \"online\"` and call `safePublish` for each. This catches changes that no route sees, such as a playlist edit or an assignment that starts on its own."],
      ],
    },
    {
      type: "code",
      label: "The heartbeat handler, the heart of S8: fill in the blanks",
      text: 'async function onMessage(topic, payload) {\n  try {\n    const rest = topic.slice((prefix + "/devices/").length).split("/");\n    if (rest.length !== ____ || rest[1] !== "heartbeat" || !mongoose.isValidObjectId(rest[0])) return;\n    const { token } = JSON.parse(payload.toString());\n    if (typeof token !== "string") return;\n    const device = await Device.findById(rest[0]).select("+____");\n    if (!device?.tokenHash) return;\n    if (!crypto.____(Buffer.from(device.tokenHash), Buffer.from(hashToken(token)))) return;\n    await Device.updateOne({ _id: device._id }, { status: "online", lastSeenAt: new Date() });\n  } catch (error) {\n    // ignore: a bad message must not stop the listener\n  }\n}',
    },
    {
      type: "list",
      items: [
        "**Both hashes are 64 hexadecimal characters,** so `timingSafeEqual` receives buffers of the same length. A different length would throw, and the `catch` would hide it.",
        "**The `catch` is silent on purpose,** and that makes problems hard to see. While you build, write `console.log(error.message)` in it, and remove it at the end.",
        "**The retained flag.** A subscriber receives `retain: true` on the message that the broker sends because it was retained, and `retain: false` on a message forwarded live. You can see this in the third argument (`packet`) of the `\"message\"` event.",
        "**The offline time is between 20 and 25 seconds,** because the checker runs every 5 seconds and the limit is 20.",
        "**Why not mark the screen offline from the broker's own connection events?** The broker knows only that a connection closed, and it can lag. Your heartbeat proves that the screen's app works. (MQTT also has a \"last will\" message, a good extra to read about.)",
      ],
    },

    { type: "h4", text: "Part D: start it, and use it in the routes" },
    {
      type: "steps",
      items: [
        "In `index.js`, after the database connection succeeded and before `app.listen`, call `connectMqtt()`, `startOfflineChecker()` and `startManifestSync()`. The server must start even when the broker is down.",
        "In `routes/devices.js` add `POST /:id/publish`: `getOwned(Device, ...)`, then `const version = await publishManifest(device._id)` and answer 200 `{ published: true, version }`. If the broker is not connected the helper throws 503, and the central error handler sends it.",
        "Add `POST /:id/control`: read `command` from `req.body ?? {}`. Allow only `\"reload\"` and `\"restart\"` (an allow-list: anything else is 400 `Unknown command`). `getOwned`, then `publishControl`, then 200 `{ sent: true }`.",
        "In the DELETE route of devices, before `deleteOne`, call `clearManifest` inside a `try`/`catch` that only logs. Without it the broker would keep the manifest of a screen that no longer exists.",
        "In `routes/assignments.js` call `await safePublish(assignment.deviceId)` after the create, the patch and the delete (before you send the answer). The version changes only when what plays **now** changes, so a change in the future publishes nothing, and the sync loop covers the moment it starts.",
      ],
    },

    { type: "h4", text: "Part E: the fake screen" },
    {
      type: "p",
      text: "Create `server/tools/fake-tv.js` (not part of the app). It behaves like the player of a real screen. It reads `DEVICE_ID` and `SCREEN_TOKEN` from the environment, and optionally `MQTT_URL` and `MQTT_PREFIX` with the same defaults as the server.",
    },
    {
      type: "steps",
      items: [
        "`mqtt.connect(url, { clientId: \"fake-tv-\" + deviceId })`. **Two clients with the same client id throw each other out.** One fake screen per device id is enough.",
        "On `\"connect\"`: subscribe to the manifest topic and the control topic of this device, send a heartbeat at once, and start `setInterval` for a heartbeat every 10 seconds.",
        "A heartbeat is `client.publish(topicOfHeartbeat, JSON.stringify({ token }), { qos: 1 })`. Log `heartbeat sent`.",
        "On `\"message\"`: log which topic it was (manifest or control), whether `packet.retain` is true, and for a manifest the texts of its items.",
        "Run it in a terminal: in PowerShell `$env:DEVICE_ID=\"<id>\"; $env:SCREEN_TOKEN=\"<token>\"; node tools/fake-tv.js`. Stop it with `Ctrl+C`.",
      ],
    },

    { type: "h4", text: "Part F: test it" },
    {
      type: "p",
      text: "Keep a terminal open with `mosquitto_sub -h localhost -t \"lab-dev/#\" -v`. It shows every message, so you see what the server really sends. Use Postman for the routes, and `GET /api/devices` to read the status.",
    },
    {
      type: "table",
      head: ["What you do", "Expected result"],
      rows: [
        ["Stop the broker (Services, Mosquitto Broker, Stop), start your server", "The server starts, the log shows `MQTT error: connect ECONNREFUSED 127.0.0.1:1883` every 3 seconds, and the API still works"],
        ["`POST /api/devices/<id>/publish` while the broker is down", "503 `MQTT is not connected`"],
        ["Start the broker", "Within 3 seconds the log shows `MQTT connected`"],
        ["`POST /api/devices/<id>/publish`", "200 `{ published: true, version }` with a version of 12 characters. The `mosquitto_sub` window prints `lab-dev/devices/<id>/manifest` and the JSON"],
        ["Open a **second** `mosquitto_sub -h localhost -t \"lab-dev/devices/<id>/manifest\" -v`", "It prints the manifest at once, before anything new is published (the retained message)"],
        ["Start the fake screen", "It prints the manifest at once with `retain: true`, then `heartbeat sent` now and every 10 seconds"],
        ["`GET /api/devices` right after the first heartbeat", "Your screen has `status: \"online\"` and a `lastSeenAt`"],
        ["With the fake screen running, `POST /api/assignments` (or PATCH or DELETE) that changes what plays now", "A new manifest appears in both windows without any call to `/publish`, and it has `retain: false` for the live fake screen"],
        ["With the screen online, PATCH the playlist (add one content item)", "Within 30 seconds a new manifest arrives (the sync loop)"],
        ["Stop the fake screen with `Ctrl+C`, and watch `GET /api/devices`", "After 20 to 25 seconds the status is `offline`"],
        ["Start it again", "It is `online` again at the first heartbeat"],
        ["Start the fake screen with a wrong `SCREEN_TOKEN`", "It runs, but the screen stays `offline`, and the server prints no error"],
        ["Start the fake screen with the right token but the id of another screen", "That other screen stays `offline`"],
        ["`POST /api/devices/<id>/control` with `{ \"command\": \"reload\" }`", "200 `{ sent: true }`. The running fake screen prints it with `retain: false`. A fake screen started **afterwards** gets nothing from the control topic"],
        ["The same with `{ \"command\": \"format\" }`", "400 `Unknown command`"],
        ["Stop the broker while the server and the fake screen run, then start it again", "Both reconnect by themselves, and the heartbeats work again without restarting the server"],
        ["As Bob, `POST /publish` and `/control` on Ana's screen", "403 `Not allowed`. Then delete the screen as Ana: a new `mosquitto_sub` on its manifest topic prints nothing (the retained message was cleared)"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the result shown.",
        "A screen that connects late gets the last manifest at once, and a control command is not kept for it.",
        "A screen is online after a valid heartbeat and offline after 20 to 25 seconds without one, and a heartbeat with a wrong token changes nothing.",
        "The server starts and the API works even when the broker is down, and everything recovers when the broker returns.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`Error: connect ECONNREFUSED 127.0.0.1:1883`", "No broker listens on that address and port", "Start the Mosquitto service, and check the port with `netstat -ano | findstr :1883`."],
        ["`Connection refused: Not authorized` (code 5)", "The broker's configuration has a `listener` line, and anonymous access is off", "For learning add `allow_anonymous true` under the listener and restart the broker, or give the server `MQTT_USER` and `MQTT_PASSWORD`."],
        ["The screen and the server keep disconnecting", "Two clients use the same `clientId`, and the broker closes the older one each time", "Give every client its own id. The server uses a random suffix, and the fake screen uses its device id."],
        ["`Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'mqtt'`", "The package is not installed in `server`", "Run `npm install mqtt` in the `server` folder."],
        ["A screen that starts later gets no manifest", "The manifest was published without `retain: true`, or under another prefix", "Publish with `{ qos: 1, retain: true }`, and compare the prefix in the server and in the screen."],
        ["An old manifest keeps arriving after the screen was deleted", "A retained message stays in the broker until it is replaced", "Publish an empty retained message to that topic (`clearManifest`)."],
        ["The heartbeat changes nothing, with no error", "A wrong token, a wrong topic or prefix, a payload that is not JSON, or an id that is not valid. The `catch` hides all of them", "Put `console.log(error.message)` in the `catch` and a log line before each `return` while you debug."],
        ["`RangeError [ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH]: Input buffers must have the same byte length`", "You compared the raw token with the stored hash, so the lengths differ", "Hash the token first, then compare two 64-character strings."],
        ["The screen stays online after it was stopped", "The offline checker was not started, or `lastSeenAt` is not updated in the same query", "Call `startOfflineChecker()` in `index.js`, and check the filter `lastSeenAt: { $lt: ... }`."],
        ["The screen goes offline although it works", "The heartbeat interval is longer than the offline limit, or heartbeats are refused", "Heartbeat every 10 seconds, limit 20, and check the token."],
        ["Every change publishes, even when nothing changed", "`lastVersion` is not updated, or `publishIfChanged` is not used", "Store the version after each publish, and compare it first."],
        ["The server will not start when the broker is down", "You waited for the connection before `listen`", "Do not wait: `connectMqtt()` returns at once, and the client reconnects by itself."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `mqtt retained messages explained`, `mqtt topics wildcards plus hash`, `mqtt qos 0 1 2` and `mosquitto anonymous access 2.0`. The documentation of the `mqtt` package on npm lists all the options.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "What is a retained message, and why is the manifest retained but a control command is not?",
      blocks: [{ type: "p", text: "The broker keeps the last retained message of a topic and gives it to every new subscriber at once. A screen that switches on later should get the current manifest, so the manifest is retained. A command such as \"reload\" is only meaningful at the moment it is sent. If it were retained, a screen that starts tomorrow would run an old command." }],
    },
    {
      type: "reveal",
      summary: "How does the server learn that a screen has stopped?",
      blocks: [{ type: "p", text: "The screen publishes a heartbeat every 10 seconds, and the server saves the time of each valid one. A timer checks every 5 seconds and marks online screens offline when their last heartbeat is older than 20 seconds. The server cannot see that a screen is gone, so it notices the silence." }],
    },
    {
      type: "reveal",
      summary: "Why does the heartbeat contain the screen token, and why is it compared as a hash?",
      blocks: [{ type: "p", text: "Anyone who can reach the broker can publish to any topic, so a message that only names a screen proves nothing. The token proves that the sender holds the secret of that screen. The server stores only its hash, so a database leak does not reveal tokens, and it compares the hashes with `timingSafeEqual` so the time of the check gives nothing away." }],
    },
    {
      type: "reveal",
      summary: "What does a topic prefix solve, and what do the wildcards `+` and `#` do?",
      blocks: [{ type: "p", text: "A prefix such as `lab-dev` or `prod` lets several environments share one broker without hearing each other. `+` matches exactly one level of a topic, so `devices/+/heartbeat` covers every screen. `#` matches all the remaining levels and is allowed only at the end." }],
    },
    {
      type: "reveal",
      summary: "Why are the subscription and the publishing written to survive a broker that is down?",
      blocks: [{ type: "p", text: "A server that stops when a broker is down would be less reliable than the broker. The client reconnects by itself, the subscription is made again in the `connect` handler, and a publish that cannot be sent is logged and does not fail the route. The sync loop sends the current manifest later, so the screens catch up." }],
    },

    { type: "h4", text: "Your notes for Step 13" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a broker, a topic, a retained message, QoS 1, a wildcard, a prefix, a heartbeat."],
      ["2. Why", "Why the manifest is retained and the command is not; why the heartbeat has a token; why the offline limit is 20 seconds; why the server survives a broker that is down."],
      ["3. Code from memory", "Close this page and write `onMessage` and `publishManifest` from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "The story in messages: publish, a late screen gets it at once, a heartbeat, silence, offline."],
    ]),
    {
      type: "say",
      text: "The server publishes each screen's manifest as a retained MQTT message, so a screen that starts later gets the current one at once. The screen sends a heartbeat every ten seconds with its token, the server checks the hash of the token and marks the screen online, and a timer marks it offline after twenty seconds of silence. Topics carry a prefix per environment, commands are not retained, and the server keeps working and reconnects when the broker is down. The weak points are plain MQTT without TLS and broker rules that do not limit who may read which topic.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/mqtt-manifest-and-heartbeat` and commit with the title `Add MQTT publishing of the manifest and the screen heartbeat`, in the `GIT.md` format. Check that `.env` is not in the commit, and that `tools/fake-tv.js` is either left out or mentioned in the README.",
    },
  ],
};

export const LAB_STEP_14: CastwiseSection = {
  id: "lab-step-14",
  group: "Phase 2: the client foundation",
  level: "core",
  short: "Step 14: the app shell (C)",
  heading: "Step 14: the app shell with React Router",
  blocks: [
    {
      type: "p",
      text: "**Goal:** the client becomes an app with **pages**. A header with a menu stays on top, and the part under it changes with the address: `/` is Home, `/sign-in` and `/sign-up` are two empty pages for the next steps, and any other address shows a Page not found page. You use **React Router**. The server steps are finished, so from here on you work in the `client` folder.",
    },
    {
      type: "p",
      text: "**You will learn:** what a single-page app is, how the address changes without a reload, nested routes with a layout and `Outlet`, `NavLink` and its active state, the `*` route, and why a plain `<a>` tag is not used for links inside the app.",
    },
    { type: "p", text: "**Before you start:** Step 1 works (the client runs with `npm run dev` and the Vite proxy points to your server). Keep the server running if you want to see `Server status: ok`; the routing itself does not need it." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "In `client` run `npm install react-router`.",
        "In `src/main.jsx` wrap `<App />` in the router component.",
        "Create the folders `src/components` and `src/pages`, and four pages: `Home`, `SignIn`, `SignUp` and `NotFound`.",
        "Create `src/components/Layout.jsx`: a header with three `NavLink` links and a `main` with an `Outlet`.",
        "In `src/App.jsx` write the routes: one layout route that holds the index route, `sign-in`, `sign-up` and a `*` route.",
        "Move the status check of step 1 from `App.jsx` into `pages/Home.jsx`, and add a `catch`.",
        "Replace `src/index.css` with a few rules for the position of things.",
        "Test the 12 cases in the table, run `npm run build` and `npm run lint`.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Word", "What it means", "Why it matters here"],
      rows: [
        ["Single-page app (SPA)", "The server sends one HTML page and one JavaScript bundle. After that, JavaScript changes what you see.", "Moving to another page does not ask the server for a new page, so it is fast and the state of the app is kept."],
        ["Router", "A library that reads the address of the browser and shows the matching component. It changes the address with the browser's History API, with no reload.", "The Back button, bookmarks and a pasted link keep working."],
        ["`BrowserRouter`", "The component that gives the whole app access to the address. It wraps `App` once, in `main.jsx`.", "Without it, every router component and hook fails (see the errors table)."],
        ["Route", "A rule that says: this path shows this element. `path=\"sign-in\"` shows `<SignIn />` at `/sign-in`.", "The list of routes is the map of your app."],
        ["Layout route", "A route with **no path** and an element that holds the parts shared by many pages. Its child routes appear where it has an `<Outlet />`.", "The header is written once and stays on every page."],
        ["Index route", "The child that shows at the path of its parent (here `/`). It has `index` and no path.", "It is the Home page."],
        ["`*` route", "Matches any address that no other route matched.", "It is your 404 page. The browser still receives a normal answer for the HTML page, so a client-side 404 is only for the person."],
        ["`NavLink`", "A link that knows if its address is the current one. It adds the class `active` and `aria-current=\"page\"` by itself.", "You can mark the current menu item. A plain `<a href>` would reload the whole page."],
      ],
    },
    {
      type: "note",
      label: "Which package",
      text: "Install `react-router` and import everything from `\"react-router\"`. Older tutorials use a second package named `react-router-dom` for the browser parts. Today one package holds all of it, and an import from `react-router-dom` fails if that package is not installed.",
    },
    {
      type: "note",
      label: "A warning you may see when you install",
      text: "The newest `react-router` may ask for a newer Node than you have, and `npm` prints `npm WARN EBADENGINE Unsupported engine { package: 'react-router@8.5.3', required: { node: '>=22.22.0' } ... }`. It is a warning, not an error, and the project worked on Node 22.17 in our test. The clean fix is to update Node to the latest 22 LTS from nodejs.org.",
    },

    { type: "h4", text: "Part B: the router around the app" },
    {
      type: "p",
      text: "Open `client/src/main.jsx`. Keep `StrictMode` and wrap `<App />` in `BrowserRouter`. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "client/src/main.jsx: fill in the blanks",
      text: 'import { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport { ____ } from "react-router";\nimport "./index.css";\nimport App from "./App.jsx";\n\ncreateRoot(document.getElementById("root")).render(\n  <StrictMode>\n    <____>\n      <App />\n    </____>\n  </StrictMode>\n);',
    },

    { type: "h4", text: "Part C: the four pages" },
    {
      type: "p",
      text: "Create `src/pages/SignIn.jsx` and `src/pages/SignUp.jsx`. Each is a component that returns one `h1` (`Sign in`, `Sign up`). They stay empty on purpose: the forms come in later steps. Create `src/pages/NotFound.jsx` and `src/pages/Home.jsx` as described below.",
    },
    {
      type: "table",
      head: ["File", "What it shows"],
      rows: [
        ["`pages/Home.jsx`", "The code of step 1 moved here: a `status` state that starts as `\"loading\"`, a `useEffect` that runs once and calls `fetch(\"/api/health\")`, reads the JSON and saves `data.status`. **Add `.catch(() => setStatus(\"unreachable\"))`** at the end so that a stopped server shows `unreachable` and not `loading` for ever. The page shows an `h1` `Home` and a line `Server status: ` followed by the status."],
        ["`pages/NotFound.jsx`", "An `h1` `Page not found`, a line `There is no page at ` followed by the current path, and a `Link` back to `/`. Read the path with the `useLocation` hook, which gives an object with `pathname`. Use `Link`, not `<a>`."],
      ],
    },
    {
      type: "note",
      label: "Link and NavLink",
      text: "Use `Link` (or `NavLink`) for every address inside your app. A plain `<a href=\"/sign-in\">` makes the browser load the whole page again from the server and throws away the state of the app. `Link` only changes the address and shows the new component.",
    },

    { type: "h4", text: "Part D: the layout" },
    {
      type: "p",
      text: "Create `src/components/Layout.jsx`. It returns a fragment with two parts: a `header` and a `main`. The header holds your title (`Components Lab` in a `strong`) and a `nav` with three links: `Home` (to `/`), `Sign in` (to `/sign-in`) and `Sign up` (to `/sign-up`). The `main` holds the place where the page appears. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "client/src/components/Layout.jsx: fill in the blanks",
      text: 'import { ____, Outlet } from "react-router";\n\nexport default function Layout() {\n  return (\n    <>\n      <header>\n        <strong>Components Lab</strong>\n        <nav>\n          <NavLink to="/" ____>Home</NavLink>\n          <NavLink to="/sign-in">Sign in</NavLink>\n          <NavLink to="/sign-up">Sign up</NavLink>\n        </nav>\n      </header>\n      <main>\n        <____ />\n      </main>\n    </>\n  );\n}',
    },
    {
      type: "list",
      items: [
        "**`end` on the Home link.** Every address starts with `/`, so without `end` the Home link would count as active on every page. `end` means: active only when the address is exactly this one.",
        "**`Outlet`** is the hole where the matching child route is drawn. Without it the layout shows only the header, and the pages never appear.",
      ],
    },

    { type: "h4", text: "Part E: the routes" },
    {
      type: "p",
      text: "Open `src/App.jsx` and replace everything. Import `Routes` and `Route` from `react-router`, and your layout and four pages. The component returns `Routes` with **one `Route` that has an element and no path** (the layout), and four child routes inside it. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "client/src/App.jsx, the routes: fill in the blanks",
      text: '<Routes>\n  <Route element={<Layout />}>\n    <Route ____ element={<Home />} />\n    <Route path="sign-in" element={<SignIn />} />\n    <Route path="sign-up" element={<SignUp />} />\n    <Route path="____" element={<NotFound />} />\n  </Route>\n</Routes>',
    },
    {
      type: "list",
      items: [
        "**Paths of child routes have no leading slash.** `sign-in` inside the layout means `/sign-in`.",
        "**The order does not matter** for the `*` route: the router picks the most specific match, so `*` is used only when nothing else fits.",
        "**If no route matches at all** (for example you forgot the `*` route), the router draws nothing, and the whole page is empty, header included.",
      ],
    },

    { type: "h4", text: "Part F: a little CSS for the position" },
    {
      type: "p",
      text: "Replace `src/index.css` (and delete `src/App.css` if it is still there). We use no colours and no fonts, only the position of things:",
    },
    {
      type: "table",
      head: ["Selector", "Rules", "What it does"],
      rows: [
        ["`body`", "`margin: 0`", "Removes the white frame that the browser puts around the page."],
        ["`header`", "`display: flex`, `justify-content: space-between`, `align-items: center`, `padding: 8px 16px`", "Puts the title on the left and the menu on the right."],
        ["`nav`", "`display: flex`, `gap: 16px`", "Places the three links in a row with space between them."],
        ["`main`", "`padding: 16px`", "Gives the page some room."],
        ["`a.active`", "`text-decoration: underline`", "The one rule about looks: the current page's link is underlined, so you can see which one is active."],
      ],
    },
    {
      type: "note",
      label: "Why a refresh at /sign-up works here, and what happens on a real host",
      text: "The Vite development server sends `index.html` for any address that is not a file, so a refresh at `/sign-up` works. A static host such as Render's Static Site does not do this by itself: it looks for a file called `sign-up` and answers 404. You will add a rewrite rule (`/*` to `/index.html`) in the Render step.",
    },

    { type: "h4", text: "Part G: test it" },
    {
      type: "p",
      text: "Run `npm run dev` in `client` (and the server in another terminal). Open `http://localhost:5173`. To check that the page is **not** reloaded when you click a link, open the browser console (F12) and type `window.mark = 1` before you click, then type `window.mark` after: it must still print `1`. A reload would erase it.",
    },
    {
      type: "table",
      head: ["What you do", "Expected result"],
      rows: [
        ["Open `/`", "The header with `Components Lab` and three links, then `Home` and `Server status: ok`. The `Home` link is underlined, the others are not"],
        ["Set `window.mark = 1`, then click `Sign in`", "The address is `/sign-in`, the page shows `Sign in` under the same header, and `window.mark` is still `1` (no reload)"],
        ["Look at the links in the Elements tab", "The current link has the class `active` and `aria-current=\"page\"`. `Home` has neither now"],
        ["Press the browser's Back button", "The address is `/` again and Home is shown"],
        ["Type `http://localhost:5173/sign-up` in the address bar and press Enter", "The Sign up page (a full load of the app, directly on that address)"],
        ["Open `http://localhost:5173/nope/deeper`", "The header, `Page not found` and `There is no page at /nope/deeper.`"],
        ["Click `Back to Home`", "The address is `/` and Home is shown"],
        ["Reload the page while you are on `/sign-in`", "You stay on the Sign in page"],
        ["Stop the server and reload `/`", "`Server status: unreachable`. The console shows a red `502 (Bad Gateway)` line: that one is expected"],
        ["Start the server again and reload", "`Server status: ok`"],
        ["Look at the Network tab on `/` in development", "You may see **two** requests to `/api/health`. `StrictMode` runs an effect twice in development to find mistakes. It does not happen in a build"],
        ["Run `npm run build` and `npm run lint`", "The build ends with `built in ...` and no error. The lint prints no problem"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the result shown.",
        "Clicking a menu link changes the address and the page with no reload, and the Back button works.",
        "An unknown address shows the Page not found page inside the same header.",
        "`Home` is active only on `/`, and each other link is active only on its own page.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`useRoutes() may be used only in the context of a <Router> component.`", "`BrowserRouter` is missing, or `App` is rendered outside it", "Wrap `<App />` in `BrowserRouter` in `main.jsx`."],
        ["`Rolldown failed to resolve import \"react-router-dom\" from \".../src/App.jsx\"` (the Vite terminal)", "You import from a package that is not installed", "Install `react-router` and write `from \"react-router\"`."],
        ["`npm WARN EBADENGINE Unsupported engine ... required: { node: '>=22.22.0' }`", "Your Node is older than the one the package asks for", "It is a warning. Update Node to the latest 22 LTS when you can."],
        ["The page is empty, even the header", "No route matched the address, or `Routes` has no matching `Route`", "Add the `*` route, and check the `path` values (no leading slash inside a layout)."],
        ["The header shows but the page under it is empty", "The layout has no `<Outlet />`", "Add `<Outlet />` inside `main`."],
        ["`Home` is underlined on every page", "The `Home` link has no `end`", "Write `<NavLink to=\"/\" end>`."],
        ["The Not found page shows at `/`", "The index route is missing, or it has `path=\"home\"`", "Use `<Route index element={<Home />} />`."],
        ["Every click on a link reloads the page (`window.mark` is gone)", "You used `<a href>` instead of `Link` or `NavLink`", "Use `Link` or `NavLink` for addresses inside the app."],
        ["`Server status: loading` stays for ever when the server is stopped", "The `fetch` has no `.catch`", "Add `.catch(() => setStatus(\"unreachable\"))`."],
        ["After the build is hosted, a refresh at `/sign-in` answers 404", "The static host looks for a file with that name", "Add a rewrite from `/*` to `/index.html` on the host (the Render step)."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** for routing search `react router layout route outlet`, `react router navlink end prop` and `react router splat route not found`. The React Router documentation has a short page for each.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "What is a single-page app, and how does the address change without a reload?",
      blocks: [{ type: "p", text: "The server sends one HTML page and a JavaScript bundle once. The router then changes the address with the browser's History API and draws the component for that address, so no new page is requested. The Back button works because every change is an entry in the browser's history." }],
    },
    {
      type: "reveal",
      summary: "Why `Link` or `NavLink` and not a plain `<a>`?",
      blocks: [{ type: "p", text: "A plain `<a href>` asks the browser to load a new page from the server, which restarts the app and loses its state. `Link` and `NavLink` only change the address and let the router draw the new component. `NavLink` also knows which link is current." }],
    },
    {
      type: "reveal",
      summary: "What is a layout route, and what does `Outlet` do?",
      blocks: [{ type: "p", text: "A layout route has an element but no path. It holds what several pages share, such as the header. The matching child route is drawn where the layout puts `Outlet`. The header is written once and the pages change under it." }],
    },
    {
      type: "reveal",
      summary: "Why does the Home link need `end`?",
      blocks: [{ type: "p", text: "A link is active when the current address starts with its path, and every address starts with `/`. `end` makes it active only when the address is exactly `/`. Without it, Home would look active on every page." }],
    },
    {
      type: "reveal",
      summary: "What does the `*` route give you, and what does it not give you?",
      blocks: [{ type: "p", text: "It shows your own Page not found page for any address that no route matched, inside the same layout. It does not make the server answer 404: the server still sends the HTML page with a normal answer, so a search engine or a tool sees a successful page. Real 404 answers need a server that knows the routes." }],
    },

    { type: "h4", text: "Your notes for Step 14" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a single-page app, a router, a layout route, `Outlet`, an index route, `NavLink`."],
      ["2. Why", "Why `BrowserRouter` wraps the app; why `end` on Home; why `Link` and not `<a>`; why the `*` route is last in meaning but not in order."],
      ["3. Code from memory", "Close this page and write `App.jsx` and `Layout.jsx` from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "Three addresses and what each shows: `/`, `/sign-in` and an unknown one."],
    ]),
    {
      type: "say",
      text: "The client is a single-page app. A router wraps the app and reads the address, a layout route holds the header and an outlet draws the page that matches, and `NavLink` marks the current link. A star route shows a not found page for unknown addresses. Links inside the app use `Link`, so the page is never reloaded, and a static host needs a rewrite to the index file so that a refresh on a deep address works.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/client-app-shell` and commit with the title `Add the client app shell with React Router`, in the `GIT.md` format. Check that `node_modules` and `dist` are not in the commit.",
    },
  ],
};

export const LAB_STEP_15: CastwiseSection = {
  id: "lab-step-15",
  group: "Phase 2: the client foundation",
  level: "core",
  short: "Step 15: the fetch wrapper (C)",
  heading: "Step 15: the fetch wrapper (C8)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** one module, `client/src/lib/api.js`, through which **every** call to the server goes. It keeps the access token in memory and adds it to each request. When the server answers 401 it asks for a new token **by itself**, once, and repeats the request. It shares identical GET requests that run at the same time, keeps GET answers for 5 seconds, and turns every failure into one kind of error. This is the C8 item of your list.",
    },
    {
      type: "p",
      text: "**You will learn:** the details of `fetch` (headers, a JSON body, `res.ok`, an empty body), why a token lives in memory and not in `localStorage`, how to share one running promise between many callers, why a refresh must run only once at a time, and a small cache that stays correct.",
    },
    { type: "p", text: "**Before you start:** Step 14 works (the client shell), and the server has the auth routes of steps 3 to 5 (`login`, `refresh`, `logout`, `me`) and the content routes of step 7. You test in the browser console, because the sign-in page comes in a later step." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Create `client/src/lib/api.js` with its module state: the token, the running refresh, a map of running GETs and a map for the cache.",
        "Write `ApiError`, `setAccessToken`, `setOnUnauthorized` and the small helper `readJson`.",
        "Write `refresh()`: one shared refresh at a time.",
        "Write `send(method, path, body, canRetry)`: the header, the call, the one silent retry and the error.",
        "Write `get` (cache and sharing) and `change` (POST, PATCH, DELETE), and export `api`.",
        "In `pages/Home.jsx` replace the `fetch` call by `api.get(\"/health\")`.",
        "Test the 15 cases in the table, in the browser console and in the Network tab.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["Where is the access token kept?", "In a variable of the module, in memory.", "A script that runs in the page (XSS) can read `localStorage`. A variable inside a module is much harder to reach. The price: a reload loses it, and the silent refresh gets it back."],
        ["How does the client get a token after a reload?", "The first call answers 401. The wrapper calls `/auth/refresh`, the browser sends the `httpOnly` cookie by itself, and the call is repeated.", "The cookie lasts one day and cannot be read by scripts. The same code restores the session and renews an expired token."],
        ["Which 401 answers start a refresh?", "Every 401 except the answers of `login`, `register`, `refresh` and `logout`.", "A wrong password is a real answer. A 401 from `refresh` itself means the session is over, and trying to refresh it again would loop for ever."],
        ["How many times is a call repeated?", "Once.", "If the repeated call fails with 401 again, the problem is not the token."],
        ["Why must parallel calls share one refresh?", "With a rotating refresh token (step 4, version B) the first refresh uses up the cookie, so a second refresh at the same moment gets 401 and the user is signed out.", "You will see this with your own eyes in the test table (row 8)."],
        ["What is a shared GET?", "If the same GET is already running, the second caller waits for **the same promise** and no second request is sent.", "A page that asks for the same list in three components makes one request."],
        ["What does the 5-second cache do?", "A GET answer is kept for 5 seconds and returned as a **copy**. Any POST, PATCH or DELETE that succeeds clears it. A new token (sign-in or sign-out) clears it too.", "Moving between pages feels fast, the list is never stale after you change something, and one user never sees the answers of another."],
        ["What does a failure look like to the caller?", "An `ApiError` with `status` and `message`. The message is the server's own `message` when there is one.", "Pages show `error.message` and decide by `error.status`, and do not parse answers themselves."],
      ],
    },
    {
      type: "note",
      label: "No CORS here",
      text: "The Vite proxy (step 1) makes the browser think that the page and the API are the same address. That is why the code calls `/api/...` and not `http://localhost:4000/...`, and why the cookie is sent without extra settings.",
    },

    { type: "h4", text: "Part B: the first part of the file" },
    {
      type: "p",
      text: "Create `client/src/lib/api.js`. **You write it** from the outline.",
    },
    {
      type: "steps",
      items: [
        "Constants and state at the top: `CACHE_MS = 5000`; `NO_REFRESH`, the list `[\"/auth/login\", \"/auth/register\", \"/auth/refresh\", \"/auth/logout\"]`; `let accessToken = null`; `let onUnauthorized = () => {}`; `let refreshing = null`; `const running = new Map()` (GET path to its running promise); `const cache = new Map()` (GET path to `{ at, data }`).",
        "`export class ApiError extends Error`: its constructor takes `status` and `message`, calls `super(message)` and stores `this.name = \"ApiError\"` and `this.status`.",
        "`export function setAccessToken(token)`: save it and **clear the cache**. Answers belong to one user, so a new token means new answers.",
        "`export function setOnUnauthorized(callback)`: save it. The sign-in context of a later step will use it to forget the user when the session ends.",
        "`readJson(res)`: read `await res.text()`, and return `JSON.parse(text)` when it is not empty, otherwise `null`. A 204 answer and some error answers have no body, and `res.json()` throws on an empty body (see the errors table).",
      ],
    },

    { type: "h4", text: "Part C: the shared refresh" },
    {
      type: "p",
      text: "`refresh()` sends `POST /api/auth/refresh` (no body; the cookie goes along by itself). The idea: **keep the running promise in a variable**. The first caller starts it, and every caller that comes while it runs gets the same promise. When it ends, the variable is emptied.",
    },
    {
      type: "code",
      label: "The shared refresh: fill in the blanks",
      text: 'function refresh() {\n  if (!____) {\n    refreshing = fetch("/api/auth/refresh", { method: "____" })\n      .then(async (res) => {\n        if (!res.ok) throw new ApiError(res.status, "Session ended");\n        const data = await readJson(res);\n        accessToken = data.____;\n      })\n      .finally(() => {\n        refreshing = ____;\n      });\n  }\n  return ____;\n}',
    },
    {
      type: "list",
      items: [
        "**`.finally`** runs when the promise ends, whether it worked or failed, so the next refresh can start.",
        "**A failed refresh rejects the promise,** and every caller that waits gets the same error.",
        "**The cookie path.** The refresh cookie was set with `path: /api/auth`, so the browser sends it only to addresses under that path. `/api/auth/refresh` is under it.",
      ],
    },

    { type: "h4", text: "Part D: send" },
    {
      type: "p",
      text: "`send(method, path, body, canRetry)` makes one request, and repeats it once after a refresh. It is the heart of the wrapper. **You write it** from this list:",
    },
    {
      type: "steps",
      items: [
        "Make `headers = {}`. If `body !== undefined`, add `\"Content-Type\": \"application/json\"`. If `accessToken` exists, add `Authorization: \"Bearer \" + accessToken`.",
        "Call `fetch(\"/api\" + path, { method, headers, body })` inside `try`. The body is `undefined` when there is none, and `JSON.stringify(body)` otherwise. In `catch` (the browser could not connect at all) throw `new ApiError(0, \"The server cannot be reached\")`.",
        "**The silent retry:** if `res.status === 401` and `canRetry` and `!NO_REFRESH.includes(path)`: call `await refresh()` inside `try`. If it throws, set `accessToken = null`, clear the cache, call `onUnauthorized()` and throw the same error. If it works, `return send(method, path, body, false)`. The `false` is what stops a second round.",
        "Read the answer with `readJson(res)`. If `!res.ok`, throw `new ApiError(res.status, data?.message ?? ...)`. When the server sent no message, use `\"The server is not answering\"` for status 502 or more (the proxy answers 502 when the server is down) and `\"Request failed\"` otherwise.",
        "Otherwise return `data`.",
      ],
    },
    {
      type: "note",
      label: "A mistake that tests find",
      text: "It is tempting to skip the refresh for every path that starts with `/auth/`. That also skips `/auth/me`, and `/auth/me` is the call that **restores the session** after a reload: it answers 401 `No token`, the wrapper refreshes, and the call succeeds. Skip only the four routes in the list.",
    },

    { type: "h4", text: "Part E: get, change and the export" },
    {
      type: "code",
      label: "get: fill in the blanks",
      text: 'async function get(path) {\n  const cached = cache.get(path);\n  if (cached && Date.now() - cached.at < ____) return structuredClone(cached.data);\n  if (!running.____(path)) {\n    const promise = send("GET", path, undefined, true)\n      .then((data) => {\n        cache.set(path, { at: Date.now(), data });\n        return data;\n      })\n      .finally(() => running.____(path));\n    running.set(path, promise);\n  }\n  return structuredClone(await running.get(path));\n}',
    },
    {
      type: "list",
      items: [
        "**`structuredClone`** gives each caller its own copy. Without it, a page that changes the list it received (a `push` or a `sort`) would change the cached answer for everyone else.",
        "**The order matters:** first the cache, then a running request, and only then a new request.",
        "**A failed GET is not cached,** because `.then` is skipped, and `.finally` still removes it from `running`.",
      ],
    },
    {
      type: "p",
      text: "`change(method, path, body)` calls `send(method, path, body, true)`, then **clears the cache** and returns the data. Finally export `api`: an object with `get`, and `post`, `patch` and `delete` that call `change` (give `post` an empty object `{}` when no body is passed, so that the header and the JSON are always right).",
    },
    {
      type: "p",
      text: "Last, open `pages/Home.jsx` and replace the `fetch(\"/api/health\")` and its `.then(res => res.json())` by `api.get(\"/health\")` (import `api` from `../lib/api.js`). The page must still show `Server status: ok`.",
    },

    { type: "h4", text: "Part F: test it" },
    {
      type: "p",
      text: "Start the server and the client. Register a user with Postman if you have none. Open the page, press F12 and open the **Console** and the **Network** tab (filter `Fetch/XHR`). For rows 7 and 8 set `expiresIn` of the access token to `\"10s\"` in `server/utils/tokens.js` and restart the server (put `\"30m\"` back at the end). Type the commands in the Console.",
    },
    {
      type: "table",
      head: ["What you do", "Expected result"],
      rows: [
        ["`const m = await import(\"/src/lib/api.js\")`", "The module is loaded (this works only on the development server). The Home page shows `Server status: ok`"],
        ["`const d = await m.api.post(\"/auth/login\", { email: \"...\", password: \"...\" }); m.setAccessToken(d.accessToken)`", "No error. `d` holds `accessToken` and `user`"],
        ["`await m.api.get(\"/auth/me\")`", "`{ user: { id, role } }`. In the Network tab the request has the header `Authorization: Bearer ...`"],
        ["`await m.api.get(\"/content\")` twice at once: `await Promise.all([m.api.get(\"/content\"), m.api.get(\"/content\")])`", "One request in the Network tab (the second caller shared it). Run the single `get` again within 5 seconds: no new request. Run it after 6 seconds: a new request"],
        ["`await m.api.post(\"/content\", { text: \"hello\" })` and then `await m.api.get(\"/content\")`", "The POST works (201), and the GET makes a **new** request that includes `hello` (the cache was cleared)"],
        ["`const a = await m.api.get(\"/content\"); a.items.push(\"x\"); (await m.api.get(\"/content\")).items.length`", "The length is **not** increased by 1: your change did not reach the cache"],
        ["Temporarily set `expiresIn` to `\"10s\"`, restart the server, sign in again and call `m.setAccessToken(...)`, wait 11 seconds, then `await m.api.get(\"/auth/me\")`", "It works. The Network tab shows three requests: `me` (401), `refresh` (200), `me` (200). The silent refresh works"],
        ["Wait 11 seconds again. Then `await Promise.all([m.api.get(\"/auth/me\"), m.api.get(\"/content\"), m.api.get(\"/playlists\")])`", "All three work, and there is **exactly one** `refresh` request. Now see the problem it solves: after another 11 seconds run `await Promise.all([fetch(\"/api/auth/refresh\", { method: \"POST\" }), fetch(\"/api/auth/refresh\", { method: \"POST\" })])` and look at the two status codes: one 200 and one 401 (version B of step 4)"],
        ["Reload the page. Import the module again and run `await m.api.get(\"/auth/me\")`", "It works without any sign-in: the answer was 401 `No token`, the refresh used the cookie, and the call was repeated"],
        ["`try { await m.api.delete(\"/content/abc\") } catch (e) { console.log(e.name, e.status, e.message) }`", "`ApiError 400 Invalid id` (the message comes from the server)"],
        ["`await m.api.delete(\"/content/<id of one of yours>\")`", "It prints `null` (the server answered 204 with no body), and the next list does not hold that item"],
        ["`await m.api.post(\"/auth/logout\"); m.setAccessToken(null)`, then `try { await m.api.get(\"/auth/me\") } catch (e) { console.log(e.status, e.message) }`", "`401 Session ended`. The Network tab shows one `me` and one `refresh`, and no loop"],
        ["`m.setOnUnauthorized(() => console.log(\"signed out\"))` and repeat the last call", "`signed out` is printed once"],
        ["Stop the server, wait 6 seconds, then `try { await m.api.get(\"/health\") } catch (e) { console.log(e.status, e.message) }`", "`502 The server is not answering`"],
        ["Start the server again, and reload the Home page", "`Server status: ok` again. `npm run build` and `npm run lint` pass"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the result shown.",
        "An expired token is renewed without the page noticing, and parallel calls cause one refresh.",
        "A reload keeps you signed in while the cookie is valid, and a dead session stops with `Session ended` and no loop.",
        "No page needs to call `fetch` itself: `api.get`, `api.post`, `api.patch` and `api.delete` are enough.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`Uncaught (in promise) ApiError: No token` after a reload", "The refresh was skipped for `/auth/me`, because the check skips every path under `/auth/`", "Skip only `NO_REFRESH` (login, register, refresh, logout)."],
        ["Endless `refresh` requests in the Network tab", "The wrapper tries to refresh after the refresh itself answered 401", "Keep `/auth/refresh` in `NO_REFRESH`, and repeat a call only once (`canRetry`)."],
        ["You are signed out at random when several things load", "Each call starts its own refresh, and the second use of a rotated cookie gets 401", "Keep one running refresh promise in a variable and return it to every caller."],
        ["`SyntaxError: Unexpected end of JSON input`", "You called `res.json()` on an empty body (a 204, or an error with no body)", "Read `res.text()` and parse it only when it is not empty (`readJson`)."],
        ["`SyntaxError: Unexpected token '<', \"<!doctype \"... is not valid JSON`", "The address does not start with `/api`, so the Vite server answered with `index.html`", "Call `\"/api\" + path`, and check the proxy in `vite.config.js`."],
        ["`TypeError: Cannot read properties of null (reading 'accessToken')`", "The refresh answer had no body, so `data` is `null`", "Check `res.ok` first and the answer of the server in the Network tab."],
        ["`TypeError: Failed to fetch`", "The browser could not connect at all (the development server is down)", "Start `npm run dev`. The wrapper turns it into `ApiError` with status 0."],
        ["A list shows old data after you changed it", "The cache was not cleared after a change", "Call `cache.clear()` after every successful POST, PATCH or DELETE."],
        ["Changing a list in a page also changes it elsewhere", "The cache returns the same object to everyone", "Return `structuredClone(data)`."],
        ["After you sign out, the next user sees the old answers", "The cache survived the change of the token", "Clear the cache in `setAccessToken`."],
        ["The cookie is not sent to the refresh route", "The address is not under the cookie path `/api/auth`", "Call exactly `/api/auth/refresh`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `fetch api response ok empty body`, `javascript share one promise between callers`, `structuredClone mdn` (MDN is fine for your own search) and `refresh token rotation race condition`.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why is the access token kept in memory and not in `localStorage`?",
      blocks: [{ type: "p", text: "Any script that runs in your page can read `localStorage`, so one XSS hole would steal the token. A module variable is not part of the storage that scripts read by default. The price is that a reload loses it, and the `httpOnly` refresh cookie gives a new one." }],
    },
    {
      type: "reveal",
      summary: "Why must parallel calls share one refresh?",
      blocks: [{ type: "p", text: "With rotation, a refresh token works once. If three calls each start a refresh, the first one uses the cookie and the others send an old one, get 401 and end the session. One shared promise makes one request, and every caller continues with the new token." }],
    },
    {
      type: "reveal",
      summary: "Why does a 401 from `/auth/login` or `/auth/refresh` not start a refresh?",
      blocks: [{ type: "p", text: "A 401 from login is a real answer (a wrong password). A 401 from refresh means the session is over. Refreshing again would not help and would loop. The list `NO_REFRESH` and the single retry stop both problems." }],
    },
    {
      type: "reveal",
      summary: "Why return a copy of a cached answer, and why clear the cache after a change and after a new token?",
      blocks: [{ type: "p", text: "A copy keeps one page from changing what another page receives. The cache is cleared after a change so that the next list is not stale, and after a new token because answers belong to one user." }],
    },
    {
      type: "reveal",
      summary: "What is the difference between sharing a GET and caching a GET?",
      blocks: [{ type: "p", text: "Sharing is about calls that overlap in time: while a request runs, callers wait for the same promise. Caching is about calls that come later: for 5 seconds the finished answer is reused. Both save requests, and neither is used for POST, PATCH or DELETE." }],
    },

    { type: "h4", text: "Your notes for Step 15" },
    NOTES_TABLE([
      ["1. What", "One sentence each: the wrapper, `ApiError`, a shared promise, a silent refresh, a cache with a time limit, `structuredClone`."],
      ["2. Why", "Why the token is in memory; why the refresh is shared; why only some paths skip the refresh; why the cache is cleared; why the retry happens once."],
      ["3. Code from memory", "Close this page and write `refresh` and `send` from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "The three requests of an expired token in the Network tab: `me` 401, `refresh` 200, `me` 200."],
    ]),
    {
      type: "say",
      text: "Every call goes through one wrapper. The access token lives in memory, so a script cannot read it from storage, and an httpOnly cookie restores it. On a 401 the wrapper runs one shared refresh, so parallel calls cannot break a rotating refresh token, and repeats the request once. Identical GETs share one promise, answers are cached for five seconds as copies, and any change or new token clears the cache. Errors become one ApiError with a status and the server message.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/client-fetch-wrapper` and commit with the title `Add the fetch wrapper with a silent refresh, shared GETs and a short cache`, in the `GIT.md` format. Check that `expiresIn` is back to `\"30m\"` and that `node_modules` and `.env` are not in the commit.",
    },
  ],
};

export const LAB_STEP_16: CastwiseSection = {
  id: "lab-step-16",
  group: "Phase 2: the client foundation",
  level: "core",
  short: "Step 16: toast and checklist (C)",
  heading: "Step 16: the toast provider (C4) and the password checklist (C1)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** two small pieces that every later page will use. **The toast provider (C4)** shows short messages at the bottom right from any page (`showToast(\"Saved\")`). A success message disappears after 4 seconds, and an error stays until the user closes it. **The password checklist (C1)** shows the three password rules and marks each one as met or not met while the user types. These are the C4 and C1 items of your list.",
    },
    {
      type: "p",
      text: "**You will learn:** React **Context** (create it, provide it, read it with your own hook), why a timer does not belong in an effect here, the functional form of `setState`, a first look at accessibility (`aria-live`, `role=\"alert\"`, a message that does not depend on colour), and a plain function that holds rules so that components only show them.",
    },
    { type: "p", text: "**Before you start:** Steps 14 and 15 work (the shell with routes, and `api.js`). Everything is in the `client` folder." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Create `src/context/toastContext.js`: the context and the `useToast` hook.",
        "Create `src/components/Toast.jsx`: one message with a Close button.",
        "Create `src/components/ToastProvider.jsx`: the list of toasts, `showToast` and `closeToast`.",
        "In `src/main.jsx` wrap `<App />` in `ToastProvider`, **inside** `BrowserRouter`.",
        "Add the position rules for `.toasts` and `.toast` to `src/index.css`.",
        "Create `src/lib/passwordRules.js`: the rules, `checkPassword` and `isPasswordValid`.",
        "Create `src/components/PasswordChecklist.jsx`.",
        "Add a temporary demo: two buttons on `Home`, and a password field with the checklist on `SignUp`.",
        "Test the 14 cases in the table.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["What is React Context?", "A way to give a value to every component below a point, without passing it as a prop through each level.", "Many pages need `showToast`. Passing it through every component would be long and easy to break."],
        ["Where does the provider sit?", "At the root, **inside** `BrowserRouter` and around `App`.", "A toast must survive a change of page. A provider inside one page would be removed with it."],
        ["How long does a toast stay?", "Success: 4 seconds. Error: until the user closes it.", "The same rule as FORGE: a success needs no action, an error must be read."],
        ["Where does the timer start?", "Inside `showToast`, when the toast is created.", "A timer in an effect restarts when the list changes, so older toasts would live longer (you will see this in the errors table)."],
        ["How does a screen reader know about a toast?", "The list has `aria-live=\"polite\"` (new items are read out when the reader is free) and an error has `role=\"alert\"` (read at once).", "A message that only appears visually is missed by people who cannot see it."],
        ["How does a toast show its kind?", "With a word: `Done:` or `Error:` before the message.", "Meaning must not depend only on colour or position."],
        ["Where do the password rules live?", "In `lib/passwordRules.js` as a list of rules, each with a label and a test function.", "The component only shows the result of the rules. The sign-up page and the reset page will use the same file."],
        ["Which rules?", "At least 8 characters, one number, one uppercase letter.", "The same as the server (steps 3 and 12). The server is the real guard, because a client can be bypassed. The checklist only helps the user."],
      ],
    },

    { type: "h4", text: "Part B: the context and the hook" },
    {
      type: "p",
      text: "Create `client/src/context/toastContext.js`. It exports the context object and a hook. The hook throws a clear error when it is used outside the provider, so a mistake shows at once and not as a strange `null` error later. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "client/src/context/toastContext.js: fill in the blanks",
      text: 'import { ____, useContext } from "react";\n\nexport const ToastContext = ____(null);\n\nexport function useToast() {\n  const value = ____(ToastContext);\n  if (!value) throw new Error("useToast must be used inside ToastProvider");\n  return value;\n}',
    },

    { type: "h4", text: "Part C: one toast" },
    {
      type: "p",
      text: "Create `src/components/Toast.jsx`. It receives two props, `toast` (an object with `id`, `message` and `type`) and `onClose`, and returns one `li`:",
    },
    {
      type: "list",
      items: [
        "The class is `\"toast \"` followed by the type, so you can style `success` and `error` later.",
        "An error has `role=\"alert\"`. A success has no role (give `role` the value `undefined`).",
        "A `strong` with `Error: ` or `Done: `, then the message.",
        "A `button` with `type=\"button\"`, `aria-label=\"Close\"` and the text `×`. Its `onClick` calls `onClose(toast.id)`. `type=\"button\"` stops it from submitting a form if a toast is ever placed inside one.",
      ],
    },

    { type: "h4", text: "Part D: the provider" },
    {
      type: "p",
      text: "Create `src/components/ToastProvider.jsx`. It keeps the list of toasts in state, gives `showToast` to the components below, and draws the list. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "client/src/components/ToastProvider.jsx: fill in the blanks",
      text: 'import { useState } from "react";\nimport { ToastContext } from "../context/toastContext.js";\nimport Toast from "./Toast.jsx";\n\nlet nextId = ____;\n\nexport default function ToastProvider({ children }) {\n  const [toasts, setToasts] = useState(____);\n\n  function closeToast(id) {\n    setToasts((list) => list.filter((toast) => toast.id !== ____));\n  }\n\n  function showToast(message, type = "success") {\n    const id = nextId++;\n    setToasts((list) => [...list, { id, message, type }]);\n    if (type !== "error") setTimeout(() => closeToast(id), ____);\n  }\n\n  return (\n    <ToastContext.____ value={{ showToast }}>\n      {children}\n      <ul className="toasts" aria-live="polite">\n        {toasts.map((toast) => (\n          <Toast key={toast.id} toast={toast} onClose={closeToast} />\n        ))}\n      </ul>\n    </ToastContext.____>\n  );\n}',
    },
    {
      type: "list",
      items: [
        "**`nextId` is outside the component** so it keeps counting. Every toast gets its own id, which is also its `key`.",
        "**`setToasts((list) => ...)`** gives you the newest list. If you wrote `setToasts([...toasts, x])` and two toasts were added in the same click, the second would use an old `toasts` and one would be lost.",
        "**The timer calls `closeToast`.** If the user closed the toast earlier, the filter finds nothing and does nothing, so nothing breaks.",
        "**`value={{ showToast }}` is a new object at each render,** so components that read the context render again when the list changes. With a short list this is fine.",
        "**The key must be the id, not the index.** With the index, React would reuse the wrong element when an older toast is removed.",
      ],
    },
    {
      type: "p",
      text: "Open `src/main.jsx` and put `<ToastProvider>` around `<App />`, **inside** `<BrowserRouter>`. Then add two rules to `src/index.css` (position only, plus one border so that a toast can be seen):",
    },
    {
      type: "table",
      head: ["Selector", "Rules", "What it does"],
      rows: [
        ["`.toasts`", "`position: fixed`, `right: 16px`, `bottom: 16px`, `margin: 0`, `padding: 0`, `list-style: none`, `display: flex`, `flex-direction: column`, `gap: 8px`", "Keeps the list at the bottom right of the window, above everything, and stacks the toasts with space between them."],
        ["`.toast`", "`display: flex`, `justify-content: space-between`, `align-items: center`, `gap: 12px`, `padding: 8px 12px`, `border: 1px solid`", "Puts the message and the Close button in one row, with a thin line around it."],
      ],
    },

    { type: "h4", text: "Part E: the password rules" },
    {
      type: "p",
      text: "Create `src/lib/passwordRules.js`. It has no React in it: only data and plain functions, so you can test it in the console. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "client/src/lib/passwordRules.js: fill in the blanks",
      text: 'export const passwordRules = [\n  { id: "length", label: "At least 8 characters", test: (password) => password.length >= ____ },\n  { id: "number", label: "One number", test: (password) => /____/.test(password) },\n  { id: "uppercase", label: "One uppercase letter", test: (password) => /____/.test(password) },\n];\n\nexport function checkPassword(password) {\n  return passwordRules.map((rule) => ({ id: rule.id, label: rule.label, met: rule.____(password) }));\n}\n\nexport function isPasswordValid(password) {\n  return checkPassword(password).____((rule) => rule.met);\n}',
    },
    {
      type: "list",
      items: [
        "**`\\d`** in a regular expression means one digit. `[A-Z]` means one capital letter from A to Z.",
        "**`checkPassword`** answers a list such as `[{ id, label, met }, ...]`, so the component only has to loop over it.",
        "**`isPasswordValid`** is for the Submit button of the sign-up page: it can stay disabled until all rules are met.",
      ],
    },

    { type: "h4", text: "Part F: the checklist component" },
    {
      type: "p",
      text: "Create `src/components/PasswordChecklist.jsx`. It receives the prop `password` and returns a `ul` with `aria-label=\"Password rules\"`. Inside it, one `li` for each result of `checkPassword(password)` (the `key` is `rule.id`). Each line reads, for example, `✓ At least 8 characters (met)` or `✗ One number (not met)`: a symbol **and** words, so it is clear without colour.",
    },

    { type: "h4", text: "Part G: a temporary demo" },
    {
      type: "p",
      text: "The real forms come in later steps, so for now add two things to test the pieces. They will be replaced.",
    },
    {
      type: "steps",
      items: [
        "In `pages/Home.jsx` get `showToast` with `const { showToast } = useToast();` and add two buttons under the status line: `Show a success toast` (`showToast(\"Saved\")`) and `Show an error toast` (`showToast(\"Could not save\", \"error\")`). Both have `type=\"button\"`.",
        "In `pages/SignUp.jsx` keep a `password` state (`useState(\"\")`), add `<label>Password <input type=\"password\" ... /></label>` as a **controlled** input (`value` and `onChange`), and show `<PasswordChecklist password={password} />` under it.",
      ],
    },

    { type: "h4", text: "Part H: test it" },
    {
      type: "table",
      head: ["What you do", "Expected result"],
      rows: [
        ["On Home click `Show a success toast`", "`Done: Saved ×` appears at the bottom right, and disappears by itself after about 4 seconds"],
        ["Click `Show an error toast`", "`Error: Could not save ×` appears and is still there after 10 seconds"],
        ["Click the `×` of that toast", "It disappears at once"],
        ["Click the success button, wait 2 seconds, click it again", "The first toast goes 4 seconds after its own click, and the second goes 2 seconds later. They do not vanish together"],
        ["Click the success button three times quickly", "Three toasts are stacked in order, and all three disappear by themselves"],
        ["Show an error toast, then click `Sign in` in the menu", "The toast is still shown on the new page"],
        ["Open the Elements tab and look at the list", "`ul.toasts` has `aria-live=\"polite\"`. An error `li` has `role=\"alert\"`, a success `li` has no role"],
        ["Open `/sign-up` with an empty field", "Three lines with `✗` and `(not met)`"],
        ["Type `abc`", "All three still `✗`"],
        ["Type `Abcdefg1`", "All three `✓` and `(met)`"],
        ["Replace it with `abcdefgh`", "Only `At least 8 characters` is `✓`"],
        ["In the Console: `const r = await import(\"/src/lib/passwordRules.js\")`, then `r.isPasswordValid(\"Ab1\")`, `r.isPasswordValid(\"Abcdefg1\")` and `r.checkPassword(\"Ab1\").map((x) => x.met)`", "`false`, `true` and `[false, true, true]`"],
        ["Temporarily remove `<ToastProvider>` from `main.jsx` and reload", "A blank page and the red console error `useToast must be used inside ToastProvider`. Put it back"],
        ["Run `npm run build` and `npm run lint`", "Both pass with no error"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the result shown.",
        "A success toast leaves by itself after 4 seconds, each toast on its own time, and an error stays until it is closed.",
        "Toasts stay when the page changes.",
        "The checklist changes while you type, and says the same as your server about what a valid password is.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`Error: useToast must be used inside ToastProvider`", "A component that calls `useToast` is not inside the provider", "Wrap `<App />` in `ToastProvider` in `main.jsx`."],
        ["`TypeError: Cannot destructure property 'showToast' of 'useContext(...)' as it is null.`", "The same mistake, in a hook that has no check", "Add the `if (!value) throw ...` line to `useToast`, and wrap the app."],
        ["An older toast stays longer each time a new one arrives (4 seconds became 6)", "The timer is in a `useEffect` that depends on `onClose`, which is a new function at each render, so every effect restarts", "Start the timer in `showToast`, once, when the toast is created."],
        ["Only the last toast is visible", "You wrote `setToasts([...toasts, x])` and the list was old, or you replaced the list", "Use `setToasts((list) => [...list, x])`."],
        ["`Warning: Each child in a list should have a unique \"key\" prop.`", "The toasts have no `key`, or the key is not unique", "Use `key={toast.id}`."],
        ["`The requested module '/src/context/toastContext.js' does not provide an export named 'useToast'`", "A name is written differently in the export and in the import", "Check that both say `useToast`, and that you used braces for a named export."],
        ["The Close button reloads the page", "The toast is inside a form and the button has no `type`", "Write `type=\"button\"`."],
        ["The checklist does not change while you type", "The input is not controlled, or `password` is not passed to the checklist", "Give the input `value` and `onChange`, and pass `password={password}`."],
        ["The checklist says met, but the server answers 400 at sign-up", "The rules in `passwordRules.js` differ from the server", "Copy the server rules exactly. The server is right."],
        ["The toast is under other content", "`position: fixed` is missing on `.toasts`", "Check the rule in `index.css`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `react context createContext useContext`, `react functional update setState previous state`, `aria-live polite vs assertive` and `role alert accessibility`.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "What problem does Context solve, and what are its three parts here?",
      blocks: [{ type: "p", text: "It gives a value to many components without passing it through every level as a prop. Here: `createContext` makes the context, the provider component supplies the value (`showToast`), and the `useToast` hook reads it in any component below." }],
    },
    {
      type: "reveal",
      summary: "Why is the timer started in `showToast` and not in an effect?",
      blocks: [{ type: "p", text: "An effect that depends on `onClose` runs again each time the provider renders, because `onClose` is a new function. Each run clears the old timer and starts a new one, so older toasts live longer whenever a new toast arrives. Starting the timer once, at creation, gives each toast exactly 4 seconds." }],
    },
    {
      type: "reveal",
      summary: "Why `setToasts((list) => [...list, x])` and not `setToasts([...toasts, x])`?",
      blocks: [{ type: "p", text: "State updates are not applied at once. The variable `toasts` is the value from the last render, so two updates in a row would both start from the same old list and one would be lost. The function form always receives the newest list." }],
    },
    {
      type: "reveal",
      summary: "What do `aria-live` and `role=\"alert\"` do, and why write `Error:` in words?",
      blocks: [{ type: "p", text: "A screen reader reads new items in an `aria-live` region when it is free, and reads an `alert` at once. Writing `Error:` or `Done:` means the meaning does not depend on colour or on seeing where the box appears." }],
    },
    {
      type: "reveal",
      summary: "The checklist already checks the rules. Why does the server check them again?",
      blocks: [{ type: "p", text: "The browser code can be skipped by any other client, such as Postman or a script. The checklist helps honest users to fix the password before sending it. The server check is the real protection, so the two must have the same rules, and the server wins when they differ." }],
    },

    { type: "h4", text: "Your notes for Step 16" },
    NOTES_TABLE([
      ["1. What", "One sentence each: Context, a provider, a custom hook, a controlled input, `aria-live`, a pure function."],
      ["2. Why", "Why the provider is inside the router; why the timer is not in an effect; why the functional `setToasts`; why the rules are in their own file."],
      ["3. Code from memory", "Close this page and write `ToastProvider.jsx` and `passwordRules.js` from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "Two toasts two seconds apart and when each disappears; the checklist for `abc` and for `Abcdefg1`."],
    ]),
    {
      type: "say",
      text: "The toast provider keeps the list in state at the root, inside the router, and exposes showToast through a context and a custom hook that throws outside the provider. Each toast starts its own timer when it is created, success messages close after four seconds and errors stay until closed, and the list is an aria-live region with role alert for errors. The password rules are plain data and functions in one file, shown by a checklist component and repeated on the server, which stays the real guard.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/client-toast-and-password-checklist` and commit with the title `Add the toast provider and the password rules checklist`, in the `GIT.md` format. The two demo pieces (the buttons on Home and the field on Sign up) stay in this commit; the sign-up step replaces them.",
    },
  ],
};

export const LAB_STEP_17: CastwiseSection = {
  id: "lab-step-17",
  group: "Phase 2: the client foundation",
  level: "core",
  short: "Step 17: auth context and routes (C)",
  heading: "Step 17: the auth context and the protected route (C7)",
  blocks: [
    {
      type: "p",
      text: "**Goal:** the client knows **who is signed in** and keeps pages private. An **auth context** holds the user, a `loading` flag, and the functions `login` and `logout`. When the page opens it asks the server `GET /api/auth/me` to **restore the session** from the refresh cookie. A **protected route** sends a visitor who is not signed in to `/sign-in`, and brings them back to the page they wanted after the sign-in. This is the C7 item of your list.",
    },
    {
      type: "p",
      text: "**You will learn:** a second Context with its hook (the same pattern as the toast), restoring a session after a reload, why a `loading` state is needed, a guard route with `Navigate` and `state`, and how the whole app reacts when the session ends.",
    },
    { type: "p", text: "**Before you start:** Steps 14 to 16 work, and the server has `login`, `refresh`, `logout` and `me` (steps 3 to 5) and the content routes (step 7). You need a registered user for the tests." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Create `src/context/authContext.js`: the context and the `useAuth` hook.",
        "Create `src/components/AuthProvider.jsx`: the state, the session restore, `login` and `logout`.",
        "Create `src/components/ProtectedRoute.jsx`.",
        "In `src/main.jsx` add `<AuthProvider>` inside `<ToastProvider>`.",
        "In `src/App.jsx` add a route without a path that uses `ProtectedRoute`, and put `account` inside it.",
        "Change `components/Layout.jsx`: the menu depends on the user, and a `Sign out` button.",
        "Create `pages/Account.jsx` and replace `pages/SignIn.jsx` with a small temporary form.",
        "Test the 13 cases in the table.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["Where is the proof that someone is signed in?", "On the server: the refresh cookie and the access token. The client keeps only a `user` object in memory.", "The client copy can be wrong or old. It is a convenience for drawing the page."],
        ["How is the session restored after a reload?", "The provider calls `api.get(\"/auth/me\")` when it starts. The first answer is 401 (no token in memory), `api.js` refreshes with the cookie (step 15), and the call is repeated.", "You get the user back with no new sign-in, and you wrote none of the refresh logic again."],
        ["What is `loading` for?", "It is `true` until that first call ends.", "Without it the app would not know the answer yet and would send a signed-in user to the sign-in page at every reload."],
        ["What does a protected route do?", "While loading it shows `Loading...`. With no user it redirects to `/sign-in`, with `replace` and the wanted page in `state`. Otherwise it draws its child routes (`Outlet`).", "One guard serves many pages, and the sign-in page can send the user back."],
        ["What happens when the session ends?", "`api.js` calls the function you gave to `setOnUnauthorized`. It sets the user to `null`, and the protected route redirects by itself.", "A page does not need its own code for an expired session."],
        ["Why does `login` call `/auth/me` after the sign-in?", "So that `user` always has the same shape, whichever way the user arrived.", "The login answer and the `me` answer can hold different fields. Running it showed `Role` empty after a sign-in and filled after a reload, until `login` also read `me`."],
        ["Is a protected route security?", "No. It only hides pages.", "Anyone can change client code. The server routes must still check the token and the owner, as you built in steps 5, 7 and 8."],
      ],
    },

    { type: "h4", text: "Part B: the context and the hook" },
    {
      type: "p",
      text: "Create `client/src/context/authContext.js`. It is the same pattern as `toastContext.js`: a context, and a hook that throws a clear error outside the provider. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "client/src/context/authContext.js: fill in the blanks",
      text: 'import { createContext, ____ } from "react";\n\nexport const AuthContext = ____(null);\n\nexport function useAuth() {\n  const value = useContext(____);\n  if (!value) throw new Error("useAuth must be used inside AuthProvider");\n  return value;\n}',
    },

    { type: "h4", text: "Part C: the provider" },
    {
      type: "p",
      text: "Create `src/components/AuthProvider.jsx`. It owns `user` (start `null`) and `loading` (start `true`), and gives `{ user, loading, login, logout }` to the app. **You write it** from the outline.",
    },
    {
      type: "steps",
      items: [
        "**The effect, once:** call `setOnUnauthorized(() => setUser(null))`. Then call `api.get(\"/auth/me\")`: `.then((data) => setUser(data.user))`, `.catch(() => setUser(null))`, `.finally(() => setLoading(false))`. A failed restore is normal for a visitor who is not signed in, so it only means \"nobody\".",
        "**`login(email, password)`:** `api.post(\"/auth/login\", { email, password })`, then `setAccessToken(data.accessToken)`, then `api.get(\"/auth/me\")` and `setUser(me.user)`. Errors are not caught here: the form shows them (a 401 has the server's own message).",
        "**`logout()`:** in a `try`, `await api.post(\"/auth/logout\")`; in `finally`, `setAccessToken(null)` and `setUser(null)`. The `finally` signs the user out of the page even when the server cannot be reached.",
        "**Return** `<AuthContext.Provider value={{ user, loading, login, logout }}>` around `children`.",
      ],
    },
    {
      type: "code",
      label: "The restore effect: fill in the blanks",
      text: 'useEffect(() => {\n  setOnUnauthorized(() => setUser(null));\n  api\n    .get("____")\n    .then((data) => setUser(data.____))\n    .catch(() => setUser(null))\n    .____(() => setLoading(false));\n}, []);',
    },
    {
      type: "list",
      items: [
        "**StrictMode runs this effect twice in development.** You will still see one `refresh` request, because step 15 made identical GETs share one promise.",
        "**`setAccessToken` clears the cache,** so a new user never sees the answers of the previous one.",
        "**Never keep the password** in state after the call. The form owns it and forgets it.",
      ],
    },
    {
      type: "p",
      text: "In `src/main.jsx` the order is `BrowserRouter`, `ToastProvider`, `AuthProvider`, `App`.",
    },

    { type: "h4", text: "Part D: the protected route" },
    {
      type: "p",
      text: "Create `src/components/ProtectedRoute.jsx`. It reads `user` and `loading` from `useAuth()` and the current place from `useLocation()`. **You write it** from the outline.",
    },
    {
      type: "code",
      label: "client/src/components/ProtectedRoute.jsx: fill in the blanks",
      text: 'import { ____, Outlet, useLocation } from "react-router";\nimport { useAuth } from "../context/authContext.js";\n\nexport default function ProtectedRoute() {\n  const { user, loading } = useAuth();\n  const location = useLocation();\n\n  if (loading) return <p>Loading...</p>;\n  if (!user) return <Navigate to="/sign-in" ____ state={{ from: ____ }} />;\n  return <Outlet />;\n}',
    },
    {
      type: "list",
      items: [
        "**`replace`** puts the sign-in address in place of the protected one in the browser history, so the Back button does not return to a page that redirects again.",
        "**`state={{ from: location }}`** carries the wanted place to the sign-in page, which reads it with `useLocation()`.",
        "**Order matters:** check `loading` first. A `user` of `null` while loading does not mean \"signed out\".",
      ],
    },
    {
      type: "p",
      text: "In `src/App.jsx`, inside the layout route, add a route with **no path** and `element={<ProtectedRoute />}`, and inside it the route `path=\"account\"` with the `Account` page. Every route placed inside it is protected.",
    },

    { type: "h4", text: "Part E: the menu and the pages" },
    {
      type: "steps",
      items: [
        "**Layout:** get `{ user, loading, logout }` from `useAuth()`, `showToast` from `useToast()` and `navigate` from `useNavigate()`. Show the links only when `!loading`: with a user, `Account` and a `Sign out` button; without a user, `Sign in` and `Sign up`. `Home` is always shown.",
        "**The sign-out handler:** `navigate(\"/\")` **first**, then `await logout()`, then `showToast(\"Signed out\")`. If you logged out first on `/account`, the guard would send you to the sign-in page with a message that is wrong after a deliberate sign-out.",
        "**`pages/Account.jsx`:** an `h1` `Account`, the line `Role: ` and `user.role`, and a `Load my content` button that calls `api.get(\"/content\")` and shows `You have N content items.` (catch the error in the click handler so that a failure does not leave an unhandled rejection). It is a test of a call that needs a token.",
        "**`pages/SignIn.jsx` (temporary, step 18 completes it):** read `{ user, loading, login }`, and `from = location.state?.from?.pathname ?? \"/\"`. While `loading`, return `null`. If there is a `user`, `return <Navigate to={from} replace />`. Otherwise show an `h1`, the line `Please sign in to see {from}.` when `location.state?.from` exists, and a form with an email input, a password input (both controlled) and a submit button. On submit: `preventDefault`, `await login(...)` in a `try`, and in `catch` show `error.message` in a `<p role=\"alert\">`.",
        "Notice that the form does not navigate after a good sign-in: `user` becomes set, the component draws again, and the `Navigate` above sends the user to `from`.",
      ],
    },

    { type: "h4", text: "Part F: test it" },
    {
      type: "p",
      text: "Start the server and the client, with the Network tab open and one registered user. For row 6 set the access token `expiresIn` to `\"10s\"` in `tokens.js` and restart the server (put `\"30m\"` back at the end).",
    },
    {
      type: "table",
      head: ["What you do", "Expected result"],
      rows: [
        ["Open `/account` while signed out", "You land on `/sign-in` and read `Please sign in to see /account.`"],
        ["Look at the Network tab for that first load", "One `me` request that answers 401, one `refresh` request that answers 401, and no more (StrictMode does not double them)"],
        ["Sign in with a right email and password", "You land on `/account` (the page you wanted). The header now shows `Account` and `Sign out`, and the page shows `Role: user`"],
        ["Reload the page on `/account`", "You stay on `/account`. For a moment you see `Loading...`, and the address never changes to `/sign-in`"],
        ["Click `Load my content`", "`You have N content items.` The request has an `Authorization: Bearer ...` header"],
        ["With the 10 second token wait 15 seconds (past the 5 second cache too), then click `Load my content`", "It works. The Network tab shows `content` 401, `refresh` 200, `content` 200"],
        ["Click `Sign out`", "The address is `/`, the header shows `Sign in` and `Sign up`, and the toast `Done: Signed out` appears"],
        ["Open `/account` again, then reload", "You are sent to `/sign-in`, and a reload keeps you signed out (the cookie was cleared)"],
        ["Sign in with a wrong password", "The server's message (for example `Invalid email or password`) appears under the form and you stay on `/sign-in`"],
        ["Sign in while you are already signed in (open `/sign-in`)", "You are sent to `/` at once"],
        ["On `/account` delete the cookie `refreshToken` in the Application panel, wait for the token to expire, then click `Load my content`", "The app sends you to `/sign-in` by itself, with the message `Please sign in to see /account.` No error is left in the console except the red `401` lines of the Network"],
        ["Temporarily remove `<AuthProvider>` from `main.jsx` and reload", "A blank page and the console error `useAuth must be used inside AuthProvider`. Put it back"],
        ["Run `npm run build` and `npm run lint`", "Both pass with no error"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the result shown.",
        "A reload on a protected page keeps you there, with no flash of the sign-in page.",
        "A sign-in sends you to the page you wanted, and a sign-out clears the user and the cached answers.",
        "When the session ends anywhere in the app, you are sent to the sign-in page by itself.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["`Error: useAuth must be used inside AuthProvider`", "A component that calls `useAuth` is outside the provider", "Wrap `<App />` in `AuthProvider` in `main.jsx`."],
        ["You go to `/sign-in` at every reload of a protected page", "The route does not wait for `loading`, so it sees `user` as `null` before the restore ends", "Return `Loading...` while `loading` is true, before you check `user`."],
        ["After a sign-in you land on `/` and not on the wanted page", "The redirect did not carry `state={{ from: location }}`, or the sign-in page does not read it", "Add the `state` to `Navigate`, and read `location.state?.from?.pathname`."],
        ["The Back button keeps returning to the sign-in page", "The redirect used a normal navigation", "Add `replace` to `Navigate`."],
        ["`TypeError: Cannot read properties of null (reading 'role')`", "A page uses `user.role` where `user` can still be `null`", "Use the page only inside `ProtectedRoute`, which draws it only when there is a user."],
        ["`Role:` is empty right after a sign-in and filled after a reload", "The login answer has other fields than the `me` answer", "After `login`, call `api.get(\"/auth/me\")` and store its `user`."],
        ["After a session ends, the page stays and shows nothing new", "`setOnUnauthorized` was never called", "Call `setOnUnauthorized(() => setUser(null))` in the provider effect."],
        ["After sign-out you still see the old user's list", "The cache was not cleared", "Call `setAccessToken(null)` in `logout`: it clears the cache."],
        ["The address and the page change again and again", "A sign-in page that is itself inside `ProtectedRoute` redirects to itself", "Keep `sign-in` and `sign-up` outside the protected route."],
        ["Sign out does nothing when the server is down", "`setUser(null)` is inside the `try`, after the call that failed", "Put `setAccessToken(null)` and `setUser(null)` in `finally`."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `react router protected route navigate replace state`, `react context authentication provider`, `react restore session on page load` and `useLocation state redirect after login`.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "Why does the provider start with `loading` set to true?",
      blocks: [{ type: "p", text: "Until the first call to `/auth/me` ends, the app does not know if someone is signed in. `user` is `null` in that time, and a route that trusted it would send a signed-in user to the sign-in page at every reload. `loading` says \"wait\"." }],
    },
    {
      type: "reveal",
      summary: "What do `replace` and `state={{ from: location }}` do in the redirect?",
      blocks: [{ type: "p", text: "`replace` swaps the protected address for the sign-in address in the history, so Back does not return to a page that redirects again. `state` carries the wanted page, so the sign-in page can send the user there after a good sign-in." }],
    },
    {
      type: "reveal",
      summary: "A protected route hides a page. Why is it not security?",
      blocks: [{ type: "p", text: "The code runs in the user's browser, and anyone can change it or call the API directly. The data is protected only by the checks of the server: the token, the role and the owner. The client guard only makes the app pleasant to use." }],
    },
    {
      type: "reveal",
      summary: "How does the app react by itself when the refresh cookie has expired?",
      blocks: [{ type: "p", text: "The next call that gets a 401 tries one refresh. The refresh fails, and `api.js` calls the function that the provider registered with `setOnUnauthorized`. That sets `user` to `null`, the protected route sees it and redirects to `/sign-in`. No page needs special code." }],
    },
    {
      type: "reveal",
      summary: "Why does `login` read `/auth/me` after the sign-in?",
      blocks: [{ type: "p", text: "The `login` answer and the `me` answer may contain different fields. Using `me` for the stored user gives it one shape on every path: after a sign-in, after a reload and after a refresh. One source of truth means fewer surprises." }],
    },

    { type: "h4", text: "Your notes for Step 17" },
    NOTES_TABLE([
      ["1. What", "One sentence each: an auth context, session restore, a protected route, `Navigate`, `location.state`, a guard against a flash of the sign-in page."],
      ["2. Why", "Why `loading` exists; why `replace`; why logout is in `finally`; why the client guard is not security."],
      ["3. Code from memory", "Close this page and write `AuthProvider.jsx` and `ProtectedRoute.jsx` from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "The sequence of addresses when you open `/account` signed out, sign in, and reload."],
    ]),
    {
      type: "say",
      text: "The auth context keeps the user and a loading flag in memory and restores the session at start by calling me, which refreshes through the httpOnly cookie when needed. A protected route waits for loading, redirects with replace and the wanted page in state, and the sign-in page returns the user there. When the session ends anywhere, the wrapper clears the user and the guard redirects. It is only convenience: the server checks the token and the owner on every request.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/client-auth-context` and commit with the title `Add the auth context, session restore and the protected route`, in the `GIT.md` format. The small sign-in form is temporary; the next step completes it. Check that `expiresIn` is back to `\"30m\"`.",
    },
  ],
};

export const LAB_STEP_18: CastwiseSection = {
  id: "lab-step-18",
  group: "Phase 2: the client foundation",
  level: "core",
  short: "Step 18: sign-up and sign-in (C)",
  heading: "Step 18: the sign-up and sign-in pages",
  blocks: [
    {
      type: "p",
      text: "**Goal:** two real forms. **Sign up** creates an account and signs the new user in. **Sign in** signs an existing user in and sends them to the page they wanted. They use everything you built before: the password checklist (C1), the toasts (C4), the fetch wrapper (C8) and the auth context (C7). When this step works, the client foundation is complete: you can sign up, sign in, reload and stay signed in, and sign out.",
    },
    {
      type: "p",
      text: "**You will learn:** controlled forms, `onSubmit` with `preventDefault`, a `submitting` state that stops a double submit, errors inside the form and results in a toast, the HTML attributes that make a form easy to use (`autoComplete`, `required`, `type=\"email\"`), a show-password checkbox, and how small pieces fit together into a page.",
    },
    { type: "p", text: "**Before you start:** Steps 15 to 17 work, and the server answers `POST /api/auth/register` and `POST /api/auth/login` as in step 3 (with the rate limits of step 6)." },

    { type: "h4", text: "Instructions at a glance" },
    {
      type: "steps",
      items: [
        "Create `src/components/PasswordField.jsx`: a password input with a `Show password` checkbox.",
        "Rewrite `src/pages/SignUp.jsx`: the form, the checklist, the submit with a `submitting` flag, the error, the toast.",
        "Rewrite `src/pages/SignIn.jsx`: the same shape, with the redirect to the page the user wanted.",
        "Test the 15 cases in the table.",
        "Write your notes, and commit.",
      ],
    },

    { type: "h4", text: "Part A: the idea, before the code" },
    {
      type: "table",
      head: ["Question", "The answer used here", "Why"],
      rows: [
        ["What does the sign-up page do after a good registration?", "It calls `login` with the same email and password, shows a toast `Account created` and lets the redirect take the user to `/`.", "The server's register route creates the account but gives no token (step 3). One more call saves the user from typing the same data again."],
        ["Where do errors go?", "Inside the form, under the button, in a `<p role=\"alert\">`. A result that needs no action (`Account created`, `Signed in`) is a toast.", "The same rule as FORGE: an error belongs next to the field that caused it, and a toast is for a result."],
        ["How is a double submit stopped?", "A `submitting` state: the handler returns at once if it is true, and the button is disabled while it is true.", "A user who clicks twice must not create two accounts, or hit the rate limit of step 6 for no reason."],
        ["Which checks does the page make?", "The browser checks `required` and the email shape (`type=\"email\"`). The sign-up button stays disabled until all three password rules are met.", "They help the user. The server checks again, because the client can be bypassed."],
        ["Whose messages are shown?", "The server's, as they are (`Email already registered`, `Invalid email or password`, `Account locked. Try again later`, `Too many attempts. Try again later`).", "`api.js` turns every failure into an `ApiError` with the server's message (step 15), so a page only shows `error.message`."],
        ["What if the user is already signed in?", "Both pages redirect (`Navigate`), sign-in to the page the user wanted and sign-up to `/`.", "A signed-in user has no reason to see a sign-in form."],
        ["Why `autoComplete`?", "`email` for the address, `new-password` on sign-up, `current-password` on sign-in.", "Password managers read these hints: they offer a saved password on sign-in and suggest a new strong one on sign-up."],
      ],
    },

    { type: "h4", text: "Part B: the password field" },
    {
      type: "p",
      text: "Create `src/components/PasswordField.jsx`. Both pages need a password input with a way to show the text, so it is written once. It receives the props `label`, `value`, `onChange` (it gets the new text, not the event) and `autoComplete`. **You write it** from the outline.",
    },
    {
      type: "steps",
      items: [
        "Keep `visible` in state (`useState(false)`).",
        "Return a `div` with two labels. The first wraps the text and an `<input>` whose `type` is `\"text\"` when `visible` is true and `\"password\"` otherwise, with `value`, `autoComplete` and `required`. Its `onChange` calls `onChange(event.target.value)`.",
        "The second label wraps a `<input type=\"checkbox\">` (`checked={visible}`, `onChange` saves `event.target.checked`) and the text `Show password`.",
      ],
    },
    {
      type: "note",
      label: "A label around an input",
      text: "When an `<input>` is inside its `<label>`, clicking the label text focuses the input, and a screen reader reads the label as the name of the field. That is why the pages use wrapping labels and need no `id` and `htmlFor`.",
    },

    { type: "h4", text: "Part C: the sign-up page" },
    {
      type: "p",
      text: "Open `src/pages/SignUp.jsx` and replace the demo of step 16. **You write it** from this plan:",
    },
    {
      type: "steps",
      items: [
        "Get `{ user, loading, login }` from `useAuth()` and `showToast` from `useToast()`. Keep `email`, `password`, `error` (text) and `submitting` (true or false) in state. **All hooks come first**, before any `return`.",
        "`if (loading) return null;` and `if (user) return <Navigate to=\"/\" replace />;`.",
        "Write `handleSubmit` (below).",
        "Draw: an `h1` `Sign up`; a `form` with an email `input` inside a label (`type=\"email\"`, `autoComplete=\"email\"`, `required`), the `PasswordField` (label `Password`, `autoComplete=\"new-password\"`), the `PasswordChecklist` of step 16, and a submit `button`.",
        "The button is `disabled` while `submitting` or when `!isPasswordValid(password)`. Its text is `Creating...` while submitting and `Create account` otherwise.",
        "Under the form: `{error && <p role=\"alert\">{error}</p>}`, and a line `Already have an account?` with a `Link` to `/sign-in`.",
      ],
    },
    {
      type: "code",
      label: "handleSubmit of the sign-up page: fill in the blanks",
      text: 'async function handleSubmit(event) {\n  event.____();\n  if (submitting || !isPasswordValid(password)) return;\n  setSubmitting(____);\n  setError("");\n  try {\n    await api.post("/auth/register", { email: email.trim(), password });\n    await ____(email.trim(), password);\n    showToast("Account created");\n  } catch (e) {\n    setError(e.____);\n    setSubmitting(false);\n  }\n}',
    },
    {
      type: "list",
      items: [
        "**`preventDefault`** stops the browser from sending the form itself and reloading the page.",
        "**On success `submitting` stays true.** After `login` the user is set, the page draws `Navigate`, and the form is gone. Setting it to false on a page that is leaving does nothing useful.",
        "**On failure** the button must work again, so `setSubmitting(false)` is in `catch`.",
        "**`email.trim()`** removes spaces that a paste can add. The server cleans the email too (step 3), and you must not rely on only one side.",
        "**If `register` works but `login` fails** (for example the server stops between the two calls), the user sees the error, and the account exists: signing in on the other page works.",
      ],
    },

    { type: "h4", text: "Part D: the sign-in page" },
    {
      type: "p",
      text: "Open `src/pages/SignIn.jsx` and replace the temporary form of step 17. It has the same shape as sign-up, with these differences:",
    },
    {
      type: "table",
      head: ["Part", "Sign in"],
      rows: [
        ["Fields", "An email and a `PasswordField` with `autoComplete=\"current-password\"`. No checklist (the user is not choosing a password now)."],
        ["Redirect when already signed in", "`<Navigate to={from} replace />`, where `from` is `location.state?.from?.pathname ?? \"/\"`."],
        ["The message about the wanted page", "When `location.state?.from` exists, show `Please sign in to see {from}.`"],
        ["Submit", "`await login(email.trim(), password)`, then `showToast(\"Signed in\")`. There is no `navigate`: when `user` is set the page draws `Navigate` and the user goes to `from`."],
        ["Button", "Disabled while `submitting`. Text `Signing in...` or `Sign in`."],
        ["Under the form", "The error in `<p role=\"alert\">`, and the line `No account yet?` with a `Link` to `/sign-up`."],
      ],
    },
    {
      type: "note",
      label: "No \"Forgot password\" link yet",
      text: "The reset routes exist on the server (step 12). The two client pages for them come in a later step, and the link is added then.",
    },

    { type: "h4", text: "Part E: test it" },
    {
      type: "p",
      text: "Start the server and the client, with the Network tab open (filter `Fetch/XHR`). Use a new email for the sign-up tests. Keep in mind the rate limits of step 6: 5 registrations an hour and 10 logins in 15 minutes per address (restart the server to reset them).",
    },
    {
      type: "table",
      head: ["What you do", "Expected result"],
      rows: [
        ["Open `/sign-up`", "An empty form. The button is disabled, and the three rules show `✗` and `(not met)`"],
        ["Look at the inputs in the Elements tab", "The email has `autocomplete=\"email\"` and the password has `autocomplete=\"new-password\"`"],
        ["Type a valid email and the password `short1`", "The button stays disabled. Only the number rule shows `✓`"],
        ["Type `Password1`", "All three rules show `✓` and the button is enabled"],
        ["Tick `Show password`", "The password is visible (the input has `type=\"text\"`). Untick: it is hidden again"],
        ["Click `Create account` (try a quick double click)", "The toast `Done: Account created` appears, you are on `/`, and the header shows `Account` and `Sign out`. The Network tab shows **one** `register` and one `login`"],
        ["Sign out, open `/sign-up` and register the same email again", "`Email already registered` under the form. You stay on `/sign-up` and the button works again"],
        ["Click `Sign in` at the bottom", "You are on `/sign-in`"],
        ["Sign in with a wrong password", "`Invalid email or password` under the form, and you stay on `/sign-in`"],
        ["Sign in with the right password", "The toast `Done: Signed in`, and you are on `/`. If you came from `/account`, you are on `/account`"],
        ["While signed in, open `/sign-up` and `/sign-in`", "Both send you away at once (to `/`)"],
        ["Reload the page", "You are still signed in"],
        ["Sign in with a wrong password five times in a row, then once with the right one", "The message `Account locked. Try again later` (status 423, step 3)"],
        ["Make more than 5 registrations in an hour", "`Too many attempts. Try again later` under the form (status 429, step 6)"],
        ["Stop the server and press `Sign in`", "`The server is not answering` under the form, and the button works again"],
      ],
    },

    { type: "h4", text: "Done when" },
    {
      type: "list",
      items: [
        "Every row of the table gives the result shown.",
        "You can sign up, sign in, reload, stay signed in, and sign out, and a protected page sends you back after sign-in.",
        "A double click never creates two accounts, and every server error appears under the form in the server's own words.",
        "No page calls `fetch` itself.",
      ],
    },

    { type: "h4", text: "If it fails: the errors you are likely to see" },
    {
      type: "table",
      head: ["What you see", "Cause", "Fix"],
      rows: [
        ["The page reloads and the fields are empty when you press the button", "`preventDefault` is missing, so the browser sends the form itself", "Call `event.preventDefault()` first in `handleSubmit`."],
        ["`Rendered more hooks than during the previous render.`", "A hook is called after an early `return` (for example `useState` below `if (user) return ...`)", "Put every hook above the `return` lines."],
        ["The checklist and the button do not react to typing", "An input is not controlled, or `PasswordField` gives the event and not the text to `onChange`", "Pass `value` and `onChange`, and call `onChange(event.target.value)`."],
        ["Two accounts or two `register` requests after a double click", "No `submitting` check", "Return at once when `submitting` is true, and disable the button."],
        ["The button stays disabled after an error", "`setSubmitting(false)` is missing in `catch`", "Reset it in `catch`."],
        ["`Email and password are required` although the fields are filled", "The state names differ from the names in the request body, or the body is sent without `Content-Type`", "Check the body in the Network tab; `api.post` sets the header by itself."],
        ["After sign-up you are on `/sign-in`", "The page navigates to the sign-in page instead of calling `login`", "Call `login` after `register`: the redirect does the rest."],
        ["After a good sign-in nothing happens", "The page has no `Navigate` for a user, or `login` does not set the user", "Check `if (user) return <Navigate ... />` and that `login` calls `setUser`."],
        ["The password manager does not offer a saved password", "No `autoComplete=\"current-password\"` and a field without a clear `type=\"password\"`", "Add the attributes of Part A."],
        ["The error stays after you start a new attempt", "`setError(\"\")` is missing at the start of `handleSubmit`", "Clear the error before the call."],
      ],
    },
    {
      type: "list",
      items: [
        "**Search tip:** `react controlled form onSubmit preventDefault`, `autocomplete attribute new-password current-password`, `react navigate after login redirect` and `aria role alert form error`.",
      ],
    },

    { type: "h4", text: "Check yourself" },
    { type: "p", text: "Answer each aloud first, then open the answer:" },
    {
      type: "reveal",
      summary: "What is a controlled input, and why does the checklist need one?",
      blocks: [{ type: "p", text: "A controlled input gets its text from React state (`value`) and tells React about every change (`onChange`). The state is always the current text, so other parts of the page, such as the checklist and the button, can read it while the user types." }],
    },
    {
      type: "reveal",
      summary: "What does `preventDefault` do in a submit handler?",
      blocks: [{ type: "p", text: "A form that is submitted makes the browser load a new page with the data. `preventDefault` cancels that, so your code can send the data with `fetch`, keep the page, and show the answer without a reload." }],
    },
    {
      type: "reveal",
      summary: "Why a `submitting` flag, and why on success is it not set back to false?",
      blocks: [{ type: "p", text: "It stops a second submit while the first is running, so a double click cannot create two accounts. On success the user is set and the page redirects away, so the form is gone. On failure the user must be able to try again, so the flag is reset in `catch`." }],
    },
    {
      type: "reveal",
      summary: "Why are errors shown in the form and results in a toast?",
      blocks: [{ type: "p", text: "An error needs a decision from the user at the place where they are looking: fix the field or try again. A result such as `Signed in` needs no action, so a message that fades is enough, and it can survive a change of page." }],
    },
    {
      type: "reveal",
      summary: "The page already checks the password rules. Why does the server check them again?",
      blocks: [{ type: "p", text: "The client code can be skipped by any other client, so only the server check is a real protection. The client checks give faster help to honest users. When the two differ, the server wins, and the page shows the server's message." }],
    },

    { type: "h4", text: "Your notes for Step 18" },
    NOTES_TABLE([
      ["1. What", "One sentence each: a controlled form, `preventDefault`, a `submitting` flag, `autoComplete`, an inline error, a toast."],
      ["2. Why", "Why `register` is followed by `login`; why errors are inline and results are toasts; why hooks come before the early returns."],
      ["3. Code from memory", "Close this page and write `handleSubmit` of the sign-up page and the shape of the sign-in page from a blank file. Compare."],
      ["4. A mistake", "The error you met and how you found its fix."],
      ["5. Example", "The requests of one sign-up in the Network tab, in order, and what the page shows after each."],
    ]),
    {
      type: "say",
      text: "The sign-up and sign-in pages are controlled forms. The page prevents the default submit, guards against a double submit with a flag, calls the wrapper, and shows the server's own error message under the form. A good sign-up registers, then signs in, and the redirect for a signed-in user does the navigation. The password checklist and the disabled button help the user, and the server stays the real check.",
    },
    {
      type: "note",
      label: "Commit",
      text: "When everything works, create the branch `feature/client-sign-up-and-sign-in` and commit with the title `Add the sign-up and sign-in pages`, in the `GIT.md` format. The client foundation (phase 2) is complete after this commit.",
    },
  ],
};

export const LAB_PART: CastwisePart = {
  id: "castwise-lab",
  title: "Practice project: the Components Lab",
  intro:
    "The project that you build yourself, one step at a time, with no assistant. Each page gives the goal, exact commands, an outline with a skeleton that you fill in, a test for \"done\", the errors you are likely to meet, questions to check yourself and a place for your notes. The pages are plain React, Express and HTML, with CSS only for placement. The steps follow the roadmap in the order of the server first, then the client, then continuous integration and delivery.",
  chapters: true,
  sections: [LAB_STEP_1, LAB_STEP_2, LAB_STEP_3, LAB_STEP_4, LAB_STEP_5, LAB_STEP_6, LAB_STEP_7, LAB_STEP_8, LAB_STEP_9, LAB_STEP_10, LAB_STEP_11, LAB_STEP_12, LAB_STEP_13, LAB_STEP_14, LAB_STEP_15, LAB_STEP_16, LAB_STEP_17, LAB_STEP_18],
};
