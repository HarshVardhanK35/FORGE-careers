// Debugging, level 3 (production level): 3 sets of 15 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const DEBUGGING_LEVEL_3: QuestionBank = {
  skillId: "debugging",
  level: 3,
  questions: [
    {
      "id": "dbg-errors-l3-s1-q01",
      "topicId": "dbg-errors",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — bakery checkout incident; this is captured text, not a live stack.\nimport console from 'node:console';\nconst crumbStack = [\n  'Error: reservation conflict',\n  '    at reserve (node_modules/stock-kit/index.js:41:9)',\n  '    at lockTray (/srv/bakery/trays.js:28:7)',\n  '    at completeSale (/srv/bakery/till.js:63:3)',\n  '    at dispatch (node_modules/router/index.js:19:5)'\n].join('\\n');\n// Supports these named V8 frames; no async frames or source-map expansion.\nfunction inspectCrumbs(text) {\n  const frames = text.split('\\n').slice(1).map(line => line.trim());\n  const project = frames.filter(line => line.includes('/srv/bakery/'));\n  const vendor = frames.filter(line => line.includes('node_modules/'));\n  return [frames[0], project[0], `project=${project.length} vendor=${vendor.length}`];\n}\nconsole.log(inspectCrumbs(crumbStack).join('\\n'));",
      "partA": {
        "ask": "A bakery team blamed the bottom frame for a checkout failure. What does `inspectCrumbs(crumbStack)` print? Give the three lines exactly, without quotes.",
        "accepted": [
          "at reserve (node_modules/stock-kit/index.js:41:9)\nat lockTray (/srv/bakery/trays.js:28:7)\nproject=2 vendor=2"
        ]
      },
      "partB": {
        "ask": "After locating the project boundary, which next step best tests the bakery team’s proposed fix?",
        "options": [
          "Remove the dependency frames before deciding which input triggered the failure.",
          "Retry the full checkout until a successful run establishes the patch works.",
          "Reproduce the conflict with a focused test before changing reservation behavior.",
          "Replace the error message with context before checking whether stock changed."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-sources-l3-s1-q02",
      "topicId": "dbg-sources",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — ticket desk: Sources > pause in quote > select frame > add Watch.\nimport console from 'node:console';\nconst boothPauses = [\n  { event: 'preview', frames: [\n    { name: 'quoteSeat', locals: { price: 30, quantity: 2, discount: 5 } },\n    { name: 'submitBooking', locals: { price: 30, quantity: 1, discount: 0 } }\n  ], selected: 0 },\n  { event: 'submit', frames: [\n    { name: 'quoteSeat', locals: { price: 30, quantity: 3, discount: 10 } },\n    { name: 'submitBooking', locals: { price: 30, quantity: 2, discount: 0 } }\n  ], selected: 1 }\n];\n// Models one pure Watch expression in a selected frame; no closures or eval.\nfunction watchBooth(pause) {\n  const frame = pause.frames[pause.selected];\n  const { price, quantity, discount } = frame.locals;\n  return `${pause.event}:${frame.name}:${price * quantity - discount}`;\n}\nconsole.log(boothPauses.map(watchBooth).join('\\n'));",
      "partA": {
        "ask": "At the ticket desk, the selected frame changes between pauses. What does the Watch snapshot helper print? Give two lines in `event:frame:value` format.",
        "accepted": [
          "preview:quoteSeat:55\nsubmit:submitBooking:60"
        ]
      },
      "partB": {
        "ask": "The quote loop is busy, and the developer wants diagnostic output without stopping customers’ sessions. Which Sources feature fits?",
        "options": [
          "Use a logpoint to record expression values without pausing customer sessions.",
          "Use a watch expression to record collected historical values during uninterrupted execution.",
          "Use a conditional breakpoint to print selected values while continuing normal execution.",
          "Use a line breakpoint to collect selected values without interrupting normal execution."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-network-l3-s1-q03",
      "topicId": "dbg-network",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — library: Network > reproduce renewals > export sanitized HAR.\nimport console from 'node:console';\nconst folioHar = { exportMode: 'sanitized', log: { entries: [\n  { request: { url: 'https://catalog.test/api/loans', method: 'GET', headers: [] } },\n  { request: { url: 'https://catalog.test/api/renew', method: 'POST', headers: [\n    { name: 'Content-Type', value: 'application/json' }\n  ] } },\n  { request: { url: 'https://catalog.test/style.css', method: 'GET', headers: [] } },\n  { request: { url: 'https://catalog.test/api/renew', method: 'OPTIONS', headers: [] } }\n] } };\n// Audits exported non-OPTIONS API entries; cannot infer stripped wire headers.\nfunction auditFolio(har) {\n  return har.log.entries.filter(({ request: r }) =>\n    new URL(r.url).pathname.startsWith('/api/') && r.method !== 'OPTIONS' &&\n    !r.headers.some(h => h.name.toLowerCase() === 'authorization')\n  ).map(({ request: r }) => `${r.method} ${new URL(r.url).pathname}`);\n}\nconsole.log(auditFolio(folioHar).join('\\n'));",
      "partA": {
        "ask": "A library script treats this export as proof that authenticated requests omitted a header. What does `auditFolio(folioHar)` actually print? Give two lines in export order.",
        "accepted": [
          "GET /api/loans\nPOST /api/renew"
        ]
      },
      "partB": {
        "ask": "Why is the library script’s conclusion about what went over the wire unreliable?",
        "options": [
          "A successful API response supplies evidence that a bearer credential was sent.",
          "A request body supplies the authentication data missing from the header list.",
          "An exported request method supplies the expected authentication policy for that endpoint.",
          "A sanitized HAR export can omit sensitive headers that were present on the request."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `auditFolio` processes `folioHar` and why its report does not establish an authentication failure.",
        "keyPoints": [
          "`auditFolio` keeps API paths and excludes `OPTIONS`.",
          "The two retained entries lack an exported `Authorization` header.",
          "`folioHar` is sanitized, so missing sensitive headers are inconclusive."
        ],
        "modelAnswer": "`auditFolio` selects the two API requests that are not `OPTIONS`. Neither exported header list contains `Authorization`, so it reports their methods and paths. The stylesheet and preflight entry do not qualify. Because `folioHar` is sanitized, the team must inspect an appropriately protected capture or server evidence before claiming that credentials were absent."
      }
    },
    {
      "id": "dbg-react-l3-s1-q04",
      "topicId": "dbg-react",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — flower shop: a pure simulation of a single React state queue.\nimport console from 'node:console';\nconst petalSnapshot = 7;\nconst petalQueue = [\n  petalSnapshot + 1,\n  currentPetals => currentPetals + 2,\n  petalSnapshot + 1,\n  currentPetals => currentPetals * 2\n];\n// Models replacement/updater ordering in one batch; no render scheduling.\nfunction settlePetals(initial, updates) {\n  return updates.reduce((pending, update) =>\n    typeof update === 'function' ? update(pending) : update, initial);\n}\nconst petalTotal = settlePetals(petalSnapshot, petalQueue);\nconsole.log(`before=${petalSnapshot} after=${petalTotal}`);",
      "partA": {
        "ask": "A flower shop queues replacements and pure updater functions during one click. What does the simulation print? Give one line in `before=N after=N` format.",
        "accepted": [
          "before=7 after=16"
        ]
      },
      "partB": {
        "ask": "The shop next needs add, remove, undo, and reset actions with shared invariants. Which state design best centralizes those transitions?",
        "options": [
          "Store the cart in a ref because mutation provides a declarative transition history.",
          "Use a reducer because named actions centralize the related cart transition rules.",
          "Split actions across separate effects because rendering then defines their execution sequence.",
          "Use several separate counters because independent setters enforce the shared cart invariants."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-node-inspector-l3-s1-q05",
      "topicId": "dbg-node-inspector",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — parcel service: review launch arguments without launching a process.\nimport console from 'node:console';\nconst depotLaunches = [\n  { service: 'labeler', argv: ['--inspect', 'labeler.mjs'] },\n  { service: 'sorter', argv: ['--inspect-brk=0.0.0.0:9232', 'sorter.mjs'] },\n  { service: 'scanner', argv: ['--inspect=127.0.0.1:9233', 'scanner.mjs'] }\n];\n// Supports shown IPv4 inspect flags; no IPv6, hostnames, or network reachability.\nfunction inspectDepot(launch) {\n  const flag = launch.argv.find(arg => /^--inspect(?:-brk)?(?:=|$)/.test(arg));\n  const endpoint = flag.includes('=') ? flag.split('=')[1] : '127.0.0.1:9229';\n  const host = endpoint.split(':')[0];\n  return `${launch.service}:${host === '0.0.0.0' ? 'wildcard' : 'loopback'}`;\n}\nconst depotReport = depotLaunches.map(inspectDepot);\nconsole.log(depotReport.join('\\n'));",
      "partA": {
        "ask": "A parcel service accidentally broadened a debug listener during deployment. What does `depotReport` print? Give the three lines in launch order.",
        "accepted": [
          "labeler:loopback\nsorter:wildcard\nscanner:loopback"
        ]
      },
      "partB": {
        "ask": "The service also misses a failure during module startup. Which launch change lets a debugger investigate before user code begins?",
        "options": [
          "Use `--inspect-wait` to stop at the failing line after a client attaches.",
          "Use `--inspect-brk` to pause before user code starts for startup inspection.",
          "Use `--inspect-port` to enable debugging and stop before startup executes.",
          "Use `--inspect` to pause before startup without needing a line breakpoint."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-express-l3-s1-q06",
      "topicId": "dbg-express",
      "set": 1,
      "environment": "node",
      "code": "// .cjs — museum booking API; actual Express 5 rejection handling.\nconst express = require('express');\nconst supertest = require('supertest');\nconst galleryApp = express();\nconst galleryTrace = [];\ngalleryApp.use(express.json());\ngalleryApp.post('/hold', async function reserveGallery(req, res) {\n  galleryTrace.push(`seats=${req.body.seats}`);\n  await Promise.resolve();\n  throw new Error('capacity');\n});\ngalleryApp.use(function galleryFallback(req, res, next) {\n  galleryTrace.push('fallback');\n  res.status(404).send('missing');\n});\ngalleryApp.use(function galleryFailure(err, req, res, next) {\n  galleryTrace.push(`error=${err.message}`);\n  res.status(409).json({ held: false });\n});\n// Exercises JSON parsing and promise rejection; no external server or retries.\nasync function probeGallery() {\n  const reply = await supertest(galleryApp).post('/hold').send({ seats: 3 });\n  return `${galleryTrace.join('|')}\\n${reply.status} ${reply.body.held}`;\n}\nprobeGallery().then(report => console.log(report)).catch(err => { throw err; });",
      "partA": {
        "ask": "A museum route rejects after an asynchronous boundary. What does `probeGallery` print? Give the trace line followed by the status/body line.",
        "accepted": [
          "seats=3|error=capacity\n409 false"
        ]
      },
      "partB": {
        "ask": "For this API, what should an error handler do if a streaming response has already sent its headers?",
        "options": [
          "Set a replacement status with `res.status(500)` so the client sees a corrected response.",
          "Send a JSON error with `res.json(err)` so the existing stream becomes structured data.",
          "Pass the error onward with `next(err)` so Express can handle the started response.",
          "Restart the response with `res.send()` so earlier chunks are replaced with the error."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `probeGallery` produces its output, including the parser and middleware path.",
        "keyPoints": [
          "`express.json()` supplies the parsed body to `reserveGallery`.",
          "`reserveGallery` records the seats, then rejects with `capacity`.",
          "Express 5 skips `galleryFallback` and invokes `galleryFailure`.",
          "`probeGallery` reports status 409 and `held` as false."
        ],
        "modelAnswer": "`probeGallery` sends a JSON booking, which `express.json()` parses before `reserveGallery` reads it. The route records the seat count and then throws after its await. Express 5 forwards the rejected promise to `galleryFailure`, skipping `galleryFallback`. The error handler records the message and returns the response that the helper summarizes."
      }
    },
    {
      "id": "dbg-api-tools-l3-s1-q07",
      "topicId": "dbg-api-tools",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — observatory: fixed Postman-style collection/environment variables.\nimport console from 'node:console';\nconst orbitCollection = { orbitHost: 'https://staging-orbit.test', orbitKey: 'fake-stage' };\nconst orbitEnvironment = { orbitHost: 'https://preview-orbit.test', orbitKey: '' };\nconst orbitTemplate = '{{orbitHost}}/passes?key={{orbitKey}}';\n// Supports defined string variables at two scopes; no scripts or dynamic values.\nfunction expandOrbit(template, collection, environment) {\n  const variables = { ...collection, ...environment };\n  return template.replace(/\\{\\{(\\w+)\\}\\}/g, (whole, name) =>\n    Object.hasOwn(variables, name) ? variables[name] : whole);\n}\nconst orbitRequest = expandOrbit(orbitTemplate, orbitCollection, orbitEnvironment);\nconst orbitUrl = new URL(orbitRequest);\nconsole.log(`${orbitUrl.host}${orbitUrl.pathname}`);\nconsole.log(`keyLength=${orbitUrl.searchParams.get('key').length}`);",
      "partA": {
        "ask": "An observatory smoke test uses the selected environment, where a fake key was cleared. What does this print? Give the host/path line and the key-length line.",
        "accepted": [
          "preview-orbit.test/passes\nkeyLength=0"
        ]
      },
      "partB": {
        "ask": "The test design puts a credential in the query string. Which review finding applies even after the missing value is repaired?",
        "options": [
          "Query credentials can enter access logs; use an auth header and redact sensitive logs.",
          "URL encoding protects credentials because encoded query values resist disclosure in access logs.",
          "TLS excludes queries from gateway access logs because they are encrypted in transit.",
          "Request templates hide inserted keys because original placeholders remain visible in request logs."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-database-l3-s1-q08",
      "topicId": "dbg-database",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — aquarium inventory: fixed explain summaries for equivalent results.\nimport console from 'node:console';\nconst reefPlans = [\n  { label: 'baseline', winningPlan: { stage: 'COLLSCAN' },\n    executionStats: { nReturned: 6, totalDocsExamined: 9000, totalKeysExamined: 0 } },\n  { label: 'indexed', winningPlan: { stage: 'FETCH', inputStage: { stage: 'IXSCAN' } },\n    executionStats: { nReturned: 6, totalDocsExamined: 9, totalKeysExamined: 9 } }\n];\n// Reads recorded counts and a single-child stage chain; no cost prediction.\nfunction summarizeReef(plan) {\n  const stages = [];\n  for (let node = plan.winningPlan; node; node = node.inputStage) stages.push(node.stage);\n  const stats = plan.executionStats;\n  return `${plan.label}:${stages.join('>')}:extraDocs=${stats.totalDocsExamined - stats.nReturned}`;\n}\nconsole.log(reefPlans.map(summarizeReef).join('\\n'));",
      "partA": {
        "ask": "An aquarium tests a candidate inventory index on a fixed dataset. What does the explain-summary helper print? Give two lines in plan order.",
        "accepted": [
          "baseline:COLLSCAN:extraDocs=8994\nindexed:FETCH>IXSCAN:extraDocs=3"
        ]
      },
      "partB": {
        "ask": "The endpoint combines equality filters with a sort, and writes are frequent. Which approach best supports choosing a production index?",
        "options": [
          "Index the separate fields and infer combined sort performance from their field counts.",
          "Cache the explain summary and infer long-term query speed from its returned rows.",
          "Index the projected fields and infer filter efficiency from a smaller response size.",
          "Compare a matching compound index with representative reads and write overhead."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-async-l3-s1-q09",
      "topicId": "dbg-async",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — ferry manifest worker: intentional dropped promise, fake failure.\nimport console from 'node:console';\nimport process from 'node:process';\nconst harborEvents = [];\n// Observes one unhandled rejection; no timers, recovery policy, or crash simulation.\nfunction observeHarbor(reason) {\n  harborEvents.push(`unhandled:${reason.message}`);\n  console.log(harborEvents.join('|'));\n}\nprocess.once('unhandledRejection', observeHarbor);\nasync function syncHarbor() {\n  await Promise.resolve();\n  throw new Error('manifest unavailable');\n}\nfunction queueHarbor() {\n  try {\n    syncHarbor();\n    harborEvents.push('queued');\n  } catch {\n    harborEvents.push('caught');\n  }\n}\nqueueHarbor();",
      "partA": {
        "ask": "A ferry worker expects its synchronous `try`/`catch` to handle a manifest failure. What does the installed observer print? Give one pipe-separated line.",
        "accepted": [
          "queued|unhandled:manifest unavailable"
        ]
      },
      "partB": {
        "ask": "Which production change gives the caller a useful place to handle this worker’s operation failure?",
        "options": [
          "Await `syncHarbor()` inside an async `try` block and handle the rejected operation.",
          "Wrap the invocation in a second synchronous `try` block before reporting success.",
          "Move the invocation into a timer callback before recording the operation as queued.",
          "Add a success callback to `syncHarbor()` before returning the invocation result."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `queueHarbor` reaches the observer instead of its `catch`, and why this file continues.",
        "keyPoints": [
          "`syncHarbor` returns a promise that `queueHarbor` drops.",
          "`queued` is recorded before the asynchronous throw.",
          "The synchronous `catch` does not handle the later promise rejection.",
          "`observeHarbor` is an installed `unhandledRejection` listener and does not throw."
        ],
        "modelAnswer": "`queueHarbor` calls `syncHarbor` without awaiting or handling its promise. It records `queued` while the async function is suspended. The later throw rejects that promise, so the synchronous `catch` does not run. Node invokes the installed `observeHarbor` listener, which prints the accumulated events without throwing or terminating the process."
      }
    },
    {
      "id": "dbg-sourcemaps-l3-s1-q10",
      "topicId": "dbg-sourcemaps",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — pottery storefront: Sources > open bundle > inspect mapped frame.\nimport console from 'node:console';\nconst kilnDecoded = [\n  { generated: [1, 0], source: 'src/cart.ts', original: [12, 0] },\n  { generated: [1, 8], source: 'src/discount.ts', original: [31, 2] },\n  { generated: [1, 19], source: 'src/cart.ts', original: [17, 4] },\n  { generated: [2, 0], source: 'src/checkout.ts', original: [44, 1] }\n];\nconst kilnFrames = [{ line: 1, stackColumn: 19 }, { line: 2, stackColumn: 1 }];\n// Decoded, sorted segments: lines 1-based, columns 0-based; no VLQ or URL loading.\n// Uses the greatest mapped column not past the query; no original-column interpolation.\nfunction locateKiln(frame) {\n  const column = frame.stackColumn - 1;\n  const candidates = kilnDecoded.filter(segment =>\n    segment.generated[0] === frame.line && segment.generated[1] <= column);\n  const hit = candidates.at(-1);\n  return `${hit.source}:${hit.original[0]}:${hit.original[1] + 1}`;\n}\nconsole.log(kilnFrames.map(locateKiln).join('\\n'));",
      "partA": {
        "ask": "The pottery team reads one-based stack columns against decoded mapping columns. What does `locateKiln` print for the two frames? Give `file:line:column` lines, with output columns one-based.",
        "accepted": [
          "src/discount.ts:31:3\nsrc/checkout.ts:44:2"
        ]
      },
      "partB": {
        "ask": "A release uploads source maps privately and omits the bundle’s map reference. What else should the team review to keep embedded source off the public site?",
        "options": [
          "Check minifier settings because shorter identifiers encrypt the embedded source text.",
          "Check deployed assets because an unreferenced map URL can still serve embedded source.",
          "Check cache lifetimes because expired map responses prevent later source retrieval.",
          "Check map filenames because a different suffix restricts access to embedded source."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-logs-l3-s1-q11",
      "topicId": "dbg-logs",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — bicycle repairs: interleaved JSON lines from two accepted jobs.\nimport console from 'node:console';\nconst spokeLines = [\n  { requestId: 'repair-31', step: 'accept', level: 'info' },\n  { requestId: 'repair-32', step: 'accept', level: 'info' },\n  { requestId: 'repair-31', step: 'charge', level: 'error', code: 'DECLINED' },\n  { requestId: 'repair-32', step: 'charge', level: 'info' },\n  { requestId: 'repair-31', step: 'respond', level: 'info' },\n  { requestId: 'repair-32', step: 'respond', level: 'info' }\n].map(entry => JSON.stringify(entry)).join('\\n');\n// Filters valid JSON lines by exact request ID; no distributed or timestamp ordering.\nfunction traceSpoke(text, requestId) {\n  const entries = text.split('\\n').map(line => JSON.parse(line));\n  const related = entries.filter(entry => entry.requestId === requestId);\n  const failed = related.find(entry => entry.level === 'error');\n  return `${related.map(entry => entry.step).join('>')}\\nfailure=${failed.step}:${failed.code}`;\n}\nconsole.log(traceSpoke(spokeLines, 'repair-31'));",
      "partA": {
        "ask": "A repair dashboard marks a job healthy because its final log is informational. What does `traceSpoke` print for the affected job? Give the path line and failure line.",
        "accepted": [
          "accept>charge>respond\nfailure=charge:DECLINED"
        ]
      },
      "partB": {
        "ask": "Which dashboard change addresses the misleading health result while preserving diagnostic detail?",
        "options": [
          "Group by worker process and use the latest severity as the request outcome.",
          "Sort by severity and use the earliest information event as the request outcome.",
          "Count the response events and use the response count as the request outcome.",
          "Record an explicit outcome and retain correlated failure events for diagnosis."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-cors-auth-l3-s1-q12",
      "topicId": "dbg-cors-auth",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — cinema: fixed credentialed GET responses; no request is sent.\nimport console from 'node:console';\nconst marqueeOrigin = 'https://booking.cinema.test';\nconst marqueeReplies = [\n  { tag: 'public', origin: '*', credentials: 'true', status: 200 },\n  { tag: 'private', origin: marqueeOrigin, credentials: 'true', status: 200 },\n  { tag: 'preview', origin: 'https://preview.cinema.test', credentials: 'true', status: 200 }\n];\n// Models CORS read access with credentials=include; no redirects or cookie policies.\n// These GETs have no custom request headers; preflight is outside this model.\nfunction readMarquee(reply) {\n  const readable = reply.origin === marqueeOrigin && reply.credentials === 'true';\n  return `${reply.tag}:${reply.status}:${readable ? 'readable' : 'blocked'}`;\n}\nconsole.log(marqueeReplies.map(readMarquee).join('\\n'));",
      "partA": {
        "ask": "A cinema sees HTTP 200 in Network but its credentialed frontend cannot read some responses. What does `readMarquee` print? Give three lines in reply order.",
        "accepted": [
          "public:200:blocked\nprivate:200:readable\npreview:200:blocked"
        ]
      },
      "partB": {
        "ask": "The team varies its allowed-origin response by the incoming origin. Which additional cache review is appropriate?",
        "options": [
          "Set `Vary: Cookie` because credentialed caching partitions responses by requesting origin.",
          "Set `Vary: Host` because destination hosts identify the frontend that initiated requests.",
          "Set `Vary: Origin` so caches distinguish responses for different requesting origins.",
          "Set `Vary: Referer` so a missing referrer supplies a shared allowed-origin response."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `readMarquee` reports different access results despite the three successful HTTP statuses.",
        "keyPoints": [
          "`readMarquee` models responses to a request with credentials included.",
          "The wildcard response fails the origin check for credentialed access.",
          "The exact origin and credential permission make the private response readable.",
          "A successful HTTP status does not guarantee browser JavaScript read access."
        ],
        "modelAnswer": "`readMarquee` checks browser read permission separately from the recorded status. The public response uses a wildcard, which does not authorize credentialed access. The private response matches `marqueeOrigin` and permits credentials, while the preview response names a different origin. Consequently the three HTTP successes yield just one readable response in this limited model."
      }
    },
    {
      "id": "dbg-application-l3-s1-q13",
      "topicId": "dbg-application",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — tailoring studio: Application > Local Storage > inspect draft values.\nimport console from 'node:console';\nconst stitchStorage = new Map([\n  ['draft:coat', 'null'],\n  ['draft:hem', '{\"length\":0}']\n]);\n// Models string-valued Storage.getItem and missing null; no quota or browser events.\nfunction readStitch(key) {\n  const raw = stitchStorage.has(key) ? stitchStorage.get(key) : null;\n  if (raw === null) return `${key}:missing`;\n  const parsed = JSON.parse(raw);\n  return `${key}:${parsed === null ? 'stored-null' : `length=${parsed.length}`}`;\n}\nconst stitchKeys = ['draft:coat', 'draft:sleeve', 'draft:hem'];\nconsole.log(stitchKeys.map(readStitch).join('\\n'));",
      "partA": {
        "ask": "A tailoring studio distinguishes an absent draft from a deliberately stored empty selection. What does `readStitch` print? Give the three lines in key order.",
        "accepted": [
          "draft:coat:stored-null\ndraft:sleeve:missing\ndraft:hem:length=0"
        ]
      },
      "partB": {
        "ask": "The studio now wants independent drafts in separately opened tabs, surviving reloads and ending with the tab’s page session. Which storage choice fits?",
        "options": [
          "Use a JavaScript module variable because its data survives document reloads within a tab.",
          "Use an origin-scoped local storage key because it separates writes from different tabs.",
          "Use session storage because it scopes draft changes to the tab’s origin and page session.",
          "Use a session cookie because it separates drafts according to the tab that created them."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-env-l3-s1-q14",
      "topicId": "dbg-env",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — greenhouse deploy: fixed environment snapshot, not host process.env.\nimport console from 'node:console';\nconst sproutEnv = {\n  SPROUT_QUEUE: '',\n  SPROUT_RETRIES: '0',\n  SPROUT_DRY_RUN: 'false',\n  SPROUT_ZONE: '   '\n};\nconst sproutRequired = ['SPROUT_QUEUE', 'SPROUT_RETRIES', 'SPROUT_DRY_RUN', 'SPROUT_ZONE', 'SPROUT_HOST'];\n// Compares two explicit validation policies on strings; no dotenv loading or coercion.\nfunction checkSprout(names, environment) {\n  const absent = names.filter(name => environment[name] === undefined);\n  const blank = names.filter(name => environment[name] === undefined || environment[name].trim() === '');\n  return `absent=${absent.join(',')}\\nblank=${blank.join(',')}`;\n}\nconsole.log(checkSprout(sproutRequired, sproutEnv));",
      "partA": {
        "ask": "A greenhouse deployment accepts variables that exist but cannot configure the required endpoint. What does `checkSprout` print? Give both comma-list lines in the supplied name order.",
        "accepted": [
          "absent=SPROUT_HOST\nblank=SPROUT_QUEUE,SPROUT_ZONE,SPROUT_HOST"
        ]
      },
      "partB": {
        "ask": "The worker also enables dry-run mode with `Boolean(sproutEnv.SPROUT_DRY_RUN)`. Which fix addresses that separate configuration bug?",
        "options": [
          "Apply double negation to the value before assigning the dry-run configuration flag.",
          "Convert the value through a string constructor before checking the configuration flag.",
          "Provide a default through logical OR before converting the dry-run configuration flag.",
          "Parse permitted boolean strings explicitly and reject unsupported configuration values."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-tests-l3-s1-q15",
      "topicId": "dbg-tests",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — weather station: fixed top-level test listing for a focused reproduction.\nimport console from 'node:console';\nconst anemometerCases = [\n  { name: 'sensor caches gusts', skip: false },\n  { name: 'sensor caches rain', skip: true },\n  { name: 'sensor clears cache', skip: false },\n  { name: 'sensor caches hail', skip: false },\n  { name: 'archive caches gusts', skip: false }\n];\nconst anemometerInclude = /^sensor caches /;\nconst anemometerExclude = /hail$/;\n// Models flat name filters and explicit skip; no suites, hooks, or test execution.\nfunction planAnemometer(cases) {\n  return cases.filter(entry => anemometerInclude.test(entry.name))\n    .map(entry => `${entry.name}:${entry.skip || anemometerExclude.test(entry.name) ? 'skip' : 'run'}`);\n}\nconsole.log(planAnemometer(anemometerCases).join('\\n'));",
      "partA": {
        "ask": "A weather station combines a name filter, a skip filter, and an explicitly skipped test to isolate a flaky case. What does `planAnemometer` print? Give the three lines in listing order.",
        "accepted": [
          "sensor caches gusts:run\nsensor caches rain:skip\nsensor caches hail:skip"
        ]
      },
      "partB": {
        "ask": "A matching test reads the real clock to choose a cache-expiry boundary. Which change best makes that reproduction repeatable?",
        "options": [
          "Inject a fixed clock so the test directly controls the cache-expiry boundary without waiting.",
          "Increase the timeout because more time separates assertions from the cache-expiry boundaries.",
          "Retry the assertion because repeated attempts provide a stable cache-expiry boundary for checks.",
          "Disable concurrency because sequential execution fixes the wall-clock boundary for cache expiry."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `planAnemometer` combines its filters and why the reported plan does not itself remove time-related flakiness.",
        "keyPoints": [
          "`anemometerInclude` retains three sensor cache cases in order.",
          "The explicit skip excludes rain and `anemometerExclude` excludes hail.",
          "The gust case is reported as run.",
          "Name selection does not control the real clock used by the test."
        ],
        "modelAnswer": "`planAnemometer` first retains names matching `anemometerInclude`. It marks the rain case skipped because of its flag and the hail case skipped because it matches `anemometerExclude`. The gust case remains runnable, and the helper preserves the listing order. This selection does not control clock values inside that test, so a fixed clock is still needed for a repeatable expiry boundary."
      }
    },
    {
      "id": "dbg-method-l3-s2-q01",
      "topicId": "dbg-method",
      "set": 2,
      "environment": "node",
      "code": "// ESM: bakery invoice regression fixture.\nimport assert from 'node:assert/strict';\nconst invoiceFixture = { items: [125, 275], delivery: 40, coupon: 50 };\nconst invoiceExpected = ['subtotal=400', 'discounted=350', 'total=390'];\nfunction invoiceActual(input) {\n  const subtotal = input.items.reduce((sum, price) => sum + price, 0);\n  return [`subtotal=${subtotal}`, `discounted=${subtotal - input.coupon}`,\n    `total=${subtotal + input.delivery}`];\n}\n// Compare ordered fixture lines exactly; no diagnosis of the underlying code.\nfunction firstInvoiceDifference(expected, actual) {\n  const index = expected.findIndex((line, i) => line !== actual[i]);\n  return index < 0 ? 'match' : `line=${index + 1} expected:${expected[index]} actual:${actual[index]}`;\n}\nassert.equal(invoiceExpected.length, invoiceActual(invoiceFixture).length);\nconsole.log(firstInvoiceDifference(invoiceExpected, invoiceActual(invoiceFixture)));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "line=3 expected:total=390 actual:total=440"
        ]
      },
      "partB": {
        "ask": "After reproducing the bakery failure, what makes a hypothesis useful for debugging?",
        "options": [
          "It proposes a broad rewrite whose success can be judged after deployment.",
          "It records the visible symptom as the explanation to share with reviewers.",
          "It predicts a specific observation that a focused experiment can disprove.",
          "It selects a recent dependency update as the cause before collecting runtime data."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-console-l3-s2-q02",
      "topicId": "dbg-console",
      "set": 2,
      "environment": "node",
      "code": "// ESM: ticket desk diagnostic captured by a CI log collector.\nimport { Console } from 'node:console';\nimport { Writable } from 'node:stream';\nconst ticketChunks = [];\nconst ticketSink = new Writable({\n  write(chunk, encoding, done) { ticketChunks.push(chunk.toString()); done(); }\n});\nconst ticketLogger = new Console({ stdout: ticketSink, stderr: ticketSink, colorMode: false });\nconst ticketAttempt = { phase: 'queued', tries: 1 };\n// Native Console formats this plain object at the call; no browser live view.\nfunction captureTicket() {\n  ticketLogger.log(ticketAttempt);\n  ticketAttempt.phase = 'sent';\n  ticketAttempt.tries += 1;\n  return ticketChunks.join('').trim();\n}\nconsole.log(captureTicket());",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "{ phase: 'queued', tries: 1 }"
        ]
      },
      "partB": {
        "ask": "The ticket log has no entry after transmission. Which review finding addresses that gap?",
        "options": [
          "Add a completion event carrying the outcome and a correlation identifier.",
          "Use a deeper inspection setting to recover changes after the earlier call.",
          "Switch the diagnostic to standard error to collect later object mutations.",
          "Keep the mutable object in a module variable to update the stored log text."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-sources-l3-s2-q03",
      "topicId": "dbg-sources",
      "set": 2,
      "environment": "node",
      "code": "// ESM: library checkout pauses captured from Sources.\nimport { strictEqual } from 'node:assert';\n// DevTools: pause in checkout, add the expression in Watch, then step.\nconst checkoutPauses = [\n  { label: 'reserved', stock: 8, reserved: 3, requested: 4 },\n  { label: 'adjusted', stock: 8, reserved: 5, requested: 4 }\n];\n// One pure Watch expression on supplied in-scope values; no scope lookup or eval.\nfunction checkoutWatch(snapshot) {\n  const free = snapshot.stock - snapshot.reserved;\n  return `${snapshot.label}:free=${free},canFulfil=${free >= snapshot.requested}`;\n}\nstrictEqual(checkoutPauses.length, 2);\nfor (const snapshot of checkoutPauses) console.log(checkoutWatch(snapshot));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "reserved:free=5,canFulfil=true\nadjusted:free=3,canFulfil=false"
        ]
      },
      "partB": {
        "ask": "The library needs production evidence across many checkouts without pausing requests. Which approach fits?",
        "options": [
          "Keep a debugger attached and pause live checkouts to record values by hand.",
          "Store screenshots of local Watch values as the shared production history.",
          "Replay a single local checkout and use its values for production diagnosis.",
          "Emit structured events with request context and redact sensitive fields."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `checkoutWatch` evaluates the two pauses and how you would inspect the expression in Sources.",
        "keyPoints": [
          "`checkoutWatch` subtracts `reserved` from `stock`.",
          "`free` is 5 at the first pause and 3 at the second.",
          "`requested` is 4, so the comparisons differ.",
          "Add the expression in Watch and step to refresh values."
        ],
        "modelAnswer": "`checkoutWatch` evaluates the same expression against two fixed snapshots. Subtracting `reserved` from `stock` gives 5 and then 3. Comparing those values with `requested` gives true and then false. In Sources, pause in the relevant scope, add the expression in Watch, and step to see it refresh."
      }
    },
    {
      "id": "dbg-elements-l3-s2-q04",
      "topicId": "dbg-elements",
      "set": 2,
      "environment": "node",
      "code": "// ESM: museum booking panel overflows after a CSS change.\nimport { strictEqual } from 'node:assert';\n// DevTools: select the panel in Elements and inspect its computed box model.\nconst galleryPanel = {\n  width: 360, boxSizing: 'border-box', paddingLeft: 20,\n  paddingRight: 28, borderLeft: 2, borderRight: 2\n};\nconst galleryChild = { width: 320, marginLeft: 0, marginRight: 0 };\n// Fixed horizontal pixel sizes, no scrollbar/min-width/flex/grid constraints.\nfunction galleryFit(parent, child) {\n  const edges = parent.paddingLeft + parent.paddingRight + parent.borderLeft + parent.borderRight;\n  const content = parent.boxSizing === 'border-box' ? Math.max(0, parent.width - edges) : parent.width;\n  const needed = child.width + child.marginLeft + child.marginRight;\n  return `content=${content} overflow=${Math.max(0, needed - content)}`;\n}\nstrictEqual(galleryPanel.boxSizing, 'border-box');\nconsole.log(galleryFit(galleryPanel, galleryChild));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "content=308 overflow=12"
        ]
      },
      "partB": {
        "ask": "Which Elements workflow helps trace the declaration that supplied `galleryPanel`'s computed `width`?",
        "options": [
          "Use the Network response preview and compare the transferred HTML bytes.",
          "Expand `width` in Computed and follow its declaration link into the stylesheet.",
          "Use the Sources call stack and select the most recent JavaScript caller.",
          "Record the Performance timeline and compare the number of layout events."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-react-l3-s2-q05",
      "topicId": "dbg-react",
      "set": 2,
      "environment": "node",
      "code": "// ESM: orchard packing rows retain an operator's local draft.\nimport { strictEqual } from 'node:assert';\nconst orchardBefore = [{ id: 'pear', draft: 'fragile' }, { id: 'plum', draft: 'rush' }];\nconst orchardAfter = [{ id: 'plum' }];\n// Same row component and parent, existing keys only; no effects or concurrent rendering.\nfunction orchardRows(useId) {\n  const states = new Map(orchardBefore.map((row, i) => [useId ? row.id : i, row.draft]));\n  return orchardAfter.map((row, i) => {\n    const key = useId ? row.id : i;\n    return `${row.id}:${states.get(key)}`;\n  }).join(',');\n}\nstrictEqual(orchardAfter.length, 1);\nconsole.log('index=' + orchardRows(false));\nconsole.log('id=' + orchardRows(true));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "index=plum:fragile\nid=plum:rush"
        ]
      },
      "partB": {
        "ask": "A separate packing row copies a prop into initial state, but later prop edits are absent. Which diagnosis fits?",
        "options": [
          "A parent render supplies the initial state again after a later prop update.",
          "A stable row identifier prevents the parent from supplying changed props.",
          "The state initializer seeds local state; later props need an explicit policy.",
          "The memoization boundary converts changed props into an asynchronous effect."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-node-inspector-l3-s2-q06",
      "topicId": "dbg-node-inspector",
      "set": 2,
      "environment": "node",
      "code": "// ESM: freight worker loads a rate fixture relative to the debugger cwd.\nimport { posix as freightPath } from 'node:path';\nconst freightLaunch = {\n  type: 'node', request: 'launch', program: '/repo/worker/main.js',\n  cwd: '/repo', env: { RATE_FILE: './fixtures/rates.json', MODE: 'sandbox' },\n  skipFiles: ['<node_internals>/**']\n};\nconst freightFiles = new Map([\n  ['/repo/fixtures/rates.json', 9],\n  ['/repo/worker/fixtures/rates.json', 6]\n]);\n// Resolved absolute POSIX cwd and explicit env; no substitution, envFile or debugger launch.\nfunction freightProbe(config) {\n  const file = freightPath.resolve(config.cwd, config.env.RATE_FILE);\n  return `${config.env.MODE}:${file}:rate=${freightFiles.get(file)}`;\n}\nconsole.log(freightProbe(freightLaunch));\nconsole.log(freightProbe({ ...freightLaunch, cwd: '/repo/worker' }));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "sandbox:/repo/fixtures/rates.json:rate=9\nsandbox:/repo/worker/fixtures/rates.json:rate=6"
        ]
      },
      "partB": {
        "ask": "The freight team wants to skip Node internals when stepping. What does `skipFiles` provide?",
        "options": [
          "It filters matching source paths from the files packaged for deployment.",
          "It removes matching module imports before the runtime loads the whole program.",
          "It restricts matching file access through the worker process permissions.",
          "It guides debugger stepping past matching scripts while the code still runs."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `freightProbe` reports different rates and how to repair the launch configuration for the worker fixture.",
        "keyPoints": [
          "`program` and `cwd` are separate launch settings.",
          "`RATE_FILE` is resolved relative to `cwd`.",
          "The two resolved paths select 9 and 6 in `freightFiles`.",
          "Set `cwd` to `/repo/worker` for the intended fixture."
        ],
        "modelAnswer": "`freightProbe` resolves `RATE_FILE` using the supplied `cwd`. The first path selects the repository fixture with rate 9, and the changed working directory selects the worker fixture with rate 6. Setting `program` to the worker entry point does not set its working directory. Set `cwd` to `/repo/worker` when the worker fixture is intended."
      }
    },
    {
      "id": "dbg-express-l3-s2-q07",
      "topicId": "dbg-express",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS: hotel booking endpoint on Express 5.\nconst express = require('express');\nconst request = require('supertest');\nconst hotelApp = express();\nhotelApp.post('/reserve', (req, res) => {\n  res.status(200).json({ received: req.body === undefined ? 'missing' : req.body.rooms });\n});\nhotelApp.use(express.json());\n// Real middleware order, sequential local requests; no remote service or fixed port.\nasync function hotelProbe() {\n  const first = await request(hotelApp).post('/reserve').send({ rooms: 2 });\n  const repaired = express();\n  repaired.use(express.json());\n  repaired.post('/reserve', (req, res) => res.json({ received: req.body.rooms }));\n  const second = await request(repaired).post('/reserve').send({ rooms: 2 });\n  return [first, second].map(reply => `${reply.status}:${reply.body.received}`).join('\\n');\n}\nhotelProbe().then(result => console.log(result));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "200:missing\n200:2"
        ]
      },
      "partB": {
        "ask": "A separate async hotel route throws before sending its response. How does Express 5 handle the rejection?",
        "options": [
          "It forwards the rejected route promise into the error middleware chain.",
          "It treats the rejected route promise as a successful empty response body.",
          "It invokes the same route again with the rejection stored in request data.",
          "It converts the rejected route promise into a redirect to the route path."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-database-l3-s2-q08",
      "topicId": "dbg-database",
      "set": 2,
      "environment": "node",
      "code": "// ESM: cinema session lookup index proposal for MongoDB.\nimport { strictEqual } from 'node:assert';\nconst cinemaQuery = {\n  equality: { venue: 'east', language: 'fr' },\n  sort: [['startsAt', 1]], range: [['price', 1]]\n};\n// ESR proposal for scalar equality, one sort and one range; no cost/planner simulation.\nfunction cinemaIndex(query) {\n  const equalities = Object.keys(query.equality).sort().map(field => [field, 1]);\n  return [...equalities, ...query.sort, ...query.range]\n    .map(([field, direction]) => `${field}:${direction}`).join(',');\n}\nstrictEqual(cinemaQuery.sort.length, 1);\nconsole.log(cinemaIndex(cinemaQuery));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "language:1,venue:1,startsAt:1,price:1"
        ]
      },
      "partB": {
        "ask": "Cinema has a very selective `price` range and can tolerate sorting few results. Which alternative deserves measurement?",
        "options": [
          "Remove the range key so the proposed index can estimate a lower total write cost.",
          "Try equality-range-sort so fewer scanned keys may offset an explicit sort.",
          "Use separate indexes for the sort keys so their orders combine on reads.",
          "Prefer a collection scan so matching rows arrive in the requested order."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-async-l3-s2-q09",
      "topicId": "dbg-async",
      "set": 2,
      "environment": "node",
      "code": "// ESM: parcel checksum job accidentally blocks request progress.\nimport { setTimeout as parcelDelay } from 'node:timers/promises';\nlet parcelTicks = 0;\nconst parcelTimer = parcelDelay(0).then(() => { parcelTicks += 1; });\n// Actual run-to-completion and one awaited timer; no elapsed-time measurement.\nasync function parcelChecksum() {\n  let checksum = 0;\n  for (const byte of [7, 11, 13]) {\n    checksum += byte;\n  }\n  const beforeYield = parcelTicks;\n  await parcelTimer;\n  return `checksum=${checksum} before=${beforeYield} after=${parcelTicks}`;\n}\nconsole.log(await parcelChecksum());",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "checksum=31 before=0 after=1"
        ]
      },
      "partB": {
        "ask": "The production parcel job becomes CPU intensive and needs parallel computation. Which fix fits that need?",
        "options": [
          "Wrap the checksum loop in a promise executor to schedule it off thread.",
          "Mark the checksum function async to move its arithmetic into the I/O pool.",
          "Add a zero-delay timeout before the loop to run its arithmetic in parallel.",
          "Move checksum work into a worker thread and exchange bounded messages."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `parcelChecksum` and `parcelTimer` produce the reported counts.",
        "keyPoints": [
          "`parcelTimer` schedules work but cannot interrupt the synchronous loop.",
          "`checksum` becomes 31 before the first suspension.",
          "`beforeYield` captures 0.",
          "Awaiting `parcelTimer` permits its callback to increment `parcelTicks` to 1."
        ],
        "modelAnswer": "`parcelTimer` is scheduled before `parcelChecksum` starts its synchronous loop. Adding the three bytes produces 31 without yielding, so `beforeYield` captures 0. Awaiting `parcelTimer` suspends the function and allows its callback to increment `parcelTicks`. The resumed function therefore reports an after count of 1."
      }
    },
    {
      "id": "dbg-sourcemaps-l3-s2-q10",
      "topicId": "dbg-sourcemaps",
      "set": 2,
      "environment": "node",
      "code": "// ESM: observatory crash viewer has offline source maps.\nimport { strictEqual } from 'node:assert';\nconst orbitMap = {\n  version: 3, file: 'orbit.min.js', sources: ['orbit.ts', 'clock.ts'],\n  sourcesContent: ['export const altitude = 42;', null],\n  names: ['altitude'], mappings: 'AAAA,MAAMA'\n};\nconst orbitDisk = { 'clock.ts': 'export const tick = 1;' };\n// Select embedded content or supplied local fallback; no VLQ decoding or fetches.\nfunction orbitSource(map, index, disk) {\n  const embedded = map.sourcesContent?.[index];\n  const text = embedded ?? disk[map.sources[index]] ?? 'unavailable';\n  return `${map.sources[index]} => ${text}`;\n}\nstrictEqual(orbitMap.version, 3);\nconsole.log(orbitSource(orbitMap, 0, {}));\nconsole.log(orbitSource(orbitMap, 1, {}));\nconsole.log(orbitSource(orbitMap, 1, orbitDisk));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "orbit.ts => export const altitude = 42;\nclock.ts => unavailable\nclock.ts => export const tick = 1;"
        ]
      },
      "partB": {
        "ask": "The crash viewer needs to translate generated positions to original positions. Which source map field supplies that mapping?",
        "options": [
          "The `file` field describes the table of original line and column positions.",
          "The `names` field provides the ordered table of generated column offsets.",
          "The `mappings` field encodes segments linking generated and original positions.",
          "The `sourceRoot` field contains the deltas between consecutive stack frames."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-logs-l3-s2-q11",
      "topicId": "dbg-logs",
      "set": 2,
      "environment": "node",
      "code": "// ESM: greenhouse irrigation requests interleave in one log stream.\nimport { strictEqual } from 'node:assert';\nconst irrigationLines = [\n  '{\"request\":\"sprout-7\",\"step\":\"validate\",\"status\":\"ok\"}',\n  '{\"request\":\"fern-8\",\"step\":\"pump\",\"status\":\"error\"}',\n  '{\"request\":\"sprout-7\",\"step\":\"quota\",\"status\":\"ok\"}',\n  '{\"request\":\"sprout-7\",\"step\":\"valve\",\"status\":\"error\"}',\n  '{\"request\":\"fern-8\",\"step\":\"respond\",\"status\":\"ok\"}',\n  '{\"request\":\"sprout-7\",\"step\":\"respond\",\"status\":\"error\"}'\n];\n// Ordered JSON lines and an exact request ID; no causal inference across services.\nfunction irrigationFailure(lines, requestId) {\n  const entries = lines.map(line => JSON.parse(line));\n  return entries.find(entry => entry.request === requestId && entry.status === 'error')?.step ?? 'none';\n}\nstrictEqual(irrigationLines.length, 6);\nconsole.log(irrigationFailure(irrigationLines, 'sprout-7'));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "valve"
        ]
      },
      "partB": {
        "ask": "The greenhouse emits an authorization header in debug logs. Which fix preserves useful diagnostics safely?",
        "options": [
          "Encode the header as base64 and include it beside the request metadata.",
          "Redact credential fields and retain request context plus outcome metadata.",
          "Move the header into a stack trace and store it with the error severity.",
          "Log a truncated bearer token and use that fragment as the request identity."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-cors-auth-l3-s2-q12",
      "topicId": "dbg-cors-auth",
      "set": 2,
      "environment": "node",
      "code": "// ESM: aquarium kiosk examines an obviously fake JWT-shaped fixture.\nimport { Buffer } from 'node:buffer';\nconst reefEncode = value => Buffer.from(JSON.stringify(value)).toString('base64url');\nconst reefToken = [reefEncode({ alg: 'HS256', typ: 'JWT' }),\n  reefEncode({ sub: 'fake-kiosk', exp: 1800, nbf: 1700 }), 'FAKE_SIGNATURE'].join('.');\nconst reefChecks = [1799, 1800];\n// Decode trusted test data and compare NumericDate seconds; no verification or clock leeway.\nfunction reefExpiry(token, nowSeconds) {\n  const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));\n  return `${payload.sub}@${nowSeconds}:${nowSeconds >= payload.exp ? 'expired' : 'not-expired'}`;\n}\nfor (const fixedSecond of reefChecks) {\n  console.log(reefExpiry(reefToken, fixedSecond));\n}",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "fake-kiosk@1799:not-expired\nfake-kiosk@1800:expired"
        ]
      },
      "partB": {
        "ask": "Before authorizing a real kiosk request, what must the server do beyond decoding a JWT payload?",
        "options": [
          "Verify the signature with a trusted key and validate the expected claims.",
          "Trust the declared algorithm and use the supplied signature as its key.",
          "Compare the payload text with the header text to establish token integrity.",
          "Read the subject from the payload and treat that identity as authenticated."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `reefExpiry` handles the fixture and why its report is insufficient for authorization.",
        "keyPoints": [
          "`reefExpiry` decodes the middle base64url segment as JSON.",
          "`exp` is a NumericDate in seconds.",
          "1799 is before `exp`, while 1800 is at the expiration boundary.",
          "`FAKE_SIGNATURE` is not verified; decoding does not authenticate claims."
        ],
        "modelAnswer": "`reefExpiry` decodes the middle segment and reads the fake subject and expiration claim. It compares fixed times in seconds with `exp`. The first time is before expiration, while the second is exactly at expiration and is rejected by the expiration check. This helper does not verify `FAKE_SIGNATURE` or validate the remaining claims, so it cannot authorize a request."
      }
    },
    {
      "id": "dbg-query-devtools-l3-s2-q13",
      "topicId": "dbg-query-devtools",
      "set": 2,
      "environment": "node",
      "code": "// ESM: pottery dashboard has one mounted, enabled TanStack Query list.\nimport { strictEqual } from 'node:assert';\n// DevTools: select the list query, mutate a pot, then inspect data and fetch state.\nconst kilnInitial = ['cup'];\n// One active query, no other refetch triggers; invalidation awaits successful refetch.\nfunction kilnScenario(invalidate) {\n  let server = [...kilnInitial];\n  let cached = [...server];\n  let fetches = 1;\n  server = [...server, 'bowl'];\n  if (invalidate) {\n    cached = [...server];\n    fetches += 1;\n  }\n  return `list=${cached.join(',')} fetches=${fetches}`;\n}\nstrictEqual(kilnInitial.length, 1);\nconsole.log(kilnScenario(false));\nconsole.log(kilnScenario(true));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "list=cup fetches=1\nlist=cup,bowl fetches=2"
        ]
      },
      "partB": {
        "ask": "The pottery dashboard adds a clay-type filter but reuses the same query key. What flaw should review flag?",
        "options": [
          "Filter values belong in mutation variables so cached lists share one entry.",
          "Changing the fetch function identity gives filtered lists separate entries.",
          "Omitting filter inputs from the key lets distinct results share a cache entry.",
          "Separate component instances give filtered lists independent cache entries."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-memory-l3-s2-q14",
      "topicId": "dbg-memory",
      "set": 2,
      "environment": "node",
      "code": "// ESM: theatre preview heap graph with fixed illustrative byte sizes.\nimport { strictEqual } from 'node:assert';\n// DevTools: take a heap snapshot, select preview, and inspect its retaining paths.\nconst stageHeap = {\n  root: { bytes: 0, refs: ['preview', 'shared'] },\n  preview: { bytes: 24, refs: ['frames', 'shared'] },\n  frames: { bytes: 800, refs: [] }, shared: { bytes: 100, refs: [] }\n};\n// Strong references in a finite graph; fixed sizes, no weak/native/debugger roots.\nfunction stageReach(blocked) {\n  const seen = new Set();\n  function visit(id) {\n    if (id === blocked || seen.has(id)) return;\n    seen.add(id); stageHeap[id].refs.forEach(visit);\n  }\n  visit('root'); return seen;\n}\nfunction stageRetained(id) {\n  const before = stageReach(null), after = stageReach(id);\n  return [...before].filter(key => !after.has(key)).reduce((sum, key) => sum + stageHeap[key].bytes, 0);\n}\nstrictEqual(stageHeap.preview.refs.length, 2);\nconsole.log(`shallow=${stageHeap.preview.bytes} retained=${stageRetained('preview')}`);",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "shallow=24 retained=824"
        ]
      },
      "partB": {
        "ask": "The theatre needs previews to release listeners when closed. Which design gives ownership a clear end?",
        "options": [
          "Return a disposal function that unregisters listeners when the preview closes.",
          "Store preview listeners in a global list to reuse them across closed previews.",
          "Hide closed previews with CSS so their listeners stop retaining data.",
          "Poll for detached previews on a timer while retaining their callbacks in a map."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-bisect-l3-s2-q15",
      "topicId": "dbg-bisect",
      "set": 2,
      "environment": "node",
      "code": "// ESM: satellite build fails when two rollout settings interact.\nimport { strictEqual } from 'node:assert';\nconst beaconSettings = ['trace', 'compress', 'legacy', 'retry', 'theme'];\nfunction beaconFails(settings) {\n  return settings.includes('compress') && settings.includes('legacy');\n}\n// Deletion reduction for this monotone fixture; not a general minimum or Git traversal.\nfunction beaconReduce(settings) {\n  let remaining = [...settings];\n  for (const setting of settings) {\n    const candidate = remaining.filter(value => value !== setting);\n    if (beaconFails(candidate)) remaining = candidate;\n  }\n  return remaining;\n}\nstrictEqual(beaconFails(beaconSettings), true);\nconst beaconMinimal = beaconReduce(beaconSettings);\nconsole.log(beaconMinimal.join('+'));\nconsole.log(beaconMinimal.map(setting => beaconFails(beaconMinimal.filter(value => value !== setting))).join(','));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one printed line per line.",
        "accepted": [
          "compress+legacy\nfalse,false"
        ]
      },
      "partB": {
        "ask": "During a separate `git bisect run`, a revision cannot build for an unrelated reason. How should the test wrapper report it?",
        "options": [
          "Exit with 0 to record a successful test and continue toward later revisions.",
          "Exit with 125 to skip the revision without classifying its target behavior.",
          "Exit with 1 to classify the revision as the source of the target regression.",
          "Exit with 128 to record the revision as an intermediate successful result."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `beaconReduce` preserves the failure and what the second printed line proves for this fixture.",
        "keyPoints": [
          "`beaconFails` requires `compress` and `legacy` together.",
          "`trace`, `retry` and `theme` can be deleted while preserving failure.",
          "Removing either remaining setting makes `beaconFails` false.",
          "The fixture has an interacting pair; testing settings in isolation misses it."
        ],
        "modelAnswer": "`beaconReduce` tries deleting settings in their original order and keeps a deletion when the failure remains. It drops `trace`, `retry` and `theme`, but keeps `compress` and `legacy` because they are required together. The second line tests deleting either member of the remaining pair and reports false for each attempt. For this fixture the pair is the smallest failing subset, so isolated setting tests would miss the interaction."
      }
    },
    {
      "id": "dbg-errors-l3-s3-q01",
      "topicId": "dbg-errors",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a bakery's payment adapter hides the useful caller.\nimport { strict as bakeryAssert } from 'node:assert';\nconst pastryStack = [\n  'Error: receipt rejected',\n  '    at wrapReceipt (/srv/node_modules/receipt-kit/index.js:8:3)',\n  '    at finalizePastry (/srv/bakery/checkout.js:47:9)',\n  '    at dispatchOrder (/srv/bakery/routes.js:19:5)',\n  '    at processTicksAndRejections (node:internal/process/task_queues:105:5)'\n].join('\\n');\n// Supports named V8 frames in this fixture; not eval or anonymous frames.\nfunction firstBakeryFrame(text) {\n  const frames = [...text.matchAll(/^\\s+at (\\S+) \\((.+):(\\d+):(\\d+)\\)$/gm)];\n  const own = frames.find(frame => !frame[2].includes('/node_modules/') && !frame[2].startsWith('node:'));\n  bakeryAssert(own);\n  return own[1] + ' ' + own[2] + ':' + own[3];\n}\nconsole.log(firstBakeryFrame(pastryStack));",
      "partA": {
        "ask": "The bakery team blamed the adapter without checking its caller. What does `firstBakeryFrame` print? Give the single output line.",
        "accepted": [
          "finalizePastry /srv/bakery/checkout.js:47"
        ]
      },
      "partB": {
        "ask": "When wrapping this failure with a higher-level message, which use of an error preserves the underlying exception for later inspection?",
        "options": [
          "Use its message as `name` to preserve the nested exception object.",
          "Copy its stack into `code` to link the nested exception object.",
          "Pass it as `cause` to preserve the original nested exception object.",
          "Reuse its constructor to retain the original nested exception object."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-console-l3-s3-q02",
      "topicId": "dbg-console",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a ticket desk uses printf-style operational logs.\nimport { format as ticketFormat } from 'node:util';\nconst deskEvent = {\n  route: '/tickets', status: '503',\n  detail: { retry: true },\n  headers: { authorization: 'Bearer FAKE-TICKET-SECRET' }\n};\n// Delegates Node format specifiers; does not model browser object previews.\nfunction ticketLine(entry) {\n  return ticketFormat('desk %s %d %j 100%%',\n    entry.route, entry.status, entry.detail);\n}\nconsole.log(ticketLine(deskEvent));",
      "partA": {
        "ask": "A ticket desk adds `deskEvent` to investigate failed sales. What does `ticketLine` print? Give one line with the exact punctuation.",
        "accepted": [
          "desk /tickets 503 {\"retry\":true} 100%"
        ]
      },
      "partB": {
        "ask": "A proposed change logs the complete `headers` object to investigate failures. Which review comment addresses the security flaw?",
        "options": [
          "Redact `authorization` before logging; bearer credentials can grant API access.",
          "Serialize the complete event as JSON; structured logs protect credential values.",
          "Send events to stderr; diagnostic streams provide sufficient credential protection.",
          "Lower the event severity to debug; filtering provides sufficient token protection."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-network-l3-s3-q03",
      "topicId": "dbg-network",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a museum exports a small Network-panel capture.\nimport { URL as museumURL } from 'node:url';\n// In DevTools: open Network, reproduce the failure, then export a HAR.\nconst exhibitHar = { log: { entries: [\n  { request: { url: 'https://museum.test/exhibits' }, response: { status: 200 } },\n  { request: { url: 'https://museum.test/audio' }, response: { status: 404 } },\n  { request: { url: 'https://museum.test/book' }, response: { status: 503 } },\n  { request: { url: 'https://museum.test/redirect' }, response: { status: 302 } }\n] } };\n// Supports HTTP status failures in this HAR subset; not transport failures.\nfunction failedExhibits(capture) {\n  return capture.log.entries.filter(row => row.response.status >= 400)\n    .map(row => new museumURL(row.request.url).pathname + ':' + row.response.status)\n    .join('|');\n}\nconsole.log(failedExhibits(exhibitHar));",
      "partA": {
        "ask": "The museum wants a quick summary before contacting its API team. What does `failedExhibits` print? Give the pipe-separated line.",
        "accepted": [
          "/audio:404|/book:503"
        ]
      },
      "partB": {
        "ask": "For a bug that happens during navigation and removes earlier request rows, which capture approach best preserves the investigation evidence?",
        "options": [
          "Disable the browser cache so request history survives the next page navigation.",
          "Filter the request table to XHR so navigation retains the filtered request rows.",
          "Export a HAR after navigating so it includes the cleared previous request rows.",
          "Enable Preserve log before navigating so request rows survive across page loads."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `failedExhibits` turns `exhibitHar` into its output and what the result cannot establish.",
        "keyPoints": [
          "Reads `exhibitHar.log.entries` in capture order.",
          "Keeps HTTP statuses of 400 or greater.",
          "Uses `museumURL` to extract paths before joining.",
          "Does not diagnose server causes or transport failures."
        ],
        "modelAnswer": "`failedExhibits` reads the captured entries in order. It keeps the audio and booking requests because their HTTP statuses are at least 400. It extracts their paths with `museumURL` and joins the path and status pairs with a pipe. The summary identifies failed responses but does not establish their server causes or cover transport failures."
      }
    },
    {
      "id": "dbg-elements-l3-s3-q04",
      "topicId": "dbg-elements",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a library shelf card overflows after a design-token change.\nimport { strict as shelfAssert } from 'node:assert';\n// In Elements: select the card and inspect Computed > box model.\nconst shelfCard = { width: 280, padding: 16, border: 2, margin: 10,\n  sizing: 'content-box' };\nconst shelfSlot = 320;\n// Supports symmetric pixel boxes; not transforms, flex sizing or min/max constraints.\nfunction shelfFootprint(box) {\n  shelfAssert(['content-box', 'border-box'].includes(box.sizing));\n  const outer = box.width + (box.sizing === 'content-box'\n    ? 2 * (box.padding + box.border) : 0);\n  return outer + 2 * box.margin;\n}\nconst shelfUsed = shelfFootprint(shelfCard);\nconsole.log('used=' + shelfUsed + ' overflow=' + Math.max(0, shelfUsed - shelfSlot));",
      "partA": {
        "ask": "The library expected a card to fit `shelfSlot`. What does this diagnostic print? Give the complete line.",
        "accepted": [
          "used=336 overflow=16"
        ]
      },
      "partB": {
        "ask": "A developer fixes the card in the Elements Styles pane, but the bug returns after reloading. Which next action makes that change part of the application?",
        "options": [
          "Copy the computed layout into a screenshot and attach it to the release.",
          "Edit the matching source stylesheet and rebuild the application for release.",
          "Save the Network request list and attach its capture to the release.",
          "Record the viewport dimensions and add the measurement to the release."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-react-l3-s3-q05",
      "topicId": "dbg-react",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a cinema retains a callback from an earlier seat-picker render.\nimport { strict as seatAssert } from 'node:assert';\n// Models separate render bindings and retained callbacks; not React scheduling.\nfunction cinemaRender(selected) {\n  return { label: 'seats=' + selected, send: () => 'sent=' + selected };\n}\nlet cinemaView = cinemaRender(2);\nconst delayedSeatSend = cinemaView.send;\ncinemaView = cinemaRender(5);\nseatAssert.equal(typeof delayedSeatSend, 'function');\nfunction cinemaReport(view, retained) {\n  return view.label + ' ' + retained() + ' ' + view.send();\n}\nconsole.log(cinemaReport(cinemaView, delayedSeatSend));",
      "partA": {
        "ask": "After a seat selection changes, what does `cinemaReport` print? Give the single output line.",
        "accepted": [
          "seats=5 sent=2 sent=5"
        ]
      },
      "partB": {
        "ask": "While investigating duplicate subscriptions in development, what does React Strict Mode help reveal?",
        "options": [
          "It reveals missing cleanup by enabling production retries for failed subscriptions.",
          "It reveals missing cleanup by suppressing dependency checks for active subscriptions.",
          "It reveals missing cleanup through an extra development Effect setup and cleanup cycle.",
          "It reveals missing cleanup by comparing browser subscriptions with server-side listeners."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-node-inspector-l3-s3-q06",
      "topicId": "dbg-node-inspector",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a parcel worker runs before the debugger can inspect startup.\nimport { strict as parcelAssert } from 'node:assert';\nconst parcelLaunches = [\n  ['--inspect', '/srv/parcel/start.js'],\n  ['--inspect-brk=127.0.0.1:9341', '/srv/parcel/start.js']\n];\n// Parses one inspect flag with optional IPv4 host:port; no sockets or IPv6.\nfunction parcelInspector(args) {\n  const flag = args.find(arg => /^--inspect(?:-brk)?(?:=|$)/.test(arg));\n  parcelAssert(flag);\n  const address = flag.includes('=') ? flag.split('=')[1] : '127.0.0.1:9229';\n  return address + ' pause=' + flag.startsWith('--inspect-brk');\n}\nfor (const parcelArgs of parcelLaunches) console.log(parcelInspector(parcelArgs));",
      "partA": {
        "ask": "The parcel worker team compares two launch commands without executing them. What does `parcelInspector` print? Give both lines in order.",
        "accepted": [
          "127.0.0.1:9229 pause=false\n127.0.0.1:9341 pause=true"
        ]
      },
      "partB": {
        "ask": "The debugger now attaches, but relative fixture reads resolve from the wrong folder. Which VS Code launch configuration change addresses that separate bug?",
        "options": [
          "Set `skipFiles` to the service folder to redirect relative fixture reads.",
          "Set `cwd` to the service folder so relative reads resolve there.",
          "List fixtures in `outFiles` so the debugger resolves their runtime paths.",
          "Map the service folder with `sourceRoot` to redirect fixture file reads."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `parcelInspector` reports the launches and how the team can inspect initialization.",
        "keyPoints": [
          "Finds the inspector flag in `parcelLaunches`.",
          "Uses the default loopback address and port for bare `--inspect`.",
          "Reads the explicit address from `--inspect-brk=127.0.0.1:9341`.",
          "Startup break allows inspection before initialization proceeds."
        ],
        "modelAnswer": "`parcelInspector` finds the inspector flag in each argument list. The bare inspector flag uses the default loopback address and port without requesting a startup pause. The second flag supplies an explicit address and requests a break at startup. The team can use that launch to attach and inspect initialization before continuing execution."
      }
    },
    {
      "id": "dbg-express-l3-s3-q07",
      "topicId": "dbg-express",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a florist's Express 5 service reports two supplier failures.\nimport express from 'express';\nimport supertest from 'supertest';\nconst bouquetApp = express();\nconst bouquetTrail = [];\nbouquetApp.use((req, res, next) => { bouquetTrail.push('in:' + req.path); next(); });\nbouquetApp.get('/stock', (req, res) => { throw new Error('stock-down'); });\nbouquetApp.get('/delivery', async (req, res) => {\n  await Promise.resolve();\n  throw new Error('courier-down');\n});\nbouquetApp.use((err, req, res, next) => {\n  bouquetTrail.push('error:' + err.message);\n  res.status(502).json({ issue: err.message });\n});\n// Uses real Express 5 dispatch; checks sequential requests, not concurrent logging.\nasync function probeBouquets() {\n  for (const path of ['/stock', '/delivery']) {\n    const result = await supertest(bouquetApp).get(path);\n    console.log(result.status + ' ' + result.body.issue);\n  }\n  console.log(bouquetTrail.join('|'));\n}\nawait probeBouquets();",
      "partA": {
        "ask": "For these sequential florist requests, what does `probeBouquets` print? Give all three lines.",
        "accepted": [
          "502 stock-down\n502 courier-down\nin:/stock|error:stock-down|in:/delivery|error:courier-down"
        ]
      },
      "partB": {
        "ask": "A new JSON POST route reads an undefined `req.body`. Which change addresses request parsing without changing the error routes?",
        "options": [
          "Register `express.static()` before the POST route to parse its JSON payload.",
          "Set `Content-Type` on the outgoing response to parse the incoming JSON payload.",
          "Register the four-parameter error handler earlier to parse the JSON payload.",
          "Register `express.json()` before the POST route to parse the JSON request body."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-api-tools-l3-s3-q08",
      "topicId": "dbg-api-tools",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — an observatory inspects a saved API login response.\nimport { strict as orbitAssert } from 'node:assert';\nconst orbitResponse = [\n  'HTTP/1.1 200 OK',\n  'Content-Type: application/json',\n  'Set-Cookie: orbit_session=FAKE-ORBIT; HttpOnly; Secure; Path=/',\n  'set-cookie: orbit_theme=night; Path=/',\n  '', '{\"signedIn\":true}'\n].join('\\r\\n');\n// Supports a single HTTP/1.1 response with unfolded headers; not HTTP/2 framing.\nfunction orbitSummary(raw) {\n  const headerLines = raw.split('\\r\\n\\r\\n')[0].split('\\r\\n');\n  const status = headerLines.shift().match(/^HTTP\\/1\\.1 (\\d{3}) /)[1];\n  const cookies = headerLines.filter(line => /^set-cookie:/i.test(line))\n    .map(line => line.slice(line.indexOf(':') + 1).trim().split('=')[0]);\n  orbitAssert.equal(cookies.length, 2);\n  return status + ' ' + cookies.join(',');\n}\nconsole.log(orbitSummary(orbitResponse));",
      "partA": {
        "ask": "What does `orbitSummary` report from the saved observatory response? Give one line, with cookie names in header order.",
        "accepted": [
          "200 orbit_session,orbit_theme"
        ]
      },
      "partB": {
        "ask": "A review proposes reading `Set-Cookie` through browser `fetch()` response headers to verify login. What flaw should the reviewer identify?",
        "options": [
          "Browser scripts cannot read `Set-Cookie`; verify cookie storage in browser tooling.",
          "Browser scripts decode `Set-Cookie` as JSON; verify names in the response body.",
          "Browser scripts expose `Set-Cookie` through `statusText`; inspect that status field.",
          "Browser scripts merge `Set-Cookie` into the request URL; inspect its query string."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-async-l3-s3-q09",
      "topicId": "dbg-async",
      "set": 3,
      "environment": "node",
      "code": "// .cjs — a payroll request mixes bookkeeping queues with a timer.\nconst { nextTick: payrollNextTick } = require('node:process');\nconst payrollOrder = [];\n// Runs real CommonJS queue scheduling; not ESM startup or competing I/O timers.\nfunction probePayroll() {\n  payrollOrder.push('start');\n  setTimeout(() => {\n    payrollOrder.push('timer');\n    console.log(payrollOrder.join('>'));\n  }, 0);\n  Promise.resolve().then(() => payrollOrder.push('promise'));\n  payrollNextTick(() => payrollOrder.push('tick'));\n  for (let employee = 0; employee < 3; employee++) payrollOrder.push('row' + employee);\n  payrollOrder.push('end');\n}\nprobePayroll();",
      "partA": {
        "ask": "What does `probePayroll` print when run as the indicated CommonJS file? Give the single line.",
        "accepted": [
          "start>row0>row1>row2>end>tick>promise>timer"
        ]
      },
      "partB": {
        "ask": "The real payroll calculation takes seconds of CPU work while the HTTP server must remain responsive. Which design best fits that requirement?",
        "options": [
          "Declare the new calculation function async to run CPU work beside request handling.",
          "Wrap the loop in a resolved promise to execute CPU work on the promise thread.",
          "Move the calculation to a worker thread and return its result back through messages.",
          "Schedule the loop in a timer callback to run its CPU work in parallel."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `payrollOrder` has the reported order and what this reveals about synchronous work.",
        "keyPoints": [
          "`probePayroll` queues callbacks before completing its synchronous loop.",
          "`row0` through `row2` and `end` precede queued work.",
          "CommonJS drains the next-tick queue before promise callbacks here.",
          "The timer callback appends its marker and prints the result last."
        ],
        "modelAnswer": "`probePayroll` records its start and queues a timer, a promise callback and a next-tick callback. Its loop then records the three rows and the end marker before returning. In this CommonJS entry point the next-tick callback runs before the promise callback, and the timer runs afterward. The timer prints the completed list, showing that queued callbacks cannot interrupt this synchronous loop."
      }
    },
    {
      "id": "dbg-sourcemaps-l3-s3-q10",
      "topicId": "dbg-sourcemaps",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a ceramics shop investigates a shifted bundle mapping.\nimport { strict as kilnAssert } from 'node:assert';\nconst kilnAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';\nconst kilnSegment = 'gBDAA';\n// Decodes valid small Base64 VLQ values; not full mapping state or 32-bit extremes.\nfunction kilnDecode(segment) {\n  const values = [];\n  let value = 0, shift = 0;\n  for (const char of segment) {\n    const digit = kilnAlphabet.indexOf(char);\n    kilnAssert(digit >= 0);\n    value += (digit & 31) * 2 ** shift;\n    if (digit & 32) { shift += 5; continue; }\n    const magnitude = Math.floor(value / 2);\n    values.push(value & 1 ? (magnitude === 0 ? -(2 ** 31) : -magnitude) : magnitude);\n    value = 0; shift = 0;\n  }\n  kilnAssert.equal(shift, 0);\n  return values.join(',');\n}\nconsole.log(kilnDecode(kilnSegment));",
      "partA": {
        "ask": "A ceramics bundle has a suspicious generated-column delta in `kilnSegment`. What does `kilnDecode` print? Give the comma-separated decoded integers.",
        "accepted": [
          "16,-1,0,0"
        ]
      },
      "partB": {
        "ask": "The team wants original-source debugging in its private error tracker without publishing source text to visitors. Which deployment choice fits?",
        "options": [
          "Embed source text in the public bundle and restrict access to the tracker UI.",
          "Put source maps in a public directory and omit their links from the HTML.",
          "Publish source maps under hashed URLs and keep those hashes in tracker reports.",
          "Upload source maps privately to the tracker and exclude them from public hosting."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-logs-l3-s3-q11",
      "topicId": "dbg-logs",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a bike repair service has interleaved NDJSON request logs.\nimport { strict as spokeAssert } from 'node:assert';\nconst spokeLog = [\n  '{\"rid\":\"repair-8\",\"msg\":\"accepted\"}',\n  '{\"rid\":\"repair-80\",\"msg\":\"other job\"}',\n  '{\"rid\":\"repair-8\",\"msg\":\"parts pending\"}',\n  '{\"rid\":\"repair-9\",\"msg\":\"done\"}',\n  '{\"rid\":\"repair-8\",\"msg\":\"retry queued\"}'\n].join('\\n');\n// Supports valid NDJSON with exact request IDs; not cross-host clock ordering.\nfunction spokeMessages(text, wanted) {\n  const rows = text.split('\\n').map(line => JSON.parse(line));\n  spokeAssert(rows.length > 0);\n  return rows.filter(row => row.rid === wanted).map(row => row.msg).join(' -> ');\n}\nconsole.log(spokeMessages(spokeLog, 'repair-8'));",
      "partA": {
        "ask": "What does `spokeMessages` print for the bike repair request? Give the complete line.",
        "accepted": [
          "accepted -> parts pending -> retry queued"
        ]
      },
      "partB": {
        "ask": "The repair API calls an inventory service. Which addition best connects their logs for a distributed investigation?",
        "options": [
          "Use matching severity levels across services to distinguish individual distributed requests.",
          "Propagate trace context in outbound calls and include trace IDs in downstream logs.",
          "Group downstream events by their timestamps to establish a reliable request identity.",
          "Use the requested route as a correlation key for concurrent calls across services."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-cors-auth-l3-s3-q12",
      "topicId": "dbg-cors-auth",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — an aquarium dashboard sees a login response but cannot read it.\nimport { strict as reefAssert } from 'node:assert';\nconst reefCapture = { origin: 'https://aquarium.test', credentials: 'include',\n  status: 200, headers: { 'access-control-allow-origin': '*',\n    'access-control-allow-credentials': 'true' } };\n// Models CORS exposure for a completed simple GET; not preflight or cookie storage.\nfunction reefExposure(capture) {\n  const allowed = capture.headers['access-control-allow-origin'];\n  const credentialed = capture.credentials === 'include';\n  reefAssert.equal(capture.status, 200);\n  if (credentialed && allowed === '*') return 'blocked:wildcard-credentials';\n  if (allowed !== '*' && allowed !== capture.origin) return 'blocked:origin';\n  if (credentialed && capture.headers['access-control-allow-credentials'] !== 'true')\n    return 'blocked:credentials-header';\n  return 'readable';\n}\nconsole.log(reefExposure(reefCapture));",
      "partA": {
        "ask": "A successful server login still produces a browser CORS failure. What does `reefExposure` report? Give the single output line.",
        "accepted": [
          "blocked:wildcard-credentials"
        ]
      },
      "partB": {
        "ask": "A separate endpoint reflects approved request origins and sits behind a shared cache. Which review comment addresses the resulting cache flaw?",
        "options": [
          "Add `Vary: Origin` so cached responses distinguish the different requesting origins.",
          "Send `Cache-Control: public` so shared caches separate responses by requesting origin.",
          "Add `Access-Control-Max-Age` so the response cache keys include the requesting origin.",
          "Emit `Access-Control-Expose-Headers: Origin` so caches separate responses by requesting origin."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `reefExposure` diagnoses `reefCapture`, and separate server success from browser access.",
        "keyPoints": [
          "`reefCapture` represents a completed HTTP 200 response.",
          "`credentials` requests credentialed browser access.",
          "A wildcard allowed origin fails the credentialed exposure check.",
          "The helper does not test cookie persistence or server authentication."
        ],
        "modelAnswer": "`reefExposure` reads the allowed origin and checks whether the capture uses credentials. The response status is successful, but its wildcard origin fails the credentialed CORS check. The helper therefore returns the blocked diagnosis before reaching its readable result. This means the browser cannot expose the response to the script; it does not show whether authentication or cookie storage succeeded."
      }
    },
    {
      "id": "dbg-env-l3-s3-q13",
      "topicId": "dbg-env",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a nursery compares an approved container environment with a rollout.\nimport { parse as nurseryYaml } from 'yaml';\nconst nurseryBaseline = nurseryYaml('CACHE_MODE: \"off\"\\nWORKERS: \"2\"\\nREGION: \"west\"');\nconst nurseryRollout = nurseryYaml('CACHE_MODE: \"off\"\\nWORKERS: \"4\"\\nTRACE: \"false\"');\n// Compares flat string-valued snapshots; not dotenv precedence or host variables.\nfunction nurseryDiff(expected, actual) {\n  const missing = Object.keys(expected).filter(key => !Object.hasOwn(actual, key)).sort();\n  const extra = Object.keys(actual).filter(key => !Object.hasOwn(expected, key)).sort();\n  const changed = Object.keys(expected).filter(key => Object.hasOwn(actual, key)\n    && expected[key] !== actual[key]).sort();\n  return ['missing=' + missing.join(','), 'extra=' + extra.join(','),\n    'changed=' + changed.join(',')].join(' ');\n}\nconsole.log(nurseryDiff(nurseryBaseline, nurseryRollout));",
      "partA": {
        "ask": "What does `nurseryDiff` print for the nursery rollout? Give the complete line with keys in the printed order.",
        "accepted": [
          "missing=REGION extra=TRACE changed=WORKERS"
        ]
      },
      "partB": {
        "ask": "The nursery needs invalid worker counts to fail before serving traffic. Which environment-handling design best fits that need?",
        "options": [
          "Read `WORKERS` inside request handlers and coerce invalid values during requests.",
          "Record `WORKERS` in deployment logs and investigate invalid values after requests.",
          "Supply `WORKERS` through YAML and rely on file parsing to check numeric limits.",
          "Validate `WORKERS` at startup with a schema that checks its numeric range constraints."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-tests-l3-s3-q14",
      "topicId": "dbg-tests",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a ferry booking test fails after a rounding change.\nimport { strict as ferryAssert } from 'node:assert';\nconst ferryFailure = [\n  'AssertionError [ERR_ASSERTION]: fare mismatch',\n  '    at Function.strictEqual (node:assert:95:5)',\n  '    at verifyFare (/srv/ferry/fare.test.js:28:11)',\n  '    at runFareCase (/srv/ferry/test-runner.js:14:3)'\n].join('\\n');\n// Supports named frames with this test filename; not source-mapped or eval stacks.\nfunction ferryAssertionSite(stack) {\n  const frames = [...stack.matchAll(/^\\s+at (\\S+) \\((.+):(\\d+):(\\d+)\\)$/gm)];\n  const found = frames.find(frame => frame[2].endsWith('/fare.test.js'));\n  ferryAssert(found);\n  return found[1] + ' ' + found[2] + ':' + found[3] + ':' + found[4];\n}\nconsole.log(ferryAssertionSite(ferryFailure));",
      "partA": {
        "ask": "The ferry test report initially points at a Node assertion frame. What does `ferryAssertionSite` print as the test assertion location? Give one line.",
        "accepted": [
          "verifyFare /srv/ferry/fare.test.js:28:11"
        ]
      },
      "partB": {
        "ask": "A different fare test starts a promise assertion but passes before it settles. Which change ensures the test runner observes that assertion?",
        "options": [
          "Move the assertion into a timer and let the test finish before it runs.",
          "Log the assertion promise so the runner can infer whether its assertion passes.",
          "Return the assertion promise or explicitly await it in an async test function.",
          "Catch an assertion rejection and replace it with a fulfilled promise value."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-memory-l3-s3-q15",
      "topicId": "dbg-memory",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — a radio studio leaves subscriptions behind when panels close.\nimport { EventEmitter as StudioBus } from 'node:events';\nconst studioBus = new StudioBus();\n// Uses real listener identity and counts; not heap size or garbage collection timing.\nfunction mountStudioPanel(label) {\n  const onStudioCue = () => label;\n  studioBus.on('cue', onStudioCue);\n  return () => studioBus.off('cue', () => label);\n}\nfunction studioRetention() {\n  const counts = [];\n  for (const label of ['mix', 'record', 'monitor']) {\n    const closePanel = mountStudioPanel(label);\n    closePanel();\n    counts.push(studioBus.listenerCount('cue'));\n  }\n  return counts.join(',') + ' retained=' + studioBus.listeners('cue').map(fn => fn()).join('|');\n}\nconsole.log(studioRetention());",
      "partA": {
        "ask": "After the studio closes three panels, what does `studioRetention` print? Give the single output line.",
        "accepted": [
          "1,2,3 retained=mix|record|monitor"
        ]
      },
      "partB": {
        "ask": "While investigating the studio process, which interpretation correctly distinguishes JavaScript heap usage from resident process memory?",
        "options": [
          "`heapUsed` measures resident process memory, while `rss` measures live JavaScript objects.",
          "`heapUsed` measures used V8 heap, while `rss` includes resident native memory.",
          "`heapUsed` measures unused V8 capacity, while `rss` measures cached JavaScript objects.",
          "`heapUsed` measures external buffer memory, while `rss` measures reserved heap capacity."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why closing panels produces the `studioRetention` result and how to repair the leak.",
        "keyPoints": [
          "`mountStudioPanel` registers `onStudioCue` on the shared `studioBus`.",
          "The cleanup creates a different callback identity for `off`.",
          "Retained listeners keep their panel labels reachable.",
          "Remove the original `onStudioCue` function during cleanup."
        ],
        "modelAnswer": "`mountStudioPanel` registers a callback that closes over its panel label. Its cleanup passes a newly created callback to `off`, so the registered callback remains attached. Repeating the mount and close sequence increases the listener count and keeps all three labels reachable through the shared bus. The repair is to pass the original `onStudioCue` function to `off`."
      }
    }
  ],
};
