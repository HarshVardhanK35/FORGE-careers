// Debugging, level 2 (intermediate): 3 sets of 18 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const DEBUGGING_LEVEL_2: QuestionBank = {
  skillId: "debugging",
  level: 2,
  questions: [
    {
      "id": "dbg-method-l2-s1-q01",
      "topicId": "dbg-method",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst bakeryInput = ['bun', 'rye', 'rye', 'cake'];\nconst bakeryExpected = xs => xs.map((x, i) => (i + 1) + ':' + x);\n// Faulty bakery fixture drops duplicate items; this is the bug under study.\nconst bakeryActual = xs => bakeryExpected([...new Set(xs)]);\n// Exact line comparison and greedy single-item reduction; not a global minimum.\nfunction bakeryDiff(xs) {\n  const a = bakeryExpected(xs), b = bakeryActual(xs);\n  for (let i = 0; i < Math.max(a.length, b.length); i++) {\n    if (a[i] !== b[i]) return { line: i + 1, want: a[i], got: b[i] };\n  }\n  return null;\n}\nfunction bakeryReduce(xs) {\n  let kept = [...xs];\n  for (let i = 0; i < kept.length;) {\n    const candidate = kept.filter((_, j) => i !== j);\n    if (bakeryDiff(candidate)) { kept = candidate; i = 0; }\n    else i++;\n  }\n  return kept;\n}\nconst bakerySmall = bakeryReduce(bakeryInput);\nconst bakeryMismatch = bakeryDiff(bakerySmall);\nconsole.log(bakerySmall.join(','));\nconsole.log(bakeryMismatch.line + ' expected=' + bakeryMismatch.want +\n  ' actual=' + (bakeryMismatch.got ?? '<missing>'));",
      "partA": {
        "ask": "What does this print? Give the two lines, with no quotes around either line.",
        "accepted": [
          "rye,rye\n2 expected=2:rye actual=<missing>"
        ]
      },
      "partB": {
        "ask": "After fixing the bakery defect, what is the purpose of a regression test?",
        "options": [
          "It records the internal calls made during a successful execution.",
          "It measures the execution cost of processing larger input lists.",
          "It checks that a previously fixed failure does not return.",
          "It documents the developer tools used to investigate the failure."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `bakeryReduce` preserves a failure and how `bakeryDiff` identifies the reported line.",
        "keyPoints": [
          "`bakeryActual` drops duplicate items.",
          "`bakeryReduce` accepts a removal when `bakeryDiff` still finds a mismatch.",
          "The reduced input contains two `rye` items.",
          "`bakeryDiff` reports the first unequal line, treating absent output as missing."
        ],
        "modelAnswer": "`bakeryActual` removes duplicate items before rendering, unlike `bakeryExpected`. The reducer tries removing one item and keeps that removal when the output still differs. It eventually retains two `rye` items because removing either would eliminate the failure. Their second expected line has no actual counterpart, so the mismatch is on line 2."
      }
    },
    {
      "id": "dbg-errors-l2-s1-q02",
      "topicId": "dbg-errors",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\n// Fixture: Error is created and thrown in the same statement inside readTicket.\nconst ticketStack = 'Error: fake ticket failure\\n' +\n  '    at readTicket (/desk/node_modules/scanner/read.cjs:8:3)\\n' +\n  '    at scanTicket (/desk/node_modules/scanner/index.cjs:4:7)\\n' +\n  '    at admitGuest (/desk/src/gate.cjs:12:2)\\n' +\n  '    at openDesk (/desk/src/main.cjs:6:1)';\n// Supports these synchronous named frames and project paths; no async/native frames.\nfunction ticketInspect(text) {\n  const frames = text.split('\\n').slice(1).map(line => ({\n    name: line.trim().split(' ')[1], dependency: line.includes('/node_modules/')\n  }));\n  return [frames[0].name + ' caller=' + frames[1].name,\n    'dependencies=' + frames.filter(f => f.dependency).length +\n    ' project=' + frames.filter(f => !f.dependency).length,\n    'start=' + frames.find(f => !f.dependency).name];\n}\nconsole.log(ticketInspect(ticketStack).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the three lines in order.",
        "accepted": [
          "readTicket caller=scanTicket\ndependencies=2 project=2\nstart=admitGuest"
        ]
      },
      "partB": {
        "ask": "When adding context to a caught error, what does the standard `cause` property provide?",
        "options": [
          "It retains the underlying error for later inspection.",
          "It identifies the source file selected for a breakpoint.",
          "It supplies the recovery value returned to the caller.",
          "It stores the HTTP status assigned to the response."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-console-l2-s1-q03",
      "topicId": "dbg-console",
      "set": 1,
      "environment": "node",
      "code": "// .cjs\nconst { Console } = require('node:console');\nconst { Writable } = require('node:stream');\n// Uses real Node formatting for a shallow object; no browser live-object preview.\nfunction orchardCapture() {\n  let out = '', err = '';\n  const stdout = new Writable({ write(chunk, enc, done) { out += chunk; done(); } });\n  const stderr = new Writable({ write(chunk, enc, done) { err += chunk; done(); } });\n  const orchardConsole = new Console({ stdout, stderr, colorMode: false });\n  const orchardBox = { apples: 2 };\n  orchardConsole.count('crate');\n  orchardConsole.assert(orchardBox.apples === 3, 'fake shortage');\n  orchardConsole.log(orchardBox);\n  orchardBox.apples += 4;\n  orchardConsole.assert(orchardBox.apples === 6, 'fake mismatch');\n  orchardConsole.count('crate');\n  orchardConsole.log(orchardBox);\n  return out.trimEnd();\n}\nconsole.log(orchardCapture());",
      "partA": {
        "ask": "What does this print to standard output? Give the four lines; exclude the captured standard error.",
        "accepted": [
          "crate: 1\n{ apples: 2 }\ncrate: 2\n{ apples: 6 }"
        ]
      },
      "partB": {
        "ask": "What does `console.trace()` add when investigating how a function was reached?",
        "options": [
          "A table of object properties grouped by their primitive types.",
          "A duration measurement between the start and end diagnostic labels.",
          "A counter identifying how often the diagnostic label was used.",
          "A stack trace identifying the active chain of function calls."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sources-l2-s1-q04",
      "topicId": "dbg-sources",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\n// DevTools: open Sources, pause, select the top frame, then add a Watch expression.\nconst museumPauses = [\n  { calls: ['startTour', 'priceTour'], scope: { adults: 2, fee: 7, credit: 3 } },\n  { calls: ['startTour', 'priceTour', 'applyVoucher'],\n    scope: { adults: 2, fee: 7, credit: 5 } }\n];\n// Calls are oldest first; watch supports this arithmetic in the selected top scope.\n// No closures, async stacks, expression parser, or actual debugger is modeled.\nfunction museumWatch(pause) {\n  const { adults, fee, credit } = pause.scope;\n  return [...pause.calls].reverse().join(' > ') + ' | due=' + (adults * fee - credit);\n}\nconsole.log(museumPauses.map(museumWatch).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give both pause summaries in order.",
        "accepted": [
          "priceTour > startTour | due=11\napplyVoucher > priceTour > startTour | due=9"
        ]
      },
      "partB": {
        "ask": "In the Sources panel, what is a logpoint useful for during an investigation?",
        "options": [
          "It changes a local variable when the chosen expression becomes true.",
          "It selects a caller frame when execution reaches the marked statement.",
          "It saves a heap snapshot when execution leaves the selected function.",
          "It prints a diagnostic message while execution continues past the line."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-network-l2-s1-q05",
      "topicId": "dbg-network",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\n// DevTools: open Network, reload, inspect Status and request headers; export HAR.\nconst harborHar = { log: { entries: [\n  { request: { url: 'https://harbor.test/api/boats', headers: [] }, response: { status: 200 } },\n  { request: { url: 'https://harbor.test/api/tides', headers: [{ name: 'authorization', value: 'Bearer FAKE_HARBOR' }] }, response: { status: 401 } },\n  { request: { url: 'https://harbor.test/logo.svg', headers: [] }, response: { status: 304 } },\n  { request: { url: 'https://harbor.test/api/berths', headers: [] }, response: { status: 503 } },\n  { request: { url: 'https://harbor.test/api/prices', headers: [] }, response: { status: 204 } }\n] } };\n// Supports HTTP 200-599 and /api/ paths; header presence, not token validity.\nfunction harborAudit(har) {\n  const groups = [0, 0, 0, 0], missing = [];\n  for (const e of har.log.entries) {\n    groups[Math.floor(e.response.status / 100) - 2]++;\n    const p = new URL(e.request.url).pathname;\n    if (p.startsWith('/api/') && !e.request.headers.some(h =>\n      h.name.toLowerCase() === 'authorization')) missing.push(p);\n  }\n  return [groups.map((n, i) => (i + 2) + 'xx=' + n).join(' '), missing.join(',')];\n}\nconsole.log(harborAudit(harborHar).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the status summary and the comma-separated missing-header paths on separate lines.",
        "accepted": [
          "2xx=2 3xx=1 4xx=1 5xx=1\n/api/boats,/api/berths,/api/prices"
        ]
      },
      "partB": {
        "ask": "What does the waiting or TTFB phase in a Network timing view measure?",
        "options": [
          "The interval spent downloading the complete response body after headers.",
          "The interval spent resolving the remote server hostname before connecting.",
          "The interval spent parsing the response body into document nodes.",
          "The interval spent waiting for the first byte of the response."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-elements-l2-s1-q06",
      "topicId": "dbg-elements",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\n// DevTools: inspect Styles/Computed, then compare positioned siblings in Elements.\nconst theaterRules = [\n  { value: 'red', important: 0, specificity: [1, 0, 0] },\n  { value: 'blue', important: 1, specificity: [0, 1, 0] },\n  { value: 'green', important: 1, specificity: [0, 1, 0] },\n  { value: 'purple', important: 0, specificity: [2, 0, 0] }\n];\nconst theaterLayers = [{ name: 'curtain', z: 4 }, { name: 'caption', z: 4 }];\n// Matching unlayered author color declarations, no scope/animation/inheritance.\n// Overlapping positioned siblings share a parent context; array order is DOM order.\nfunction theaterWinner(rules, layers) {\n  const sorted = rules.map((r, order) => ({ ...r, order })).sort((a, b) => {\n    if (a.important !== b.important) return a.important - b.important;\n    for (let i = 0; i < 3; i++) {\n      if (a.specificity[i] !== b.specificity[i]) return a.specificity[i] - b.specificity[i];\n    }\n    return a.order - b.order;\n  });\n  const top = layers.map((e, order) => ({ ...e, order }))\n    .sort((a, b) => a.z - b.z || a.order - b.order).at(-1);\n  return 'color=' + sorted.at(-1).value + '\\ntop=' + top.name;\n}\nconsole.log(theaterWinner(theaterRules, theaterLayers));",
      "partA": {
        "ask": "What does this print? Give the computed color and the top element on separate lines.",
        "accepted": [
          "color=green\ntop=caption"
        ]
      },
      "partB": {
        "ask": "What does the element box-model diagram in DevTools help you inspect?",
        "options": [
          "The visual easing curve applied to the selected element during animation.",
          "The inherited font fallback chain used to draw the selected element text.",
          "The content, padding, border, and margin regions around the selected element.",
          "The event propagation route followed when the selected element receives user input."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `theaterWinner` resolves the color and the stacking order within its stated limits.",
        "keyPoints": [
          "The important declarations outrank the normal declarations in `theaterRules`.",
          "Equal specificity is resolved by source order, selecting `green`.",
          "The elements in `theaterLayers` share a parent stacking context and equal numeric `z` values.",
          "Later DOM order places `caption` on top."
        ],
        "modelAnswer": "The important declarations take precedence over the normal declarations in `theaterRules`. The important declarations have equal specificity, so the later one supplies `green`. The two positioned siblings in `theaterLayers` have the same `z` value. Their DOM order breaks the tie, putting `caption` on top."
      }
    },
    {
      "id": "dbg-react-l2-s1-q07",
      "topicId": "dbg-react",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst nurseryCount = 4;\nconst nurseryRows = [{ id: 'fern', state: 'wet' }, { id: 'palm', state: 'dry' },\n  { id: 'moss', state: 'cool' }];\n// One event's update queue; same-type sibling rows under one parent, no effects.\nfunction nurseryApply(base, queue) {\n  return queue.reduce((n, update) => typeof update === 'function' ? update(n) : update, base);\n}\n// Reuses state by a sibling's key after deleting the first same-type row.\nfunction nurseryKeep(useId) {\n  const previous = new Map(nurseryRows.map((r, i) => [useId ? r.id : i, r.state]));\n  return nurseryRows.slice(1).map((r, i) =>\n    r.id + ':' + previous.get(useId ? r.id : i)).join(',');\n}\nconsole.log(nurseryApply(nurseryCount, Array(3).fill(nurseryCount + 1)));\nconsole.log(nurseryApply(nurseryCount, Array.from({ length: 3 }, () => n => n + 1)));\nconsole.log('index=' + nurseryKeep(false));\nconsole.log('id=' + nurseryKeep(true));",
      "partA": {
        "ask": "What does this React simulation print? Give the four lines in order.",
        "accepted": [
          "5\n7\nindex=palm:wet,moss:dry\nid=palm:dry,moss:cool"
        ]
      },
      "partB": {
        "ask": "What information does the React DevTools Profiler help a developer examine?",
        "options": [
          "Which components committed updates and how much rendering work they took.",
          "Which HTTP responses were cached and how long their downloads took.",
          "Which CSS declarations matched and how their specificity was compared.",
          "Which database indexes were selected and how many records were scanned."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-query-devtools-l2-s1-q08",
      "topicId": "dbg-query-devtools",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst cinemaNow = 120, cinemaStaleTime = 40;\nconst cinemaEntries = [{ name: 'matinee', updated: 100 }, { name: 'evening', updated: 60 }];\n// Enabled TanStack Query v5 queries, default refetchOnMount, finite staleTime.\n// Mutation examples have an active observer; output is after awaited invalidation.\nfunction cinemaMount(entry) {\n  return entry.name + ':refetch=' + (cinemaNow - entry.updated >= cinemaStaleTime);\n}\nfunction cinemaMutation(invalidate) {\n  let cache = ['comedy'];\n  const server = [...cache, 'drama'];\n  if (invalidate) cache = [...server];\n  return cache.join(',');\n}\nconsole.log(cinemaEntries.map(cinemaMount).join('\\n'));\nconsole.log('without=' + cinemaMutation(false));\nconsole.log('with=' + cinemaMutation(true));",
      "partA": {
        "ask": "What does this print? Give both mount decisions and both post-mutation lists as four lines.",
        "accepted": [
          "matinee:refetch=false\nevening:refetch=true\nwithout=comedy\nwith=comedy,drama"
        ]
      },
      "partB": {
        "ask": "What is the main role of a TanStack Query query key?",
        "options": [
          "It specifies the HTTP authentication configuration required by the query function.",
          "It identifies cached data and includes dependencies that distinguish queries.",
          "It determines the number of retries after a remote query function rejects.",
          "It provides the display label shown beside the query loading indicator."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-node-inspector-l2-s1-q09",
      "topicId": "dbg-node-inspector",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst courierCommands = [\n  'node --inspect courier.cjs',\n  'node --inspect=0.0.0.0:9229 courier.cjs',\n  'node --inspect-brk=127.0.0.1:9231 courier.cjs'\n];\nconst courierScenario = { pauseAtStart: true, oneProcess: true };\n// Inspects these IPv4 flag forms, not arbitrary shell syntax; executes nothing.\nfunction courierPlan(commands, scenario) {\n  const risky = commands.flatMap((cmd, i) =>\n    /--inspect(?:-brk)?=0\\.0\\.0\\.0:/.test(cmd) ? [i + 1] : []);\n  const args = ['node', scenario.pauseAtStart ? '--inspect-brk' : '--inspect',\n    './node_modules/jest/bin/jest.js'];\n  if (scenario.oneProcess) args.push('--runInBand');\n  return ['risky=' + risky.join(','), args.join(' ')];\n}\nconsole.log(courierPlan(courierCommands, courierScenario).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the one-based risky-command number and the generated command as two lines. No command is executed.",
        "accepted": [
          "risky=2\nnode --inspect-brk ./node_modules/jest/bin/jest.js --runInBand"
        ]
      },
      "partB": {
        "ask": "How does attaching a debugger differ from launching through a debugger?",
        "options": [
          "Attaching resumes a saved crash dump; launching replays the captured input.",
          "Attaching rewrites the loaded modules; launching validates their static types.",
          "Attaching collects HTTP request traces; launching records database query plans.",
          "Attaching connects to an existing process; launching starts a fresh process."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-express-l2-s1-q10",
      "topicId": "dbg-express",
      "set": 1,
      "environment": "node",
      "code": "// .cjs\nconst express = require('express');\nconst request = require('supertest');\nconst floristHandlers = [\n  function bloomLog(req, res, next) {},\n  function bloomError(err, req, res, next) {},\n  function bloomDefault(err, req, res, next = () => {}) {}\n];\n// Arity test for these plain functions; actual Express 5 JSON parsing below.\n// Supertest uses an ephemeral local port; no other middleware or error dispatch.\nasync function floristInspect() {\n  const names = floristHandlers.filter(fn => fn.length === 4).map(fn => fn.name);\n  const seen = [];\n  for (const parse of [false, true]) {\n    const app = express();\n    if (parse) app.use(express.json());\n    app.post('/bouquet', (req, res) => res.json({\n      value: req.body === undefined ? 'undefined' : req.body.stems\n    }));\n    const reply = await request(app).post('/bouquet').send({ stems: 6 });\n    seen.push((parse ? 'parsed=' : 'raw=') + reply.body.value);\n  }\n  return [names.join(','), ...seen].join('\\n');\n}\nfloristInspect().then(text => console.log(text)).catch(err => {\n  console.error(err); process.exitCode = 1;\n});",
      "partA": {
        "ask": "What does this print? Give the recognized error-handler name and the two body summaries on separate lines.",
        "accepted": [
          "bloomError\nraw=undefined\nparsed=6"
        ]
      },
      "partB": {
        "ask": "In Express 5, what happens when an async route handler returns a rejected promise?",
        "options": [
          "Express converts the rejection into a successful response with an empty body.",
          "Express passes the rejection to the configured error handling middleware chain.",
          "Express repeats the request using the next matching HTTP route definition.",
          "Express keeps the rejection in the response locals for later template rendering."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-api-tools-l2-s1-q11",
      "topicId": "dbg-api-tools",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst archiveEnv = { baseUrl: 'http://api.archive.test', shelf: 'maps' };\nconst archiveTemplate = '{{baseUrl}}/v1/{{shelf}}/7';\nconst archiveJar = [\n  { name: 'pass', domain: 'archive.test', hostOnly: false, path: '/v1', secure: false },\n  { name: 'desk', domain: 'api.archive.test', hostOnly: true, path: '/v10', secure: false },\n  { name: 'local', domain: 'archive.test', hostOnly: true, path: '/', secure: false },\n  { name: 'view', domain: 'api.archive.test', hostOnly: true, path: '/', secure: false },\n  { name: 'seal', domain: 'api.archive.test', hostOnly: true, path: '/', secure: true }\n];\n// Known variables, canonical DNS domains, unexpired cookies; excludes SameSite/HttpOnly.\n// Returns eligible names in jar order, not Cookie header serialization order.\nfunction archiveRequest(template, env, jar) {\n  const url = template.replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => env[key]);\n  const u = new URL(url);\n  const names = jar.filter(c => {\n    const domain = u.hostname === c.domain ||\n      (!c.hostOnly && u.hostname.endsWith('.' + c.domain));\n    const path = u.pathname === c.path || (u.pathname.startsWith(c.path) &&\n      (c.path.endsWith('/') || u.pathname[c.path.length] === '/'));\n    return domain && path && (!c.secure || u.protocol === 'https:');\n  }).map(c => c.name);\n  return [url, names.join(',')];\n}\nconsole.log(archiveRequest(archiveTemplate, archiveEnv, archiveJar).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the expanded URL and the eligible cookie names in jar order, comma-separated, on two lines.",
        "accepted": [
          "http://api.archive.test/v1/maps/7\npass,view"
        ]
      },
      "partB": {
        "ask": "Why is setting a request timeout useful when exploring an API?",
        "options": [
          "It bounds how long the client waits before reporting a request failure.",
          "It makes the client repeat failed writes until a successful response arrives.",
          "It makes the server cache successful responses for the selected duration.",
          "It selects the interval during which a saved authentication token stays valid."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `archiveRequest` expands the request and checks `archiveJar`.",
        "keyPoints": [
          "`archiveEnv` supplies the two template substitutions.",
          "`pass` matches the parent domain and path; `view` matches its exact host and root path.",
          "`desk` fails the path check and `local` fails the host-only domain check.",
          "`seal` requires HTTPS, so it is excluded from this HTTP request."
        ],
        "modelAnswer": "`archiveRequest` replaces the template variables using `archiveEnv` and parses the resulting HTTP URL. The domain cookie `pass` matches the subdomain and the `/v1` path, while `view` matches its exact host and root path. The cookie `desk` fails because `/v10` does not match `/v1/maps/7`, and `local` is restricted to the exact parent host. The cookie `seal` requires HTTPS, so it is excluded and the remaining names are returned in jar order."
      }
    },
    {
      "id": "dbg-database-l2-s1-q12",
      "topicId": "dbg-database",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst observatoryModels = ['Planet', 'Comet', 'Galaxy'];\nconst observatoryClues = { connectedDb: 'sky_stage', expectedDb: 'sky_stage',\n  model: 'Galaxy', populatedCollection: 'galaxy', populatedCount: 12,\n  filter: {}, queriedCount: 0 };\n// Default Mongoose naming for these regular nouns; no overrides or custom pluralizer.\nfunction observatoryCollection(name) {\n  const lower = name.toLowerCase();\n  return /[^aeiou]y$/.test(lower) ? lower.slice(0, -1) + 'ies' : lower + 's';\n}\n// Fixed clues: empty filter and matching database isolate the collection mismatch.\nfunction observatoryCause(clues) {\n  if (clues.connectedDb !== clues.expectedDb) return 'database mismatch';\n  if (observatoryCollection(clues.model) !== clues.populatedCollection &&\n      clues.populatedCount > 0 && Object.keys(clues.filter).length === 0 &&\n      clues.queriedCount === 0) return 'collection mismatch';\n  return 'insufficient clues';\n}\nconsole.log(observatoryCause(observatoryClues));\nconsole.log(observatoryModels.map(observatoryCollection).join(','));",
      "partA": {
        "ask": "What does this print? Give the likely cause and the three default collection names as two lines.",
        "accepted": [
          "collection mismatch\nplanets,comets,galaxies"
        ]
      },
      "partB": {
        "ask": "What does a collection scan in a database execution plan indicate?",
        "options": [
          "The database sorts matching documents using an index before returning results.",
          "The database retrieves a matching document directly from a unique index.",
          "The database reads the collection documents to evaluate the query filter.",
          "The database combines several indexed lookups to evaluate the query filter."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-async-l2-s1-q13",
      "topicId": "dbg-async",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst studioJobs = [{ name: 'mix', steps: 4 }, { name: 'trim', steps: 2 }];\n// Fixed logical durations: independent jobs overlap fully; not measured event-loop time.\nasync function studioTask(job) {\n  for (let step = 0; step < job.steps; step++) await Promise.resolve();\n  return job.name;\n}\nasync function studioSchedule() {\n  const sequential = [];\n  for (const job of studioJobs) sequential.push(await studioTask(job));\n  const parallel = await Promise.all(studioJobs.map(studioTask));\n  return ['sequential=' + studioJobs.reduce((n, j) => n + j.steps, 0) +\n    ':' + sequential.join(','),\n    'parallel=' + Math.max(...studioJobs.map(j => j.steps)) + ':' + parallel.join(',')];\n}\n// Default Node rejection mode with a listener; finish before creating the rejection.\nconsole.log((await studioSchedule()).join('\\n'));\nprocess.once('unhandledRejection', reason => console.log('reason=' + reason.message));\nPromise.reject(new Error('FAKE_STUDIO_OFFLINE'));",
      "partA": {
        "ask": "What does this print under plain Node defaults? Give the three lines. The step totals are logical schedule lengths, not elapsed measurements.",
        "accepted": [
          "sequential=6:mix,trim\nparallel=4:mix,trim\nreason=FAKE_STUDIO_OFFLINE"
        ]
      },
      "partB": {
        "ask": "What does `Promise.allSettled()` provide for a group of independent operations?",
        "options": [
          "A list of fulfillment values with rejected operations omitted from the list.",
          "A single outcome selected from the operation that finishes before the rest.",
          "A sequence of callbacks that starts the next operation after its predecessor.",
          "A list of outcomes describing fulfillment or rejection after the group settles."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sourcemaps-l2-s1-q14",
      "topicId": "dbg-sourcemaps",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\n// DevTools: enable JavaScript source maps, open Sources, inspect an original frame.\nconst vineyardStack = 'at bottle (wine.min.js:1:80)';\nconst vineyardMap = { '1:80': { file: 'src/bottling.js', line: 23 } };\nconst vineyardBuilds = [true, false, 'hidden'];\n// Exact one-based fixture lookup, not VLQ decoding. Vite separate-map settings.\n// Dist is public, generated maps contain sourcesContent, no manual map loading.\nfunction vineyardOriginal(stack, map) {\n  const match = stack.match(/:(\\d+):(\\d+)\\)/);\n  const source = map[match[1] + ':' + match[2]];\n  return source.file + ':' + source.line;\n}\nfunction vineyardVisibility(setting) {\n  const emitted = setting !== false;\n  const discovered = setting === true;\n  return String(setting) + ':auto=' + discovered + ' public=' + emitted;\n}\nconsole.log(vineyardOriginal(vineyardStack, vineyardMap));\nconsole.log(vineyardBuilds.map(vineyardVisibility).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the mapped frame and three build summaries. Here `auto` means automatic DevTools discovery; `public` means original source is retrievable through a deployed map.",
        "accepted": [
          "src/bottling.js:23\ntrue:auto=true public=true\nfalse:auto=false public=false\nhidden:auto=false public=true"
        ]
      },
      "partB": {
        "ask": "What is the purpose of the optional source content stored inside a source map?",
        "options": [
          "It supplies original file text without requiring a separate source-file download.",
          "It supplies the runtime values of local variables at the current mapped breakpoint.",
          "It supplies the compiled instructions used by the JavaScript execution engine.",
          "It supplies the deployment credentials required to retrieve private build files."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-logs-l2-s1-q15",
      "topicId": "dbg-logs",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst parcelLines = [\n  '{\"requestId\":\"p7\",\"step\":\"receive\",\"level\":\"info\"}',\n  '{\"requestId\":\"p8\",\"step\":\"receive\",\"level\":\"info\"}',\n  '{\"requestId\":\"p7\",\"step\":\"reserve\",\"level\":\"info\"}',\n  '{\"requestId\":\"p8\",\"step\":\"charge\",\"level\":\"error\"}',\n  '{\"requestId\":\"p7\",\"step\":\"dispatch\",\"level\":\"error\"}'\n];\n// Valid JSON objects with fixed fields; first error for the requested ID, no retries.\nfunction parcelTrace(lines, requestId) {\n  const failed = lines.map(line => JSON.parse(line))\n    .find(row => row.requestId === requestId && row.level === 'error');\n  const encoded = JSON.stringify({ requestId, failedStep: failed.step });\n  const decoded = JSON.parse(encoded);\n  return [encoded, decoded.requestId + ':' + decoded.failedStep];\n}\nconsole.log(parcelTrace(parcelLines, 'p7').join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the structured JSON line and its parsed summary on separate lines.",
        "accepted": [
          "{\"requestId\":\"p7\",\"failedStep\":\"dispatch\"}\np7:dispatch"
        ]
      },
      "partB": {
        "ask": "What is a useful purpose of log redaction in a production application?",
        "options": [
          "It merges entries from parallel requests into one global sequence of steps.",
          "It removes sensitive field values before log records reach storage systems.",
          "It converts error entries into warnings before a monitoring alert is evaluated.",
          "It changes event timestamps to match the timezone of the current viewer."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-cors-auth-l2-s1-q16",
      "topicId": "dbg-cors-auth",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nimport { Buffer } from 'node:buffer';\nconst clinicRequest = { origin: 'https://portal.clinic.test', method: 'PUT',\n  headers: ['authorization'], credentials: true };\nconst clinicReply = { status: 204, origin: '*', credentials: true,\n  methods: ['GET', 'PUT'], headers: ['authorization'] };\nconst clinicJwt = 'eyJhbGciOiJIUzI1NiJ9.' +\n  Buffer.from(JSON.stringify({ sub: 'FAKE_CLINIC_USER', exp: 500 })).toString('base64url') +\n  '.FAKE_SIGNATURE';\n// Cross-origin fixture: GET/HEAD without author headers or PUT with Authorization.\n// Exact allowlists, no preflight cache/redirects; decode claims, do not verify JWTs.\nfunction clinicCheck(req, reply, jwt, now) {\n  const preflight = !['GET', 'HEAD'].includes(req.method) || req.headers.length > 0;\n  const originOk = reply.origin === req.origin || (reply.origin === '*' && !req.credentials);\n  const allowed = reply.status >= 200 && reply.status < 300 && originOk &&\n    (!req.credentials || reply.credentials) && reply.methods.includes(req.method) &&\n    req.headers.every(h => reply.headers.includes(h));\n  const payload = JSON.parse(Buffer.from(jwt.split('.')[1], 'base64url').toString('utf8'));\n  return ['preflight=' + preflight + ' allowed=' + allowed,\n    payload.sub + ' expired=' + (now >= payload.exp)];\n}\nconsole.log(clinicCheck(clinicRequest, clinicReply, clinicJwt, 500).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the preflight decision and decoded token summary on two lines. Use the fixed time in the call, in seconds.",
        "accepted": [
          "preflight=true allowed=false\nFAKE_CLINIC_USER expired=true"
        ]
      },
      "partB": {
        "ask": "Why is decoding a JWT payload insufficient to establish that its claims are trustworthy?",
        "options": [
          "Decoding reads the payload but does not validate the server response content type.",
          "Decoding reads the payload but does not select the browser cookie storage path.",
          "Decoding reads the payload but does not verify its cryptographic signature.",
          "Decoding reads the payload but does not configure the HTTP connection timeout."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `clinicCheck` reaches the CORS and expiration decisions. Include the limits of decoding `clinicJwt`.",
        "keyPoints": [
          "The cross-origin `PUT` and `authorization` header require preflight.",
          "The wildcard origin is incompatible with `credentials: true` despite the matching method and header.",
          "`clinicJwt` contains a base64url-encoded payload with `exp: 500`.",
          "The fixed time equals `exp`, so it is expired; decoding does not verify a signature."
        ],
        "modelAnswer": "The cross-origin `PUT` with the `authorization` header requires a preflight. Although the reply allows that method and header, its wildcard origin cannot authorize this credentialed request. The helper decodes the payload of `clinicJwt` and compares its expiration with the fixed time. Equality with `exp` means expired, and decoding the fake token does not establish signature validity."
      }
    },
    {
      "id": "dbg-env-l2-s1-q17",
      "topicId": "dbg-env",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst laundryEnv = { SOAP: '', LOAD: '0', MODE: 'false' };\nconst laundryText = 'SOAP=\\r\\nLOAD=0\\nMODE=false\\r\\n';\n// Application policy: missing means undefined or empty, not string '0' or 'false'.\n// Count split entries, including the final empty entry; no dotenv parsing.\nfunction laundryInspect(env, text) {\n  const keys = ['SOAP', 'LOAD', 'MODE', 'TOKEN'];\n  const missing = keys.filter(key => env[key] === undefined || env[key] === '');\n  const naive = text.split('\\n');\n  const clean = text.split(/\\r?\\n/);\n  const stray = lines => lines.reduce((n, line) => n + (line.match(/\\r/g) ?? []).length, 0);\n  return ['missing=' + missing.join(','),\n    'naive=' + naive.length + ':' + stray(naive),\n    'clean=' + clean.length + ':' + stray(clean)];\n}\nconsole.log(laundryInspect(laundryEnv, laundryText).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give three lines. The last two lines use entry-count:stray-carriage-return-count and include the final empty entry.",
        "accepted": [
          "missing=SOAP,TOKEN\nnaive=4:2\nclean=4:0"
        ]
      },
      "partB": {
        "ask": "How does Node represent a value such as `false` read from an environment variable?",
        "options": [
          "As a boolean value that can be passed directly to a feature toggle.",
          "As a string value that needs conversion for the application's intended meaning.",
          "As a null value that indicates the variable was deliberately disabled.",
          "As a numeric value that can be compared directly with a status code."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-tests-l2-s1-q18",
      "topicId": "dbg-tests",
      "set": 1,
      "environment": "node",
      "code": "// .mjs\nimport console from 'node:console';\nconst aquariumScenario = { file: 'aquarium.test.cjs', fullName: 'reef saves coral', single: true };\nconst aquariumSources = [\n  ['opening', 'expect(Date.now()).toBe(2000)'],\n  ['lottery', 'expect(Math.random()).toBeGreaterThan(0.4)'],\n  ['feed', 'await fetch(\"https://feed.aquarium.test/status\")'],\n  ['alarm', 'setTimeout(checkTank, 20)']\n];\n// Fixed literal full test name with spaces, no regex/shell metacharacters; not executed.\nfunction aquariumCommand(scenario) {\n  const args = ['node', './node_modules/jest/bin/jest.js', '--runTestsByPath', scenario.file];\n  args.push('--testNamePattern=\"^' + scenario.fullName + '$\"');\n  if (scenario.single) args.push('--runInBand');\n  return args.join(' ');\n}\n// Classifies these single-dependency source strings; no JavaScript parsing or requests.\nfunction aquariumRisk(source) {\n  if (source.includes('Date.now')) return 'time';\n  if (source.includes('Math.random')) return 'random';\n  if (source.includes('fetch(')) return 'network';\n  if (source.includes('setTimeout')) return 'timer';\n  return 'unclassified';\n}\nconsole.log(aquariumCommand(aquariumScenario));\nconsole.log(aquariumSources.map(([name, source]) => name + ':' + aquariumRisk(source)).join(','));",
      "partA": {
        "ask": "What does this print? Give the generated command and the comma-separated risk classifications on two lines. The command and source strings are not executed.",
        "accepted": [
          "node ./node_modules/jest/bin/jest.js --runTestsByPath aquarium.test.cjs --testNamePattern=\"^reef saves coral$\" --runInBand\nopening:time,lottery:random,feed:network,alarm:timer"
        ]
      },
      "partB": {
        "ask": "What does restoring a spy after a test help prevent?",
        "options": [
          "The replacement behavior leaking into tests that expect the original function.",
          "The test runner recording assertion failures when the tested code rejects.",
          "The module loader resolving relative imports from the current test file.",
          "The coverage report listing branches that were not exercised by the test."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-method-l2-s2-q01",
      "topicId": "dbg-method",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst bakeryExpected = ['mix:ok', 'bake:180', 'pack:6'];\nconst bakeryActual = ['mix:ok', 'bake:160', 'pack:5'];\nconst bakeryNotes = [\n  { reproduced: false, refuted: false, fixed: false },\n  { reproduced: true, refuted: true, fixed: false },\n  { reproduced: true, refuted: false, fixed: true },\n  { reproduced: true, refuted: false, fixed: false }\n];\n// Exact line comparison and this debugging workflow; no root-cause inference.\nfunction bakeryReview(want, got, notes) {\n  let first = -1;\n  for (let i = 0; i < Math.max(want.length, got.length); i++) {\n    if (want[i] !== got[i]) { first = i; break; }\n  }\n  const steps = notes.map(n => !n.reproduced ? 'reproduce' :\n    n.fixed ? 'regression-test' : n.refuted ? 'new-hypothesis' : 'test-hypothesis');\n  return [first < 0 ? 'match' : 'line=' + (first + 1), steps.join(',')];\n}\nconsole.log(bakeryReview(bakeryExpected, bakeryActual, bakeryNotes).join('\\n'));",
      "partA": {
        "ask": "What does the bakery review print? Give the two output lines exactly.",
        "accepted": [
          "line=2\nreproduce,new-hypothesis,regression-test,test-hypothesis"
        ]
      },
      "partB": {
        "ask": "What makes a bug report useful to another developer?",
        "options": [
          "It ranks suspected application modules by their source file size.",
          "It replaces concrete reproduction steps with a proposed code patch.",
          "It records given inputs, observed behavior, and expected program results.",
          "It treats a successful request retry as evidence of correction."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `bakeryReview` chooses its line number and next actions.",
        "keyPoints": [
          "The first mismatch has zero-based index 1, printed as line 2.",
          "A missing reproduction needs reproduction steps.",
          "A refuted hypothesis needs replacement; a fix needs a regression test.",
          "A reproduced bug without a fix or refutation needs a hypothesis test."
        ],
        "modelAnswer": "`bakeryReview` compares the lines in order and stops at the first mismatch. Index 1 becomes printed line number 2. It chooses reproduction for the first note and a new hypothesis for the second. The third note needs a regression test, while the fourth needs a hypothesis test."
      }
    },
    {
      "id": "dbg-errors-l2-s2-q02",
      "topicId": "dbg-errors",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst ticketStack = [\n  'TypeError: seat is not a function',\n  '    at reserve (/ticket/node_modules/vendor/seat.js:8:2)',\n  '    at sell (/ticket/src/desk.js:14:3)',\n  '    at dispatch (/ticket/node_modules/router/main.js:9:1)',\n  '    at run (/ticket/src/start.js:6:2)',\n  '    at processTicksAndRejections (node:internal/process/task_queues:105:5)'\n].join('\\n');\nconst ticketMessages = ['ENOENT', 'ReferenceError', 'TypeError'];\n// Fixed POSIX project paths and error categories; not a general stack parser.\nfunction ticketDiagnose(stack, messages) {\n  const frames = stack.split('\\n').filter(s => s.trim().startsWith('at '));\n  const deps = frames.filter(s => s.includes('/node_modules/')).length;\n  const own = frames.filter(s => s.includes('/ticket/src/')).length;\n  const causes = { ENOENT: 'missing-path', ReferenceError: 'unbound-name', TypeError: 'wrong-value-type' };\n  return [deps + ':' + own, messages.map(m => causes[m]).join(',')];\n}\nconsole.log(ticketDiagnose(ticketStack, ticketMessages).join('\\n'));",
      "partA": {
        "ask": "What does `ticketDiagnose` print? Give both lines, preserving the colon and commas.",
        "accepted": [
          "2:2\nmissing-path,unbound-name,wrong-value-type"
        ]
      },
      "partB": {
        "ask": "What is the purpose of an error cause chain?",
        "options": [
          "It preserves an underlying error when adding useful diagnostic context.",
          "It sorts recorded stack frames by their measured execution duration.",
          "It changes a thrown application error into a successful result.",
          "It records the complete source text of imported application dependencies."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-console-l2-s2-q03",
      "topicId": "dbg-console",
      "set": 2,
      "environment": "node",
      "code": "import { Console } from 'node:console';\nimport { Writable } from 'node:stream';\nconst floristChunks = [];\nconst floristOutput = new Writable({ write(chunk, encoding, done) {\n  floristChunks.push(chunk.toString()); done();\n} });\nconst floristConsole = new Console({ stdout: floristOutput, colorMode: false });\nconst floristStock = { roses: 4 };\nconst floristTree = { shop: { shelf: { count: 7 } } };\n// Real Node formatting captured synchronously; no browser live object views.\nfunction floristInspect() {\n  floristConsole.log(floristStock);\n  floristStock.roses = 9;\n  floristConsole.log(floristStock);\n  floristConsole.dir(floristTree, { depth: 0 });\n  floristConsole.log(floristTree);\n  return floristChunks.join('').trimEnd();\n}\nconsole.log(floristInspect());",
      "partA": {
        "ask": "What does `floristInspect` print through the final `console.log`? Give the four lines, including object punctuation.",
        "accepted": [
          "{ roses: 4 }\n{ roses: 9 }\n{ shop: [Object] }\n{ shop: { shelf: { count: 7 } } }"
        ]
      },
      "partB": {
        "ask": "How should production logs handle sensitive customer information?",
        "options": [
          "Record raw customer credentials alongside carefully selected request metadata fields.",
          "Attach complete customer records to routine application success log messages.",
          "Copy incoming access tokens into diagnostic request correlation identifier fields.",
          "Redact sensitive customer fields before writing structured diagnostic log events."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sources-l2-s2-q04",
      "topicId": "dbg-sources",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst museumPauses = [{ sold: 3, limit: 5 }, { sold: 5, limit: 5 }];\nconst museumWatch = [s => s.sold < s.limit, s => s.limit - s.sold];\nconst museumProgram = [\n  { line: 10, text: 'const total = price();', calls: 'price' },\n  { line: 11, text: 'display(total);' },\n  { line: 20, text: 'return base + fee;', inside: 'price' }\n];\n// Pure watches; paused in price, with one call per statement and no exceptions.\nfunction museumTrace(pauses, program) {\n  const values = pauses.map(s => museumWatch.map(w => w(s)).join(':'));\n  const caller = program.findIndex(row => row.calls === 'price');\n  return [...values, 'next=' + program[caller + 1].line];\n}\nconsole.log(museumTrace(museumPauses, museumProgram).join('\\n'));",
      "partA": {
        "ask": "In DevTools, pause inside `price`, add the two watch expressions represented by `museumWatch`, then use Step out. What does this fixed snapshot simulation print? Give all three lines.",
        "accepted": [
          "true:2\nfalse:0\nnext=11"
        ]
      },
      "partB": {
        "ask": "What does a conditional breakpoint provide while debugging?",
        "options": [
          "It records diagnostic messages while continuing the live program execution.",
          "It pauses program execution when its configured condition evaluates true.",
          "It rewrites a local variable before the current function returns.",
          "It selects a particular stack frame using its recorded filename."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-network-l2-s2-q05",
      "topicId": "dbg-network",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst cinemaHar = { log: { entries: [\n  { path: '/api/shows', type: 'fetch', headers: [{ name: 'authorization', value: 'Bearer FAKE' }], bytes: 120 },\n  { path: '/api/seats', type: 'fetch', headers: [], bytes: 80 },\n  { path: '/poster.png', type: 'image', headers: [], bytes: 900 },\n  { path: '/api/prices', type: 'fetch', headers: [{ name: 'Accept', value: 'application/json' }], bytes: 60 }\n] } };\n// HAR-like normalized transfer bytes and HTTP header names; no network calls.\nfunction cinemaAudit(har) {\n  const entries = har.log.entries;\n  const missing = entries.filter(r => r.path.startsWith('/api/') &&\n    !r.headers.some(h => h.name.toLowerCase() === 'authorization'));\n  const bytes = entries.filter(r => r.type === 'fetch').reduce((sum, r) => sum + r.bytes, 0);\n  return [missing.map(r => r.path).join(','), 'fetch=' + bytes];\n}\nconsole.log(cinemaAudit(cinemaHar).join('\\n'));",
      "partA": {
        "ask": "In Network, filter API requests, inspect Request Headers, then compare transferred sizes for fetch requests. What does `cinemaAudit` print for the fixed export? Give both lines.",
        "accepted": [
          "/api/seats,/api/prices\nfetch=260"
        ]
      },
      "partB": {
        "ask": "What does the Initiator information in Network help identify?",
        "options": [
          "The server thread that is responsible for compressing the response.",
          "The cookie policy that is responsible for selecting the domain.",
          "The response field that is responsible for choosing the status.",
          "The script or document that is responsible for starting the request."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-elements-l2-s2-q06",
      "topicId": "dbg-elements",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst galleryLayers = [\n  { name: 'caption', z: 4, dom: 1 },\n  { name: 'badge', z: 4, dom: 2 }\n];\nconst galleryParent = { width: 280, padding: 18, border: 2 };\n// Overlapping positioned siblings in one stacking context; symmetric border-box.\n// No transforms, nested contexts, margins, scrollbars, or child padding/borders.\nfunction galleryLayout(layers, parent) {\n  const top = [...layers].sort((a, b) => a.z - b.z || a.dom - b.dom).at(-1);\n  const childWidth = parent.width - 2 * parent.padding - 2 * parent.border;\n  return [top.name, 'child=' + childWidth];\n}\nconsole.log(galleryLayout(galleryLayers, galleryParent).join('\\n'));",
      "partA": {
        "ask": "In Elements, inspect the positioned siblings and the parent box model. What does `galleryLayout` print for a child filling the content box? Give both lines.",
        "accepted": [
          "badge\nchild=240"
        ]
      },
      "partB": {
        "ask": "What does a crossed-out declaration in the Styles pane usually indicate?",
        "options": [
          "Another applicable declaration wins the cascade for this CSS property.",
          "The currently selected element has been removed from its document.",
          "The browser has converted this CSS declaration into a margin.",
          "The selected stylesheet has finished downloading from its remote server."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `galleryLayout` determines the top element and available child width.",
        "keyPoints": [
          "The siblings have equal `z` values.",
          "The larger `dom` value places `badge` later.",
          "The parent width includes padding and borders.",
          "Subtract 36 pixels of padding and 4 pixels of border."
        ],
        "modelAnswer": "`galleryLayout` first compares the siblings by their `z` values. The tie is resolved by `dom`, so `badge` paints on top. The parent uses a border box, so its width includes padding and borders. Subtracting 36 and 4 from 280 leaves 240 pixels for the child."
      }
    },
    {
      "id": "dbg-application-l2-s2-q07",
      "topicId": "dbg-application",
      "set": 2,
      "environment": "node",
      "code": "import { URL } from 'node:url';\nconst orchardJar = [\n  { name: 'basket', domain: 'orchard.test', hostOnly: false, path: '/shop', secure: true },\n  { name: 'draft', domain: 'shop.orchard.test', hostOnly: true, path: '/shopping', secure: false },\n  { name: 'local', domain: 'orchard.test', hostOnly: true, path: '/', secure: false }\n];\nconst orchardWorker = { controlled: true, fromServiceWorker: true, cachedBuild: 'v2', deployedBuild: 'v3' };\n// Unexpired same-site cookies; no partitioning. Worker evidence, not proof of cause.\nfunction orchardInspect(address, jar, worker) {\n  const u = new URL(address);\n  const sent = jar.filter(c => {\n    const domain = u.hostname === c.domain || (!c.hostOnly && u.hostname.endsWith('.' + c.domain));\n    const p = u.pathname;\n    const match = p === c.path || (p.startsWith(c.path) && (c.path.endsWith('/') || p[c.path.length] === '/'));\n    return domain && match && (!c.secure || u.protocol === 'https:');\n  });\n  const stale = worker.controlled && worker.fromServiceWorker && worker.cachedBuild !== worker.deployedBuild;\n  return [sent.map(c => c.name).join(','), 'worker-suspect=' + stale];\n}\nconsole.log(orchardInspect('https://shop.orchard.test/shop/cart', orchardJar, orchardWorker).join('\\n'));",
      "partA": {
        "ask": "In Application, inspect cookie scope and the service worker; in Network, check whether the script came from the worker. What does `orchardInspect` print? Give both lines.",
        "accepted": [
          "basket\nworker-suspect=true"
        ]
      },
      "partB": {
        "ask": "What is a useful distinction between local storage and session storage?",
        "options": [
          "Local storage is indexed by path; session storage by hostname.",
          "Local storage survives tab closure; session storage remains tab scoped.",
          "Local storage saves objects directly; session storage saves string values.",
          "Local storage travels in requests; session storage stays in memory."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-react-l2-s2-q08",
      "topicId": "dbg-react",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst libraryRows = [{ id: 'novel', state: 'N' }, { id: 'atlas', state: 'A' }, { id: 'poem', state: 'P' }];\nconst libraryRemaining = libraryRows.slice(1);\nconst librarySymptoms = ['effect repeats after its own state update', 'handler reads an old captured value'];\n// Same component type and parent; state reused by key, no effects or rendering.\nfunction libraryReuse(mode) {\n  const old = new Map(libraryRows.map((row, i) => [mode === 'id' ? row.id : i, row.state]));\n  return libraryRemaining.map((row, i) => row.id + ':' + old.get(mode === 'id' ? row.id : i)).join(',');\n}\n// Likely causes for the two stated symptoms, not a general React diagnosis.\nfunction libraryCauses(symptoms) {\n  const table = { 'effect repeats after its own state update': 'effect-loop', 'handler reads an old captured value': 'stale-closure' };\n  return symptoms.map(s => table[s]).join(',');\n}\nconsole.log(libraryReuse('index'));\nconsole.log(libraryReuse('id'));\nconsole.log(libraryCauses(librarySymptoms));",
      "partA": {
        "ask": "What does the library state simulation print after removing the first row? Give all three lines.",
        "accepted": [
          "atlas:N,poem:A\natlas:A,poem:P\neffect-loop,stale-closure"
        ]
      },
      "partB": {
        "ask": "What does React Strict Mode do during development?",
        "options": [
          "It batches unrelated outgoing requests into one browser network transaction.",
          "It persists component state across multiple separate browser tab sessions.",
          "It repeats selected work to expose impurities and missing cleanup.",
          "It assigns stable business identifiers to currently rendered list items."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-node-inspector-l2-s2-q09",
      "topicId": "dbg-node-inspector",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst courierLaunch = { cwd: '/courier/tests', env: { MODE: 'test' }, skipFiles: ['<node_internals>/**'] };\nconst courierNeeds = ['working folder', 'environment', 'skipped files'];\n// Builds command text without launching an inspector; known Jest CLI and VS Code fields.\nfunction courierPlan(config, needs) {\n  const flags = { pause: '--inspect-brk', serial: '--runInBand' };\n  const fields = { 'working folder': 'cwd', environment: 'env', 'skipped files': 'skipFiles' };\n  const command = ['node', flags.pause, './node_modules/jest/bin/jest.js', flags.serial].join(' ');\n  const picked = needs.map(n => fields[n] + '=' + JSON.stringify(config[fields[n]]));\n  return [command, ...picked];\n}\nconsole.log(courierPlan(courierLaunch, courierNeeds).join('\\n'));",
      "partA": {
        "ask": "What does `courierPlan` print? Give the command and three configuration lines exactly; no command is executed.",
        "accepted": [
          "node --inspect-brk ./node_modules/jest/bin/jest.js --runInBand\ncwd=\"/courier/tests\"\nenv={\"MODE\":\"test\"}\nskipFiles=[\"<node_internals>/**\"]"
        ]
      },
      "partB": {
        "ask": "What distinguishes attaching a debugger from launching through one?",
        "options": [
          "Attaching connects to an existing process; launching starts another process.",
          "Attaching recompiles the application code; launching reads the generated code.",
          "Attaching replaces the current event loop; launching observes that loop.",
          "Attaching stores original source maps; launching retrieves source map names."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-express-l2-s2-q10",
      "topicId": "dbg-express",
      "set": 2,
      "environment": "node",
      "code": "const express = require('express');\nconst supertest = require('supertest');\n// Real Express 5 routes; JSON input, local ephemeral Supertest listeners only.\nasync function dinerProbe(parsed) {\n  const dinerApp = express();\n  if (parsed) dinerApp.use(express.json());\n  dinerApp.post('/order', (req, res) => res.json({ seen: req.body === undefined ? 'missing' : req.body.dish }));\n  dinerApp.get('/sync', (req, res) => { throw new Error('oven'); });\n  dinerApp.get('/async', async (req, res) => { await Promise.resolve(); throw new Error('freezer'); });\n  dinerApp.use((err, req, res, next) => res.status(503).json({ problem: err.message }));\n  const body = await supertest(dinerApp).post('/order').send({ dish: 'soup' });\n  const sync = await supertest(dinerApp).get('/sync');\n  const asyncResult = await supertest(dinerApp).get('/async');\n  return [body.body.seen, sync.status + ':' + sync.body.problem, asyncResult.status + ':' + asyncResult.body.problem].join(',');\n}\n(async () => {\n  console.log(await dinerProbe(false));\n  console.log(await dinerProbe(true));\n})().catch(err => { console.error(err); process.exitCode = 1; });",
      "partA": {
        "ask": "What does the Express 5 diner probe print? Give the two lines in call order.",
        "accepted": [
          "missing,503:oven,503:freezer\nsoup,503:oven,503:freezer"
        ]
      },
      "partB": {
        "ask": "What does `res.headersSent` help an error handler decide?",
        "options": [
          "Whether incoming request headers contain a supported body content type.",
          "Whether the incoming request body has finished its JSON parsing.",
          "Whether the current route was selected using its declared method.",
          "Whether response headers have already been sent to the requesting client."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-api-tools-l2-s2-q11",
      "topicId": "dbg-api-tools",
      "set": 2,
      "environment": "node",
      "code": "import { URL } from 'node:url';\nconst harborCookies = [\n  { name: 'dock', domain: 'harbor.test', hostOnly: false, path: '/api', secure: false },\n  { name: 'vault', domain: 'api.harbor.test', hostOnly: true, path: '/api', secure: true },\n  { name: 'chart', domain: 'harbor.test', hostOnly: false, path: '/apix', secure: false }\n];\nconst harborRaw = 'HTTP/1.1 401 Unauthorized\\r\\nSet-Cookie: quay=FAKE; Path=/\\r\\nset-cookie: buoy=FAKE; Secure\\r\\nContent-Length: 0\\r\\n\\r\\n';\n// Same-site unexpired jar; domain/path/Secure only. One simple HTTP/1.1 header block.\nfunction harborExchange(address, jar, raw) {\n  const u = new URL(address);\n  const sent = jar.filter(c => {\n    const d = u.hostname === c.domain || (!c.hostOnly && u.hostname.endsWith('.' + c.domain));\n    const p = u.pathname === c.path || (u.pathname.startsWith(c.path) && (c.path.endsWith('/') || u.pathname[c.path.length] === '/'));\n    return d && p && (!c.secure || u.protocol === 'https:');\n  });\n  const lines = raw.split('\\r\\n\\r\\n')[0].split('\\r\\n');\n  const status = lines[0].split(' ')[1];\n  const names = lines.slice(1).filter(s => /^set-cookie:/i.test(s)).map(s => s.slice(s.indexOf(':') + 1).trim().split('=')[0]);\n  return [sent.map(c => c.name).join(','), status + ':' + names.join(',')];\n}\nconsole.log(harborExchange('http://api.harbor.test/api/berths', harborCookies, harborRaw).join('\\n'));",
      "partA": {
        "ask": "What does `harborExchange` print for the request jar and raw response? Give both lines in their existing order.",
        "accepted": [
          "dock\n401:quay,buoy"
        ]
      },
      "partB": {
        "ask": "Why save a reproducible API request as a collection entry?",
        "options": [
          "It converts remote server responses into client side validation rules.",
          "It preserves request details for repeatable manual API endpoint checks.",
          "It proves the endpoint handles concurrent traffic under production conditions.",
          "It replaces server logs with browser generated request timing data."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `harborExchange` filters the jar and reads the response.",
        "keyPoints": [
          "The parent domain matches the request subdomain.",
          "`vault` needs HTTPS and `chart` has a different path boundary.",
          "The status line supplies 401.",
          "Case-insensitive header matching finds `quay` and `buoy`."
        ],
        "modelAnswer": "`harborExchange` checks the domain, path, and secure requirement for the request URL. The request sends `dock`, while `vault` needs HTTPS and `chart` does not match the path. It extracts 401 from the response status line. It then reads the two separate cookie headers to obtain `quay` and `buoy`."
      }
    },
    {
      "id": "dbg-database-l2-s2-q12",
      "topicId": "dbg-database",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst nurseryModels = ['Plant', 'Pot', 'Seed'];\nconst nurseryQuery = { equal: ['zone', 'active'], sort: { plantedAt: -1 } };\n// Default collection names for these regular nouns; no custom names or irregulars.\n// Equality keys retain fixture order; either equality order can serve this query.\nfunction nurseryAdvice(models, query) {\n  const collections = models.map(m => m.toLowerCase() + 's');\n  const index = [...query.equal.map(k => [k, 1]), ...Object.entries(query.sort)];\n  return [collections.join(','), index.map(([k, v]) => k + ':' + v).join(',')];\n}\nconsole.log(nurseryAdvice(nurseryModels, nurseryQuery).join('\\n'));",
      "partA": {
        "ask": "What does `nurseryAdvice` print? Give the collection names and suggested index fields on two lines.",
        "accepted": [
          "plants,pots,seeds\nzone:1,active:1,plantedAt:-1"
        ]
      },
      "partB": {
        "ask": "What does a large examined-to-returned document ratio suggest?",
        "options": [
          "The query has returned more rows than the collection contains.",
          "The query has selected an index with a unique constraint.",
          "The query may do substantial work for few useful results.",
          "The query has stored its response in the application cache."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-async-l2-s2-q13",
      "topicId": "dbg-async",
      "set": 2,
      "environment": "node",
      "code": "import { setTimeout as airportDelay } from 'node:timers';\nconst airportJobs = [{ name: 'gate', steps: 3 }, { name: 'bag', steps: 1 }];\n// Steps are an idealized scheduler budget, not measured time; tasks are independent.\nasync function airportCompare(jobs) {\n  const run = async job => { for (let i = 0; i < job.steps; i++) await Promise.resolve(); return job.name; };\n  const sequential = [];\n  for (const job of jobs) sequential.push(await run(job));\n  const parallel = await Promise.all(jobs.map(run));\n  return [jobs.reduce((n, j) => n + j.steps, 0) + ':' + sequential.join(','),\n    Math.max(...jobs.map(j => j.steps)) + ':' + parallel.join(',')];\n}\n// A timer callback cannot interrupt this synchronous loop; no elapsed-time claim.\nfunction airportBlock() {\n  let ticks = 0;\n  const handle = airportDelay(() => ticks++, 0);\n  let work = 0;\n  for (let i = 0; i < 500; i++) work += i;\n  console.log('ticks-before-end=' + ticks);\n  clearTimeout(handle);\n}\nconsole.log((await airportCompare(airportJobs)).join('\\n'));\nairportBlock();",
      "partA": {
        "ask": "What does the airport example print? The first two lines use modeled step counts, not milliseconds. Give all three lines.",
        "accepted": [
          "4:gate,bag\n3:gate,bag\nticks-before-end=0"
        ]
      },
      "partB": {
        "ask": "What happens when an input promise rejects in `Promise.all`?",
        "options": [
          "The aggregate waits for fulfilled input promises and omits rejections.",
          "The aggregate restarts pending input promises using their original order.",
          "The aggregate cancels pending input operations through their registered callbacks.",
          "The aggregate rejects without canceling the other pending input operations."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sourcemaps-l2-s2-q14",
      "topicId": "dbg-sourcemaps",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst theatreBuilds = [\n  { mode: true, publishMap: true },\n  { mode: 'hidden', publishMap: true },\n  { mode: 'hidden', publishMap: false },\n  { mode: false, publishMap: true }\n];\nconst theatreMap = { version: 3, sources: ['stage.js'], sourcesContent: ['const cue = 1;'], names: ['cue'], mappings: 'AAAA' };\n// Vite external maps with embedded source; no source header or manual map loading.\n// Original files are otherwise private; auto means automatic DevTools discovery.\nfunction theatreVisibility(builds, map) {\n  const lines = builds.map(b => {\n    const generated = b.mode !== false;\n    const exposed = generated && b.publishMap;\n    const auto = exposed && b.mode === true;\n    return String(b.mode) + ':auto=' + auto + ',public=' + exposed;\n  });\n  const sourceField = ['sources', 'sourcesContent'].find(k => map[k][0].includes('const '));\n  const nameField = ['names', 'sources'].find(k => map[k][0] === 'cue');\n  return [...lines, sourceField + ',' + nameField];\n}\nconsole.log(theatreVisibility(theatreBuilds, theatreMap).join('\\n'));",
      "partA": {
        "ask": "In DevTools, enable source maps and load the deployed bundle normally. What does this Vite model print? `auto` means originals are discovered without a manual map URL; `public` means embedded source is downloadable. Give five lines.",
        "accepted": [
          "true:auto=true,public=true\nhidden:auto=false,public=true\nhidden:auto=false,public=false\nfalse:auto=false,public=false\nsourcesContent,names"
        ]
      },
      "partB": {
        "ask": "What does pretty printing a minified bundle provide?",
        "options": [
          "It improves layout without restoring the original authored source structure.",
          "It recovers the original comments from the compressed JavaScript bytes.",
          "It replaces the generated names with their authored identifier names.",
          "It recreates original module boundaries from the supplied build inputs."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-logs-l2-s2-q15",
      "topicId": "dbg-logs",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst parcelLines = [\n  'p7 validate ok', 'p8 validate ok', 'p7 charge ok',\n  'p8 charge error', 'p7 label error', 'p8 label skipped'\n];\nconst parcelHeaders = [{ 'x-request-id': 'FAKE-incoming' }, {}];\n// Fixed space-separated fixture; trusted nonempty scalar IDs, no generation randomness.\nfunction parcelTrace(lines, target, headers) {\n  const failure = lines.map(s => s.split(' ')).find(([id, step, status]) => id === target && status === 'error');\n  const ids = headers.map(h => h['x-request-id'] || 'FAKE-new-parcel');\n  return [target + ':' + failure[1], ids.join(',')];\n}\nconsole.log(parcelTrace(parcelLines, 'p7', parcelHeaders).join('\\n'));",
      "partA": {
        "ask": "What does `parcelTrace` print for the interleaved requests? Give the failing request and step, then the chosen IDs.",
        "accepted": [
          "p7:label\nFAKE-incoming,FAKE-new-parcel"
        ]
      },
      "partB": {
        "ask": "What does structured logging improve over unstructured prose?",
        "options": [
          "It establishes causal ordering across events from unrelated server clocks.",
          "It makes structured event fields easier to filter and aggregate.",
          "It removes the requirement to select an appropriate event severity.",
          "It prevents customer data from entering the recorded diagnostic events."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-cors-auth-l2-s2-q16",
      "topicId": "dbg-cors-auth",
      "set": 2,
      "environment": "node",
      "code": "import { Buffer } from 'node:buffer';\nconst festivalClaims = { sub: 'FAKE-guest', exp: 2000 };\nconst festivalPayload = Buffer.from(JSON.stringify(festivalClaims)).toString('base64url');\nconst festivalToken = 'FAKEHEADER.' + festivalPayload + '.FAKESIGNATURE';\nconst festivalFailures = ['401 Token expired', '401 Invalid token', '403', '400'];\n// Decode only: NOT signature verification. NumericDate seconds, zero clock tolerance.\n// The API contract supplies the messages; status alone cannot identify token faults.\nfunction festivalInspect(token, now, failures) {\n  const claims = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));\n  const causes = { '401 Token expired': 'past-expiry', '401 Invalid token': 'failed-validation',\n    '403': 'insufficient-permission', '400': 'bad-request' };\n  return [claims.sub + ':expired=' + (now >= claims.exp), failures.map(f => causes[f]).join(',')];\n}\nconsole.log(festivalInspect(festivalToken, 2000, festivalFailures).join('\\n'));",
      "partA": {
        "ask": "What does `festivalInspect` print at the fixed time? Give both lines. The fake token is decoded for inspection, not trusted for authorization.",
        "accepted": [
          "FAKE-guest:expired=true\npast-expiry,failed-validation,insufficient-permission,bad-request"
        ]
      },
      "partB": {
        "ask": "What does a CORS preflight request let a browser check?",
        "options": [
          "Whether an access token has passed its configured expiration timestamp.",
          "Whether a cookie contains a server verified user session identifier.",
          "Whether the server permits the proposed cross-origin HTTP request.",
          "Whether a response body conforms to its published validation schema."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `festivalInspect` decodes the payload, checks expiry, and maps the failures.",
        "keyPoints": [
          "The second dot-separated segment is base64url JSON.",
          "The fixed time equals `exp`, so the token is expired.",
          "Decoding does not validate `FAKESIGNATURE`.",
          "401 messages distinguish expiry from invalidity; 403 and 400 map to permission and request issues."
        ],
        "modelAnswer": "`festivalInspect` decodes the middle segment and parses its JSON claims. The fixed time equals `exp`, so the expiry check is true. This inspection does not verify `FAKESIGNATURE` or establish trust. The lookup then maps the stated API responses to expiry, validation, permission, and request problems."
      }
    },
    {
      "id": "dbg-memory-l2-s2-q17",
      "topicId": "dbg-memory",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst aquariumHeap = {\n  root: { size: 0, refs: ['panel', 'shared'] },\n  panel: { size: 24, refs: ['buffer', 'shared'] },\n  buffer: { size: 80, refs: [] },\n  shared: { size: 30, refs: [] }\n};\nconst aquariumNotes = ['unremoved resize callback', 'uncleared repeating interval', 'unbounded module map', 'saved function captures large array'];\n// Strong edges and declared shallow byte sizes; no weak references or GC overhead.\nfunction aquariumReach(graph, blocked) {\n  const seen = new Set();\n  function visit(id) {\n    if (id === blocked || seen.has(id)) return;\n    seen.add(id); graph[id].refs.forEach(visit);\n  }\n  visit('root'); return seen;\n}\nfunction aquariumReport(graph, target, notes) {\n  const before = aquariumReach(graph);\n  const after = aquariumReach(graph, target);\n  const retained = [...before].filter(id => !after.has(id)).reduce((n, id) => n + graph[id].size, 0);\n  const patterns = { 'unremoved resize callback': 'listener', 'uncleared repeating interval': 'timer',\n    'unbounded module map': 'global-cache', 'saved function captures large array': 'closure' };\n  return [graph[target].size + ':' + retained, notes.map(n => patterns[n]).join(',')];\n}\nconsole.log(aquariumReport(aquariumHeap, 'panel', aquariumNotes).join('\\n'));",
      "partA": {
        "ask": "In Memory, inspect shallow and retained size, then review retaining paths. What does this fixed graph simulation print? Give both lines.",
        "accepted": [
          "24:104\nlistener,timer,global-cache,closure"
        ]
      },
      "partB": {
        "ask": "Why compare heap snapshots after repeating the same user action?",
        "options": [
          "To detect allocations that remain and accumulate across repeated actions.",
          "To recover source code for objects removed during garbage collection.",
          "To determine network transfer sizes from current object reference counts.",
          "To calculate processor utilization from retained application object byte totals."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-bisect-l2-s2-q18",
      "topicId": "dbg-bisect",
      "set": 2,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst observatorySettings = ['glow', 'zoom', 'trail', 'grid'];\nconst observatoryCards = [\n  { event: 'tested checkout fails', command: 'git bisect bad' },\n  { event: 'finish investigation', command: 'git bisect reset' },\n  { event: 'begin session', command: 'git bisect start' },\n  { event: 'known passing revision', command: 'git bisect good sky-v1' },\n  { event: 'known failing revision', command: 'git bisect bad sky-v4' }\n];\n// Exhaustive subset search for this tiny list; not scalable delta debugging.\n// Command ordering is one valid scenario; no git process or repository is used.\nfunction observatoryReduce(settings, cards) {\n  const fails = xs => xs.includes('glow') && xs.includes('trail');\n  const subsets = Array.from({ length: 2 ** settings.length }, (_, mask) =>\n    settings.filter((s, i) => mask & (1 << i)));\n  const smallest = subsets.filter(fails).sort((a, b) => a.length - b.length)[0];\n  const order = ['begin session', 'known failing revision', 'known passing revision', 'tested checkout fails', 'finish investigation'];\n  return [smallest.join(','), ...order.map(e => cards.find(c => c.event === e).command)];\n}\nconsole.log(observatoryReduce(observatorySettings, observatoryCards).join('\\n'));",
      "partA": {
        "ask": "What does `observatoryReduce` print? Give the smallest failing subset, followed by five commands. The candidate checkout was tested and failed; after marking it, the scenario has identified the first bad revision.",
        "accepted": [
          "glow,trail\ngit bisect start\ngit bisect bad sky-v4\ngit bisect good sky-v1\ngit bisect bad\ngit bisect reset"
        ]
      },
      "partB": {
        "ask": "How does `git bisect skip` help during an investigation?",
        "options": [
          "It labels an untestable revision as a confirmed passing revision.",
          "It restores the branch selected before the bisect session began.",
          "It removes the selected candidate revision from the repository history.",
          "It marks an untestable revision without classifying it good or bad."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-method-l2-s3-q01",
      "topicId": "dbg-method",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a bakery reduces a failing order; no browser is needed.\nimport assert from 'node:assert/strict';\nconst bakeryOrder = ['tea', 'rye', 'jam', 'rye', 'cake'];\n// Greedy deletion preserves this duplicate-rye failure; not global minimization.\nfunction shrinkBakery(items) {\n  let kept = [...items];\n  const fails = xs => xs.filter(x => x === 'rye').length >= 2;\n  for (let i = 0; i < kept.length;) {\n    const trial = kept.filter((_, j) => j !== i);\n    if (fails(trial)) kept = trial;\n    else i++;\n  }\n  assert(fails(kept));\n  return kept;\n}\n// Explicit workflow policy; does not infer the cause from a description.\nfunction bakeryNext(stage) {\n  return { 'cannot reproduce': 'collect exact inputs', reproduced: 'test hypothesis',\n    'hypothesis refuted': 'form new hypothesis', 'fix written': 'run regression' }[stage];\n}\nconst reducedBakery = shrinkBakery(bakeryOrder);\nconsole.log(reducedBakery.join(','));\nconsole.log(bakeryNext(reducedBakery.length < bakeryOrder.length ? 'reproduced' : 'cannot reproduce'));\nconsole.log(bakeryNext('hypothesis refuted'), '|', bakeryNext('fix written'));",
      "partA": {
        "ask": "What does this bakery investigation print? Give the three standard output lines, in order.",
        "accepted": [
          "rye,rye\ntest hypothesis\nform new hypothesis | run regression"
        ]
      },
      "partB": {
        "ask": "What makes an observation useful as a debugging hypothesis?",
        "options": [
          "It describes the visible symptom using the same wording as the report.",
          "It groups the reported failures by the module that owns their interface.",
          "It predicts an outcome that a focused experiment can test directly.",
          "It ranks possible fixes by the estimated effort needed to implement them."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `shrinkBakery` and `bakeryNext` produce the output and why.",
        "keyPoints": [
          "`shrinkBakery` removes an item when two rye entries remain.",
          "The two rye entries are required by the failure predicate.",
          "`bakeryNext` chooses a workflow action from the investigation stage."
        ],
        "modelAnswer": "`shrinkBakery` tries deleting one item at a time and keeps a deletion when the duplicate-rye failure persists. Tea, jam, and cake disappear, leaving two rye entries. The shorter reproducer selects the reproduced stage, so `bakeryNext` recommends testing a hypothesis. A refuted hypothesis calls for a new hypothesis, while a written fix calls for a regression run."
      }
    },
    {
      "id": "dbg-errors-l2-s3-q02",
      "topicId": "dbg-errors",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a ticket desk inspects captured text, not a live exception.\nimport assert from 'node:assert/strict';\nconst ticketStack = 'TypeError: seat.trim is not a function\\n    at cleanSeat (tickets.js:9:15)\\n    at issueTicket (tickets.js:18:3)';\nconst ticketMessages = ['ENOENT', 'Unexpected end of JSON input', 'seat.trim is not a function'];\n// Supports these named V8 frames and known messages; no rethrows or async frames.\nfunction inspectTickets(stack, messages) {\n  const frames = [...stack.matchAll(/at (\\w+) \\(([^)]+)\\)/g)];\n  const causes = { ENOENT: 'missing path', 'Unexpected end of JSON input': 'incomplete JSON',\n    'seat.trim is not a function': 'non-string seat' };\n  assert.equal(frames.length, 2);\n  return [frames[0][1] + ' <- ' + frames[1][1], messages.map(m => causes[m]).join(' | ')];\n}\nconsole.log(inspectTickets(ticketStack, ticketMessages).join('\\n'));",
      "partA": {
        "ask": "The error was created and thrown on the same line. What does `inspectTickets` print? Give both standard output lines.",
        "accepted": [
          "cleanSeat <- issueTicket\nmissing path | incomplete JSON | non-string seat"
        ]
      },
      "partB": {
        "ask": "Why can an error code be useful when grouping production failures?",
        "options": [
          "A code identifies a failure category without relying on the exact message wording.",
          "A code records the application function responsible for calling the failed operation.",
          "A code measures severity assigned by the deployment system to the reported failure.",
          "A code selects a recovery operation that the runtime error handler will execute."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-console-l2-s3-q03",
      "topicId": "dbg-console",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a library captures a Node console without printing its stderr.\nimport { Console } from 'node:console';\nimport { Writable } from 'node:stream';\n// Real Console formatting with synchronous sinks; no browser object previews.\nfunction captureLibrary() {\n  const libraryOut = [], libraryErr = [];\n  const sink = rows => new Writable({ write(chunk, encoding, done) {\n    rows.push(chunk.toString()); done();\n  }});\n  const libraryConsole = new Console({ stdout: sink(libraryOut), stderr: sink(libraryErr), colorMode: false });\n  const libraryBook = { shelf: { slot: { title: 'Dune' } } };\n  libraryConsole.assert(false, 'missing card');\n  libraryConsole.count('loan');\n  libraryConsole.assert(true, 'valid card');\n  libraryConsole.count('loan');\n  libraryConsole.dir(libraryBook, { depth: 0, colors: false });\n  libraryConsole.log(libraryBook);\n  return libraryOut.join('').trimEnd();\n}\nconsole.log(captureLibrary());",
      "partA": {
        "ask": "What does `captureLibrary` print to standard output? Give every line in order; captured standard error is omitted.",
        "accepted": [
          "loan: 1\nloan: 2\n{ shelf: [Object] }\n{ shelf: { slot: { title: 'Dune' } } }"
        ]
      },
      "partB": {
        "ask": "What is a practical reason to use a console group during debugging?",
        "options": [
          "It routes related diagnostic messages into a separate operating system stream.",
          "It assigns related diagnostic messages a common severity for external filtering.",
          "It attaches related diagnostic messages to a shared source map symbol name.",
          "It organizes related diagnostic messages visually within a labeled nested section."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sources-l2-s3-q04",
      "topicId": "dbg-sources",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: in DevTools Sources, pause in sealParcel, inspect Call Stack, then Step out.\nimport assert from 'node:assert/strict';\nconst parcelCalls = [{ name: 'dispatchParcel', after: null },\n  { name: 'packParcel', after: 22 }, { name: 'sealParcel', after: 14 }];\nconst parcelProgram = [{ line: 13, text: 'sealParcel();' },\n  { line: 14, text: 'labelParcel();' }, { line: 22, text: 'notifyCourier();' }];\n// Synchronous nesting; after is the caller continuation, no breakpoints or throws.\nfunction leaveParcel(calls, program) {\n  const newest = calls.at(-1);\n  const continuation = program.find(row => row.line === newest.after);\n  assert(continuation);\n  return [calls.map(row => row.name).reverse().join(' > '),\n    continuation.line + ': ' + continuation.text];\n}\nconsole.log(leaveParcel(parcelCalls, parcelProgram).join('\\n'));",
      "partA": {
        "ask": "What does this Sources simulation print? Give the newest-first stack and the next paused line after stepping out of `sealParcel`.",
        "accepted": [
          "sealParcel > packParcel > dispatchParcel\n14: labelParcel();"
        ]
      },
      "partB": {
        "ask": "What does a conditional breakpoint add to a normal line breakpoint?",
        "options": [
          "It chooses the next source statement using the active stack frame depth.",
          "It pauses at its location when the supplied expression evaluates as true.",
          "It sends a formatted diagnostic message to the console while execution continues.",
          "It rewrites a local variable using the value entered in the debugger panel."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-network-l2-s3-q05",
      "topicId": "dbg-network",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: in Network, inspect Status and Type, then compare transferred sizes.\nimport assert from 'node:assert/strict';\nconst cinemaHar = { log: { entries: [\n  { response: { status: 200, _transferSize: 1100 }, _resourceType: 'script' },\n  { response: { status: 304, _transferSize: 180 }, _resourceType: 'script' },\n  { response: { status: 404, _transferSize: 90 }, _resourceType: 'image' },\n  { response: { status: 503, _transferSize: 220 }, _resourceType: 'script' },\n  { response: { status: 201, _transferSize: 400 }, _resourceType: 'fetch' }\n] } };\n// HAR-like Chrome extension fields already contain transfer bytes; no size inference.\nfunction summarizeCinema(har, type) {\n  const groups = [0, 0, 0, 0];\n  let bytes = 0;\n  for (const entry of har.log.entries) {\n    const group = Math.floor(entry.response.status / 100);\n    assert(group >= 2 && group <= 5);\n    groups[group - 2]++;\n    if (entry._resourceType === type) bytes += entry.response._transferSize;\n  }\n  return [groups.map((n, i) => (i + 2) + 'xx=' + n).join(' '), type + '=' + bytes];\n}\nconsole.log(summarizeCinema(cinemaHar, 'script').join('\\n'));",
      "partA": {
        "ask": "What does `summarizeCinema` print? Give both standard output lines; the second uses transferred bytes.",
        "accepted": [
          "2xx=2 3xx=1 4xx=1 5xx=1\nscript=1500"
        ]
      },
      "partB": {
        "ask": "What does the Initiator information in a network inspection help identify?",
        "options": [
          "The server component that selected the response content encoding and cache policy.",
          "The browser subsystem that assigned the response its final HTTP status code.",
          "The source action or script chain responsible for starting a network request.",
          "The application component that calculated the response payload validation rules."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-elements-l2-s3-q06",
      "topicId": "dbg-elements",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: in Elements, select a museum card; inspect Styles and the box model.\nimport assert from 'node:assert/strict';\nconst museumRules = [\n  { value: 'navy', important: false, specificity: [1, 0, 0], order: 1 },\n  { value: 'teal', important: true, specificity: [0, 1, 0], order: 2 },\n  { value: 'olive', important: true, specificity: [0, 1, 0], order: 3 },\n  { value: 'maroon', important: true, specificity: [0, 0, 1], order: 4 }\n];\nconst museumBox = { width: 300, padding: 18, border: 2 };\n// Matching unlayered author rules for color; no inheritance, scopes, or animations.\nfunction museumColor(rules) {\n  const rank = r => [Number(r.important), ...r.specificity, r.order];\n  return [...rules].sort((a, b) => {\n    const x = rank(a), y = rank(b);\n    for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i];\n    return 0;\n  }).at(-1).value;\n}\n// Fixed border-box width and symmetric edges; no scrollbar or child margins.\nfunction museumContent(box) {\n  assert(box.width >= 2 * (box.padding + box.border));\n  return box.width - 2 * (box.padding + box.border);\n}\nconsole.log(museumColor(museumRules));\nconsole.log('child=' + museumContent(museumBox) + 'px');",
      "partA": {
        "ask": "What does the museum card simulation print? Give the winning color and the width available to a child filling the parent content box.",
        "accepted": [
          "olive\nchild=260px"
        ]
      },
      "partB": {
        "ask": "Why is the Computed pane useful when inspecting a selected element?",
        "options": [
          "It lists declarations grouped by the network response that originally delivered them.",
          "It displays stylesheet rules ordered by the estimated cost of matching their selectors.",
          "It shows property values copied from the nearest ancestor with matching declarations.",
          "It shows resolved property values after applicable styles have been processed."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `museumColor` chooses a declaration and how `museumContent` calculates the child space.",
        "keyPoints": [
          "Importance ranks before specificity within the supported author rules.",
          "`teal` and `olive` tie on specificity; later source order selects `olive`.",
          "`museumContent` subtracts padding and border on the two sides."
        ],
        "modelAnswer": "`museumColor` first compares importance, so the normal navy declaration loses. Among the important declarations, teal and olive have greater specificity than maroon. Olive wins their tie because it appears later. `museumContent` subtracts 36 pixels of padding and 4 pixels of border from 300, leaving 260 pixels."
      }
    },
    {
      "id": "dbg-application-l2-s3-q07",
      "topicId": "dbg-application",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: in Application, inspect Local Storage, then Service Workers and Cache Storage.\nimport assert from 'node:assert/strict';\nconst kioskStorage = Object.assign(Object.create(null), { theme: 'amber' });\nconst kioskWorker = { controlled: true, bypass: false, strategy: 'cache-first',\n  cachedVersion: 'kiosk-v2', deployedVersion: 'kiosk-v3' };\n// Missing ordinary keys: getItem returns null, property access returns undefined.\nfunction kioskRead(key) {\n  return Object.hasOwn(kioskStorage, key) ? kioskStorage[key] : null;\n}\n// Known cache hit with cache-first; no lifecycle, revalidation, or HTTP-cache model.\nfunction kioskStale(status) {\n  assert.equal(status.strategy, 'cache-first');\n  return status.controlled && !status.bypass &&\n    status.cachedVersion !== status.deployedVersion;\n}\nconsole.log(String(kioskRead('layout')), String(kioskStorage.layout));\nconsole.log(kioskStale(kioskWorker), kioskStale({ ...kioskWorker, bypass: true }));",
      "partA": {
        "ask": "Assume the named cached version is a cache hit. What does the kiosk simulation print? Give both lines.",
        "accepted": [
          "null undefined\ntrue false"
        ]
      },
      "partB": {
        "ask": "What is the origin boundary used by browser local storage?",
        "options": [
          "Storage is separated by the combination of scheme, hostname, and port.",
          "Storage is separated by the hostname, pathname, and query of a URL.",
          "Storage is separated by the combination of cookie name, path, and expiry.",
          "Storage is separated by the combination of tab title, pathname, and fragment."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-react-l2-s3-q08",
      "topicId": "dbg-react",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a fitness counter models one React event, without rendering a UI.\nimport assert from 'node:assert/strict';\nconst fitnessCount = 4;\nconst fitnessDirect = [fitnessCount + 1, fitnessCount + 1, fitnessCount + 1];\nconst fitnessFunctional = [n => n + 1, n => n + 1, n => n + 1];\n// One event's queued replacements/updaters; no effects, scheduling, or Strict Mode.\nfunction fitnessFlush(start, queue) {\n  return queue.reduce((state, update) => typeof update === 'function' ? update(state) : update, start);\n}\n// Diagnostic clues are stipulated; these symptoms alone are not universal proof.\nfunction fitnessCause(clue) {\n  const causes = { 'interval closes over initial render': 'stale closure',\n    'sort moves inputs with index keys': 'unstable identity',\n    'effect sets its listed dependency on each run': 'effect loop' };\n  assert(Object.hasOwn(causes, clue));\n  return causes[clue];\n}\nconsole.log(fitnessFlush(fitnessCount, fitnessDirect), fitnessFlush(fitnessCount, fitnessFunctional));\nconsole.log(fitnessCause('sort moves inputs with index keys'));",
      "partA": {
        "ask": "What does the fitness counter print? Give the two final counts on the first line and the diagnosis on the second.",
        "accepted": [
          "5 7\nunstable identity"
        ]
      },
      "partB": {
        "ask": "What does React DevTools Profiler help a developer investigate?",
        "options": [
          "It reports the database query plans associated with server component requests.",
          "It displays the browser permission decisions associated with component event handlers.",
          "It records component commits and render durations to investigate component rendering costs.",
          "It traces the stylesheet cascade applied to the descendants of selected components."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-query-devtools-l2-s3-q09",
      "topicId": "dbg-query-devtools",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: in Query Devtools, inspect freshness and fetch status for a plant catalog.\nimport assert from 'node:assert/strict';\nconst plantMounts = [\n  { age: 20, staleTime: 50, enabled: true },\n  { age: 50, staleTime: 50, enabled: true },\n  { age: 70, staleTime: 50, enabled: false },\n  { age: 5, staleTime: 50, enabled: false },\n  { age: 90, staleTime: 50, enabled: true }\n];\n// Independent cached mounts, refetchOnMount=true and online; no manual refetches.\nfunction plantRequests(mounts) {\n  return mounts.map(m => {\n    assert(m.age >= 0 && m.staleTime > 0);\n    return m.enabled && m.age >= m.staleTime;\n  });\n}\nconst plantFetches = plantRequests(plantMounts);\nconsole.log(plantFetches.map(Boolean).join(','));\nconsole.log('requests=' + plantFetches.filter(Boolean).length);",
      "partA": {
        "ask": "Each row is an independent mount with existing cached data and the shown age. What does `plantRequests` print? Give both lines.",
        "accepted": [
          "false,true,false,false,true\nrequests=2"
        ]
      },
      "partB": {
        "ask": "What role does a query key serve in TanStack Query?",
        "options": [
          "It defines the remote network endpoint that receives mutations for the stored result.",
          "It identifies cached data and includes variables that distinguish separate results.",
          "It selects the component boundary that catches errors from asynchronous rendering.",
          "It specifies the serialization format used to transmit results from the server."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-node-inspector-l2-s3-q10",
      "topicId": "dbg-node-inspector",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: an observatory audits command text and VS Code fields without launching it.\nimport assert from 'node:assert/strict';\nconst observatoryCommands = ['node --inspect scope.js',\n  'node --inspect=0.0.0.0:9333 scope.js', 'node --inspect-brk=127.0.0.1:9444 scope.js'];\nconst observatoryLaunch = { cwd: '/observatory', env: { SKY_MODE: 'fake' },\n  skipFiles: ['<node_internals>/**'] };\n// These explicit IPv4 hosts and default flags; no quoting, IPv6, or env options.\nfunction observatoryRisk(command) {\n  const flag = command.match(/--inspect(?:-brk)?(?:=([^ ]+))?/);\n  const host = flag?.[1]?.split(':')[0] ?? '127.0.0.1';\n  return flag ? host !== '127.0.0.1' : false;\n}\n// Maps three supported launch.json concerns; does not execute a launch.\nfunction observatoryField(concern) {\n  const fields = { folder: 'cwd', variables: 'env', stepping: 'skipFiles' };\n  assert(Object.hasOwn(observatoryLaunch, fields[concern]));\n  return fields[concern];\n}\nconsole.log(observatoryCommands.map(observatoryRisk).join(','));\nconsole.log(['variables', 'stepping', 'folder'].map(observatoryField).join(','));",
      "partA": {
        "ask": "What does this observatory audit print? Give the exposure flags in command order and the configuration field names in concern order.",
        "accepted": [
          "false,true,false\nenv,skipFiles,cwd"
        ]
      },
      "partB": {
        "ask": "What is the difference between debugger attach and launch configurations?",
        "options": [
          "Attach connects to an existing process; launch starts a new process for debugging.",
          "Attach saves breakpoints in project settings; launch saves breakpoints in files.",
          "Attach collects sampling profiles; launch collects heap snapshots from a running process.",
          "Attach selects compiled JavaScript files; launch selects original TypeScript source files."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-express-l2-s3-q11",
      "topicId": "dbg-express",
      "set": 3,
      "environment": "node",
      "code": "// .cjs: Express 5 food delivery routes tested on local ephemeral ports.\nconst express = require('express');\nconst supertest = require('supertest');\nfunction deliveryTrace(req, res, next) { next(); }\nfunction deliveryShort(err, req, res) { res.status(418).send('wrong'); }\nfunction deliveryFault(err, req, res, next) { res.status(502).send('delivery:' + err.message); }\nconst deliveryFunctions = [deliveryTrace, deliveryShort, deliveryFault];\n// Ordinary declared functions: Express error middleware has arity four; no wrappers.\nfunction deliveryErrorNames(functions) {\n  return functions.filter(fn => fn.length === 4).map(fn => fn.name).join(',');\n}\n// Real Express dispatch; sequential requests, no external hosts or body parser needed.\nasync function inspectDelivery() {\n  const deliveryApp = express();\n  deliveryApp.use(deliveryTrace);\n  deliveryApp.get('/oven', (req, res) => { throw new Error('oven'); });\n  deliveryApp.get('/rider', async (req, res) => { throw new Error('rider'); });\n  deliveryApp.use(deliveryShort);\n  deliveryApp.use(deliveryFault);\n  console.log(deliveryErrorNames(deliveryFunctions));\n  for (const route of ['/oven', '/rider']) {\n    const response = await supertest(deliveryApp).get(route);\n    console.log(response.status + ' ' + response.text);\n  }\n}\ninspectDelivery().catch(err => { console.error(err); process.exitCode = 1; });",
      "partA": {
        "ask": "What does `inspectDelivery` print with Express 5? Give the selected handler name and the two response lines in order.",
        "accepted": [
          "deliveryFault\n502 delivery:oven\n502 delivery:rider"
        ]
      },
      "partB": {
        "ask": "What does delegating an Express error with `next(err)` accomplish?",
        "options": [
          "It schedules a retry of the current route after pending middleware finishes.",
          "It serializes the error into the response body using the negotiated content type.",
          "It resumes the current route using the error value as its next input parameter.",
          "It sends the failure onward to the next error middleware dispatch stage."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `deliveryErrorNames` and Express 5 produce the three output lines.",
        "keyPoints": [
          "`deliveryFault` has four declared parameters; `deliveryShort` has three.",
          "Express catches the synchronous error and forwards the async rejection.",
          "`deliveryFault` sends status 502 and a message for the respective route."
        ],
        "modelAnswer": "`deliveryErrorNames` selects `deliveryFault` because its declared arity is four. The synchronous oven error enters the Express error path, which skips the three-parameter `deliveryShort`. Express 5 also forwards the rejected promise from the rider handler into that path. `deliveryFault` sends status 502 with the corresponding error message, and the sequential requests preserve output order."
      }
    },
    {
      "id": "dbg-api-tools-l2-s3-q12",
      "topicId": "dbg-api-tools",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a travel desk inspects fixed Postman-style request and response text.\nimport assert from 'node:assert/strict';\nconst travelEnv = { baseUrl: 'https://travel.test', tripId: 'T7' };\nconst travelTemplate = '{{baseUrl}}/trips/{{tripId}}?return={{tripId}}';\nconst travelRaw = 'HTTP/1.1 201 Created\\r\\nSet-Cookie: trip=FAKE_TRIP; Path=/; HttpOnly\\r\\nset-cookie: locale=en; Path=/\\r\\nContent-Type: text/plain\\r\\n\\r\\nSet-Cookie: decoy=no';\n// Flat, fully defined variables; no scope precedence or nested variable expansion.\nfunction expandTravel(template, environment) {\n  return template.replace(/{{(\\w+)}}/g, (_, key) => {\n    assert(Object.hasOwn(environment, key)); return environment[key];\n  });\n}\n// One HTTP/1.1 response, separate cookie headers; ignores body and interim responses.\nfunction readTravel(raw) {\n  const headers = raw.split('\\r\\n\\r\\n')[0].split('\\r\\n');\n  const status = headers[0].split(' ')[1];\n  const names = headers.slice(1).flatMap(line => {\n    const match = line.match(/^set-cookie:\\s*([^=;]+)=/i);\n    return match ? [match[1]] : [];\n  });\n  return status + ' ' + names.join(',');\n}\nconsole.log(expandTravel(travelTemplate, travelEnv));\nconsole.log(readTravel(travelRaw));",
      "partA": {
        "ask": "What does the travel desk inspection print? Give the expanded URL and the status with cookie names; the response body is not a header.",
        "accepted": [
          "https://travel.test/trips/T7?return=T7\n201 trip,locale"
        ]
      },
      "partB": {
        "ask": "Why select a named environment while working with an API client?",
        "options": [
          "It configures the server routing table to accept a different set of endpoints.",
          "It supplies a reusable set of values for requests targeting a particular setup.",
          "It changes the response schema so validation matches a particular deployment version.",
          "It stores the browser cache entries created by requests during a particular session."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-database-l2-s3-q13",
      "topicId": "dbg-database",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a warehouse reviews a MongoDB-style clue list and query shape.\nimport assert from 'node:assert/strict';\nconst warehouseClues = [{ kind: 'collection', equal: true },\n  { kind: 'field-type', equal: false }, { kind: 'filter-value', equal: true }];\nconst warehouseQuery = { equality: ['depot', 'state'], sort: { receivedAt: -1 } };\n// Stipulated simple scalar equality, no coercion; first mismatch is the likely cause.\nfunction warehouseCause(clues) {\n  const causes = { collection: 'wrong collection', 'field-type': 'type mismatch',\n    'filter-value': 'wrong filter value' };\n  return causes[clues.find(clue => !clue.equal).kind];\n}\n// ESR candidate: equality input order is a tie-break; one sort, no range or arrays.\nfunction warehouseIndex(query) {\n  const sortFields = Object.keys(query.sort);\n  assert.equal(sortFields.length, 1);\n  return [...query.equality.map(field => field + ':1'),\n    ...sortFields.map(field => field + ':' + query.sort[field])].join(',');\n}\nconsole.log(warehouseCause(warehouseClues));\nconsole.log(warehouseIndex(warehouseQuery));",
      "partA": {
        "ask": "What does the warehouse review print? Give the likely cause and the suggested index fields in their chosen order.",
        "accepted": [
          "type mismatch\ndepot:1,state:1,receivedAt:-1"
        ]
      },
      "partB": {
        "ask": "What does an execution plan contribute when investigating a slow query?",
        "options": [
          "It lists the migration scripts responsible for defining the queried collection schema.",
          "It shows the application call chain responsible for submitting the database request.",
          "It describes database access stages and work performed while producing the query results.",
          "It records the business constraints responsible for selecting the query filter values."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-async-l2-s3-q14",
      "topicId": "dbg-async",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: an arcade queue handles a rejected promise and checks timer starvation.\nimport process from 'node:process';\nlet arcadeTicks = 0;\n// Same-thread synchronous work excludes timer callbacks; no workers or measured time.\nfunction countArcadeBeforeTimer() {\n  const arcadeTimer = setInterval(() => { arcadeTicks++; }, 1);\n  let arcadeTotal = 0;\n  for (let i = 0; i < 50000; i++) arcadeTotal += i;\n  clearInterval(arcadeTimer);\n  return arcadeTicks;\n}\n// Node's default rejection mode with a listener; not strict mode or late recovery.\nfunction watchArcadeRejection() {\n  process.once('unhandledRejection', reason => {\n    console.log('reason=' + reason.message);\n  });\n  Promise.reject(new Error('FAKE arcade outage'));\n}\nwatchArcadeRejection();\nconsole.log('ticks-before-end=' + countArcadeBeforeTimer());",
      "partA": {
        "ask": "Run with plain Node and its default rejection mode. What does this arcade file print? Give both standard output lines in order.",
        "accepted": [
          "ticks-before-end=0\nreason=FAKE arcade outage"
        ]
      },
      "partB": {
        "ask": "What does a promise rejection handler return when it throws a new error?",
        "options": [
          "A rejected promise carrying the error thrown by that rejection handler.",
          "A fulfilled promise carrying the previous rejection reason as its result.",
          "A pending promise waiting for a later timer callback to supply its result.",
          "A canceled promise carrying the stack trace of the previous asynchronous operation."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-sourcemaps-l2-s3-q15",
      "topicId": "dbg-sourcemaps",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: in Sources, enable JavaScript source maps and inspect an orchard stack.\nimport assert from 'node:assert/strict';\nconst orchardStack = 'at a (orchard.min.js:1:25)';\nconst orchardDecoded = { 'orchard.min.js:1:25': { sourceIndex: 1, line0: 16 } };\nconst orchardMap = { version: 3, sources: ['picker.js', 'basket.js'],\n  sourcesContent: ['const pick = 1;', 'function weighBasket() {}'], names: ['weighBasket'] };\n// Exact predecoded coordinates, stack lines are one-based; no VLQ or range lookup.\nfunction traceOrchard(stack, decoded, map) {\n  const location = stack.match(/\\(([^)]+)\\)/)[1];\n  const hit = decoded[location];\n  assert(hit);\n  return map.sources[hit.sourceIndex] + ':' + (hit.line0 + 1);\n}\n// Known source-map metadata roles; optional fields may be absent in other maps.\nfunction orchardField(role) {\n  return { text: 'sourcesContent', symbols: 'names' }[role];\n}\nconsole.log(traceOrchard(orchardStack, orchardDecoded, orchardMap));\nconsole.log(['symbols', 'text'].map(role => orchardField(role)).join(','));",
      "partA": {
        "ask": "What does this orchard source-map inspection print? Give the original file and one-based line, then the metadata fields in requested order.",
        "accepted": [
          "basket.js:17\nnames,sourcesContent"
        ]
      },
      "partB": {
        "ask": "What does pretty-printing a minified file do in a debugger?",
        "options": [
          "It restores original module boundaries using the package metadata saved during compilation.",
          "It reformats generated code for readability without reconstructing the original authored source.",
          "It replaces generated symbols with original identifiers using the browser runtime variable names.",
          "It maps generated exception locations to authored source lines using embedded debug information."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-logs-l2-s3-q16",
      "topicId": "dbg-logs",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a veterinary booking service correlates fake requests with structured logs.\nimport assert from 'node:assert/strict';\nconst vetRequests = [{ 'x-request-id': 'FAKE-VET-7' }, {}];\n// App policy: trusted nonempty ID or fixed teaching fallback; no header validation.\nfunction vetRequestId(headers) {\n  return headers['x-request-id'] || 'FAKE-VET-NEW';\n}\n// Plain JSON records with strings and numbers; no logger library or timestamps.\nfunction vetLog(headers, status) {\n  return JSON.stringify({ event: 'visit.failed', requestId: vetRequestId(headers), status });\n}\nconst vetLine = vetLog(vetRequests[0], 409);\nconst vetParsed = JSON.parse(vetLine);\nassert.equal(typeof vetParsed.status, 'number');\nconsole.log(vetLine);\nconsole.log(vetParsed.requestId + ':' + vetParsed.status);\nconsole.log(vetRequests.map(vetRequestId).join(','));",
      "partA": {
        "ask": "What does the booking service print? Give the serialized JSON record, the parsed summary, and the two chosen request IDs in order.",
        "accepted": [
          "{\"event\":\"visit.failed\",\"requestId\":\"FAKE-VET-7\",\"status\":409}\nFAKE-VET-7:409\nFAKE-VET-7,FAKE-VET-NEW"
        ]
      },
      "partB": {
        "ask": "What makes a structured log useful when analyzing service failures?",
        "options": [
          "It associates messages with color themes selected by the terminal that displays them.",
          "It arranges messages by the source file indentation used around the logging statements.",
          "It encodes messages as a sequence of stack frames describing the active execution path.",
          "It exposes named fields that tools can filter and aggregate across records."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `vetRequestId`, `vetLog`, and `vetParsed` produce the output.",
        "keyPoints": [
          "The incoming fake ID is reused; missing IDs select the fixed fallback.",
          "`vetLog` serializes an object with named fields using `JSON.stringify`.",
          "`JSON.parse` restores a record whose status remains a number."
        ],
        "modelAnswer": "`vetRequestId` reuses the nonempty incoming ID on the first request. `vetLog` places that ID, an event name, and numeric status 409 into a JSON string. Parsing the string restores the fields, so `vetParsed` supplies the same ID and status for the summary. Mapping the two requests reuses the first ID and chooses the fixed fallback for the missing header."
      }
    },
    {
      "id": "dbg-cors-auth-l2-s3-q17",
      "topicId": "dbg-cors-auth",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a charity portal inspects a fixed cross-origin fetch; no request is sent.\nimport assert from 'node:assert/strict';\nconst charityFetch = { origin: 'https://donors.test', method: 'POST',\n  contentType: 'application/json', credentials: true };\nconst charityReply = { status: 204, origin: '*', credentials: 'true',\n  methods: ['POST'], headers: ['content-type'] };\n// POST with just Content-Type: JSON needs preflight; no other fetch header cases.\nfunction charityPreflight(request, reply) {\n  assert.equal(request.method, 'POST');\n  assert.equal(request.contentType, 'application/json');\n  const originOK = reply.origin === request.origin || (!request.credentials && reply.origin === '*');\n  const allowed = reply.status >= 200 && reply.status < 300 && originOK &&\n    (!request.credentials || reply.credentials === 'true') &&\n    reply.methods.includes(request.method) && reply.headers.includes('content-type');\n  return 'preflight=true allowed=' + allowed;\n}\n// This API's fixed diagnostics; status alone cannot distinguish token failures.\nfunction charityCause(code, message) {\n  if (code === 401) return { 'Token expired': 'expired credential', 'Invalid token': 'failed token verification' }[message];\n  return { 403: 'insufficient permission', 400: 'invalid request' }[code];\n}\nconsole.log(charityPreflight(charityFetch, charityReply));\nconsole.log([[401, 'Token expired'], [401, 'Invalid token'], [403, 'Forbidden'], [400, 'Bad Request']]\n  .map(([code, message]) => charityCause(code, message)).join(' | '));",
      "partA": {
        "ask": "What does this charity portal check print? Give the preflight verdict and the four likely causes in input order.",
        "accepted": [
          "preflight=true allowed=false\nexpired credential | failed token verification | insufficient permission | invalid request"
        ]
      },
      "partB": {
        "ask": "Why is decoding a JWT payload insufficient to establish its authenticity?",
        "options": [
          "The encoded payload format changes when the token crosses a browser origin boundary.",
          "The payload fields become trustworthy after matching the token expiration timestamp locally.",
          "The payload is readable data; authenticity also requires verification with trusted key material.",
          "The payload signature is recovered by converting the encoded claims into a JSON object."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-tests-l2-s3-q18",
      "topicId": "dbg-tests",
      "set": 3,
      "environment": "node",
      "code": "// .mjs: a ferry team narrows a Node test run using fixed scenario and stack text.\nimport assert from 'node:assert/strict';\nconst ferryScenario = { file: 'ferry.test.cjs', name: 'fare total', serialFiles: true };\nconst ferryStack = 'AssertionError: values differ\\n    at TestContext.<anonymous> (ferry.test.cjs:27:10)\\n    at Test.run (node:internal/test_runner/test:900:25)';\n// One file, a literal name with spaces/letters; serialFiles limits child concurrency.\nfunction ferryCommand(scenario) {\n  assert(/^[a-z ]+$/.test(scenario.name));\n  return 'node --test ' + (scenario.serialFiles ? '--test-concurrency=1 ' : '') +\n    '--test-name-pattern=\"^' + scenario.name + '$\" ' + scenario.file;\n}\n// First user frame in fixed V8 text; no assertion wrapper or generated source.\nfunction ferryAssertion(stack) {\n  const frame = stack.split('\\n').find(line => line.includes('(ferry.test.cjs:'));\n  return frame.match(/\\(([^)]+)\\)/)[1].split(':').slice(0, 2).join(':');\n}\nconsole.log(ferryCommand(ferryScenario));\nconsole.log(ferryAssertion(ferryStack));",
      "partA": {
        "ask": "The test file contains top-level tests with distinct names and default in-file concurrency. What does this helper print? Give the command selecting exactly `fare total` with one test child at a time, then the assertion location.",
        "accepted": [
          "node --test --test-concurrency=1 --test-name-pattern=\"^fare total$\" ferry.test.cjs\nferry.test.cjs:27"
        ]
      },
      "partB": {
        "ask": "What is a useful property of a regression test written after fixing a bug?",
        "options": [
          "It reproduces the original failure on the broken version and passes after the targeted fix.",
          "It exercises the nearby interfaces while accepting the behavior observed before the fix.",
          "It compares implementation details with a saved copy of the corrected source code.",
          "It replaces the failing scenario with a smaller input already known to succeed."
        ],
        "correct": 0
      }
    }
  ],
};
