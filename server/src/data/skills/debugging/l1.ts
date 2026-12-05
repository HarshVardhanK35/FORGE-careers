// Debugging, level 1 (basics): 3 sets of 21 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const DEBUGGING_LEVEL_1: QuestionBank = {
  skillId: "debugging",
  level: 1,
  questions: [
    {
      "id": "dbg-method-l1-s1-q01",
      "topicId": "dbg-method",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst ovenChecks = Array.from({ length: 16 }, (_, i) => i < 10);\n// Supports a passing prefix followed by failures; not scattered failures.\nfunction ovenSearch(checks) {\n  let low = 0, high = checks.length, probes = 0;\n  while (low < high) {\n    const middle = Math.floor((low + high) / 2);\n    probes++;\n    if (checks[middle]) low = middle + 1;\n    else high = middle;\n  }\n  assert(low < checks.length);\n  return [low + 1, probes];\n}\nconsole.log(ovenSearch(ovenChecks).join(' '));",
      "partA": {
        "ask": "A bakery numbers its checks from 1. What does this print? Give the first failing check number and probe count, separated by one space.",
        "accepted": [
          "11 4"
        ]
      },
      "partB": {
        "ask": "What makes a debugging hypothesis useful?",
        "options": [
          "It replaces a failing example with a broad rewrite.",
          "It records a proposed fix without a testable claim.",
          "It predicts a specific result that a focused check can test.",
          "It ranks possible causes by their names in a file."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `ovenSearch` narrows the range and counts its checks.",
        "keyPoints": [
          "`ovenChecks` has a passing prefix and failing suffix.",
          "`middle` divides the current candidate range.",
          "A pass moves `low`; a failure moves `high`.",
          "`probes` counts inspections, and `low + 1` is the check number."
        ],
        "modelAnswer": "`ovenChecks` contains ten passes followed by six failures. `ovenSearch` inspects a middle entry and keeps the half that can contain the first failure. It inspects indices 8, 12, 10, and 9, so `probes` reaches 4. The final `low` is 10, which corresponds to check number 11."
      }
    },
    {
      "id": "dbg-errors-l1-s1-q02",
      "topicId": "dbg-errors",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst ticketStack = 'Error: sold out\\n    at reserve (/desk/node_modules/vendor/index.js:3:2)\\n    at dispatch (node:internal/task:8:1)\\n    at sellSeat (/desk/tickets.js:17:4)';\n// Supports named V8 frames with file:line:column; not anonymous or async frames.\nfunction ticketFrame(stack) {\n  const frames = stack.split('\\n').slice(1).map(line => {\n    const [, fn, file, row] = line.match(/at (\\S+) \\((.+):(\\d+):(\\d+)\\)/);\n    return { fn, file, row };\n  });\n  return frames.find(frame => !frame.file.includes('/node_modules/') && !frame.file.startsWith('node:internal'));\n}\nconst ticketResult = ticketFrame(ticketStack);\nassert(ticketResult);\nconsole.log(ticketResult.fn + ' ' + ticketResult.file + ':' + ticketResult.row);",
      "partA": {
        "ask": "What does this ticket-desk stack inspection print? Give the complete line.",
        "accepted": [
          "sellSeat /desk/tickets.js:17"
        ]
      },
      "partB": {
        "ask": "What is an error stack useful for investigating?",
        "options": [
          "The sequence of calls that led to creating an error.",
          "The request body sent before a server restarted.",
          "The list of files changed since a build passed.",
          "The heap objects retained after a page closed."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-console-l1-s1-q03",
      "topicId": "dbg-console",
      "set": 1,
      "environment": "node",
      "code": "import { format } from 'node:util';\nconst libraryLoan = { days: 7 };\n// Delegates Node format specifiers to util.format; no browser styling model.\nfunction libraryLine(template, ...values) { return format(template, ...values); }\nconsole.log(libraryLine('reader=%s books=%d', 'Mira', '03'));\nconsole.log(libraryLine('loan=%j complete=%d%%', libraryLoan, 25));",
      "partA": {
        "ask": "What two lines does this library logger print? Preserve punctuation and line order.",
        "accepted": [
          "reader=Mira books=3\nloan={\"days\":7} complete=25%"
        ]
      },
      "partB": {
        "ask": "Which description of Node console streams is accurate?",
        "options": [
          "`console.error` sends text to the standard input stream.",
          "`console.log` sends text to the standard error stream.",
          "`console.error` sends text to the standard output stream.",
          "`console.log` sends text to the standard output stream."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sources-l1-s1-q04",
      "topicId": "dbg-sources",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst floristCalls = [\n  { site: 'shop.js:4', entry: 'wrap.js:2', after: 'shop.js:5' },\n  { site: 'shop.js:5', entry: 'bill.js:3', after: 'shop.js:6' }\n];\n// Models one call per step, no breakpoints; an entered call then runs to return.\nfunction floristPauses(calls, actions) {\n  return calls.map((call, i) => actions[i] === 'into' ? call.entry : call.after);\n}\nassert.equal(floristCalls.length, 2);\nconsole.log(floristPauses(floristCalls, ['over', 'into']).join('\\n'));",
      "partA": {
        "ask": "In DevTools Sources, pause at `shop.js:4`, choose Step over, then Step into at the next call. This fixed simulation starts at those call sites. What two pause locations does it print?",
        "accepted": [
          "shop.js:5\nbill.js:3"
        ]
      },
      "partB": {
        "ask": "What is a conditional breakpoint used for?",
        "options": [
          "Recording a message at a chosen source location.",
          "Pausing when a chosen expression evaluates true.",
          "Reopening a file after its source text is edited.",
          "Displaying a value inside a saved network trace."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-network-l1-s1-q05",
      "topicId": "dbg-network",
      "set": 1,
      "environment": "node",
      "code": "import { URL } from 'node:url';\nconst museumHar = '{\"log\":{\"entries\":[{\"request\":{\"url\":\"https://museum.test/art\"},\"response\":{\"status\":200}},{\"request\":{\"url\":\"https://museum.test/pass\"},\"response\":{\"status\":404}},{\"request\":{\"url\":\"https://museum.test/pay\"},\"response\":{\"status\":503}}]}}';\n// Supports HTTP status failures in a HAR-like fixture; not transport errors.\nfunction museumFailures(text) {\n  return JSON.parse(text).log.entries.filter(e => e.response.status >= 400)\n    .map(e => e.response.status + ' ' + new URL(e.request.url).pathname);\n}\nconsole.log(museumFailures(museumHar).join('\\n'));",
      "partA": {
        "ask": "In DevTools Network, reproduce the museum request and export a HAR. This fixed text stands for that export. What failed-request lines does the helper print, in order?",
        "accepted": [
          "404 /pass\n503 /pay"
        ]
      },
      "partB": {
        "ask": "What does waiting time, or TTFB, describe in the Network panel?",
        "options": [
          "The time spent downloading the full response body.",
          "The time spent rendering the final page layout.",
          "The wait before the first response byte arrives.",
          "The time spent executing the response scripts."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-elements-l1-s1-q06",
      "topicId": "dbg-elements",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst posterBox = { width: 180, padding: 12, border: 3, margin: 7 };\n// Pixel widths, symmetric sides, no transforms; margins are outside the border box.\nfunction posterWidths(box, sizing) {\n  const rendered = box.width + (sizing === 'content-box' ? 2 * (box.padding + box.border) : 0);\n  return rendered + ' ' + (rendered + 2 * box.margin);\n}\nassert(posterBox.width > 2 * (posterBox.padding + posterBox.border));\nconsole.log(posterWidths(posterBox, 'content-box'));\nconsole.log(posterWidths(posterBox, 'border-box'));",
      "partA": {
        "ask": "In DevTools Elements, select the poster and inspect its box model. For these fixed pixel values, what two lines print? Each line gives border-box width then occupied width including margins, in pixels.",
        "accepted": [
          "210 224\n180 194"
        ]
      },
      "partB": {
        "ask": "What can the Computed panel help you inspect?",
        "options": [
          "The source commits that introduced a CSS rule.",
          "The HTTP requests that downloaded a stylesheet.",
          "The saved cookies associated with a page host.",
          "The resolved CSS property values of a selected element."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `posterWidths` computes each pair of widths.",
        "keyPoints": [
          "`content-box` treats `width` as content width.",
          "Both sides contribute `padding` and `border`.",
          "`border-box` includes padding and borders in `width`.",
          "The occupied width adds both outside margins."
        ],
        "modelAnswer": "For `content-box`, `posterWidths` adds two lots of 12 pixels of padding and 3 pixels of border to 180, giving 210. It then adds two 7 pixel margins, giving 224. For `border-box`, the rendered border box is already 180 pixels wide. Adding the margins gives an occupied width of 194."
      }
    },
    {
      "id": "dbg-application-l1-s1-q07",
      "topicId": "dbg-application",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst arcadeCookies = 'theme=dark; badge=level=2; locale=en';\n// Unique cookie names and raw values; no Set-Cookie attributes or decoding.\nfunction arcadeParse(text) {\n  const pairs = text.split(';').map(piece => {\n    const clean = piece.trim(), cut = clean.indexOf('=');\n    return [clean.slice(0, cut), clean.slice(cut + 1)];\n  });\n  return { pairs, lookup: Object.fromEntries(pairs) };\n}\nconst arcadeResult = arcadeParse(arcadeCookies);\nassert.equal(arcadeResult.pairs.length, 3);\nconsole.log(arcadeResult.pairs.map(pair => pair[0]).join(','));\nconsole.log(arcadeResult.lookup.badge);",
      "partA": {
        "ask": "In DevTools Application, inspect Cookies; this fixture represents a script-readable cookie string. What two lines does the arcade helper print?",
        "accepted": [
          "theme,badge,locale\nlevel=2"
        ]
      },
      "partB": {
        "ask": "What does the `HttpOnly` cookie attribute control?",
        "options": [
          "It prevents script access through `document.cookie`.",
          "It extends cookie storage across browser restarts.",
          "It restricts cookie delivery to a selected URL path.",
          "It permits cookie sharing across unrelated domains."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-react-l1-s1-q08",
      "topicId": "dbg-react",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\n// Models separate render closures; no React scheduling or DOM updates.\nfunction orchardRender(count) { return () => count + 1; }\nconst orchardEarly = orchardRender(2);\nconst orchardLater = orchardRender(6);\nassert.notEqual(orchardEarly, orchardLater);\nconsole.log(orchardEarly());\nconsole.log(orchardLater());",
      "partA": {
        "ask": "An orchard counter saves one callback from an early render and another from a later render. What two lines does this snapshot simulation print?",
        "accepted": [
          "3\n7"
        ]
      },
      "partB": {
        "ask": "What does calling a React state setter request?",
        "options": [
          "A restart of the JavaScript runtime serving the page.",
          "A replacement of the source file defining the component.",
          "A render using the updated state for that component.",
          "A conversion of the component into a static HTML file."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-query-devtools-l1-s1-q09",
      "topicId": "dbg-query-devtools",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst ferryReads = [0, 4, 10, 11, 21];\n// One key, synchronous successful fetches on stale reads; no retries or focus events.\nfunction ferryRequests(times, staleTime) {\n  let updatedAt = null;\n  return times.filter(now => {\n    if (updatedAt === null || now - updatedAt >= staleTime) {\n      updatedAt = now;\n      return true;\n    }\n    return false;\n  });\n}\nassert(ferryReads.every(t => t >= 0));\nconsole.log(ferryRequests(ferryReads, 10).join(','));",
      "partA": {
        "ask": "A ferry query uses the simplified cache policy in the comment. In Query Devtools, select its key and inspect freshness; here fixed read times replace the live clock. Which request times print, comma-separated?",
        "accepted": [
          "0,10,21"
        ]
      },
      "partB": {
        "ask": "What role does a query key play in a query cache?",
        "options": [
          "It sets the HTTP status sent back by the API server.",
          "It identifies the data stored in a cache entry.",
          "It chooses the CSS selector for the loading spinner.",
          "It supplies the authentication password for a fetch."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-node-inspector-l1-s1-q10",
      "topicId": "dbg-node-inspector",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst atlasCommand = ['node', '--inspect-brk', 'atlas.cjs'];\n// Bare inspector flags only; no custom addresses, ports, or other CLI settings.\nfunction atlasInspect(args) {\n  const flag = args.find(arg => arg === '--inspect' || arg === '--inspect-brk');\n  if (!flag) return 'disabled';\n  return (flag === '--inspect-brk' ? 'paused' : 'running') + ' 127.0.0.1:9229';\n}\nassert.equal(atlasCommand[0], 'node');\nconsole.log(atlasInspect(atlasCommand));",
      "partA": {
        "ask": "What does this atlas command-line inspector print? The command is inspected as data and is not launched.",
        "accepted": [
          "paused 127.0.0.1:9229"
        ]
      },
      "partB": {
        "ask": "What does attaching a debugger let you inspect?",
        "options": [
          "The live values and call frames of the target process.",
          "The saved credentials and account roles of its users.",
          "The source history and remote branches of its project.",
          "The deployed hosts and DNS records of its service."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `atlasInspect` interprets `atlasCommand`.",
        "keyPoints": [
          "`atlasCommand` is data, so no inspector socket opens.",
          "`atlasInspect` finds a supported bare flag.",
          "`--inspect-brk` enables inspection and pauses at startup.",
          "The default endpoint is `127.0.0.1:9229`."
        ],
        "modelAnswer": "`atlasInspect` searches `atlasCommand` for one of its two supported flags. It finds `--inspect-brk`, which would pause a launched process at the start. It combines that state with the default inspector host and port, `127.0.0.1:9229`. The example inspects an array, so it does not launch that process."
      }
    },
    {
      "id": "dbg-express-l1-s1-q11",
      "topicId": "dbg-express",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst tailorChain = [\n  next => { console.log('measure'); next(); console.log('receipt'); },\n  next => { console.log('cut'); next(); },\n  () => console.log('serve')\n];\n// Synchronous middleware calling next once; no Express routing or error handling.\nfunction tailorRun(chain) {\n  let position = 0;\n  function tailorNext() { const middleware = chain[position++]; if (middleware) middleware(tailorNext); }\n  tailorNext();\n}\nassert.equal(tailorChain.length, 3);\ntailorRun(tailorChain);",
      "partA": {
        "ask": "What logging lines print, in order, for the tailor request through this plain middleware-chain simulation?",
        "accepted": [
          "measure\ncut\nserve\nreceipt"
        ]
      },
      "partB": {
        "ask": "How does Express recognize an error-handling middleware function?",
        "options": [
          "Its name matches the route that produced the error.",
          "Its return value contains the response status code.",
          "Its body starts with a call to the request logger.",
          "Its signature has four parameters for error handling."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-api-tools-l1-s1-q12",
      "topicId": "dbg-api-tools",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst parcelRequest = { method: 'POST', url: 'https://parcel.test/labels', headers: { 'Content-Type': 'application/json' }, body: { weight: 2 } };\n// POSIX shell display, inputs without single quotes; prints but never executes curl.\nfunction parcelCurl(request) {\n  const parts = ['curl', '-X', request.method, \"'\" + request.url + \"'\"];\n  for (const [name, value] of Object.entries(request.headers)) parts.push('-H', \"'\" + name + ': ' + value + \"'\");\n  parts.push('--data-raw', \"'\" + JSON.stringify(request.body) + \"'\");\n  return parts.join(' ');\n}\nassert.equal(parcelRequest.method, 'POST');\nconsole.log(parcelCurl(parcelRequest));",
      "partA": {
        "ask": "What single curl command line does the parcel helper print? Preserve the quotes; the command is not executed.",
        "accepted": [
          "curl -X POST 'https://parcel.test/labels' -H 'Content-Type: application/json' --data-raw '{\"weight\":2}'"
        ]
      },
      "partB": {
        "ask": "Why reproduce an API request outside the frontend?",
        "options": [
          "To generate a browser layout from the response text.",
          "To isolate API behavior from the user interface.",
          "To convert server logs into a saved database backup.",
          "To replace the API contract with a local stylesheet."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-database-l1-s1-q13",
      "topicId": "dbg-database",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst archivePlan = { queryPlanner: { winningPlan: { stage: 'FETCH', inputStage: { stage: 'IXSCAN', indexName: 'shelf_1' } } } };\n// Linear classic winning plans with inputStage; no branches or slot-based plans.\nfunction archiveScan(explain) {\n  let stage = explain.queryPlanner.winningPlan;\n  while (stage.inputStage) stage = stage.inputStage;\n  return stage.stage + ' ' + (stage.stage === 'IXSCAN' ? 'indexed' : 'unindexed');\n}\nassert(archivePlan.queryPlanner);\nconsole.log(archiveScan(archivePlan));",
      "partA": {
        "ask": "What scan-stage line does the archive query-plan helper print?",
        "accepted": [
          "IXSCAN indexed"
        ]
      },
      "partB": {
        "ask": "What does an execution-plan report help a developer investigate?",
        "options": [
          "The styling choices used to present database rows.",
          "The login permissions assigned to a database user.",
          "The strategy used to locate the requested records.",
          "The backup schedule used to protect stored records."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-async-l1-s1-q14",
      "topicId": "dbg-async",
      "set": 1,
      "environment": "node",
      "code": "const { strict: assert } = require('node:assert');\n// CommonJS top-level scheduling; no I/O callbacks or competing timers.\nfunction planetSchedule() {\n  console.log('launch');\n  setTimeout(() => console.log('landing'), 0);\n  Promise.resolve().then(() => console.log('orbit'));\n  process.nextTick(() => console.log('countdown'));\n  console.log('ready');\n}\nassert.equal(typeof planetSchedule, 'function');\nplanetSchedule();",
      "partA": {
        "ask": "What five lines does this CommonJS planet scheduler print, in order?",
        "accepted": [
          "launch\nready\ncountdown\norbit\nlanding"
        ]
      },
      "partB": {
        "ask": "What does the call stack represent during JavaScript execution?",
        "options": [
          "The active function calls awaiting their returns.",
          "The queued network responses awaiting their parsers.",
          "The stored source files awaiting their next rebuild.",
          "The retained heap objects awaiting their collection."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-sourcemaps-l1-s1-q15",
      "topicId": "dbg-sourcemaps",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst beaconSegment = 'CAADgB';\nconst beaconAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';\n// Complete small base64 VLQs; no mapping-field accumulation or 32-bit edge cases.\nfunction beaconDecode(segment) {\n  const values = [];\n  let value = 0, shift = 0;\n  for (const char of segment) {\n    const digit = beaconAlphabet.indexOf(char);\n    assert(digit >= 0);\n    value += (digit & 31) * 2 ** shift;\n    if (digit & 32) shift += 5;\n    else { values.push((value & 1 ? -1 : 1) * Math.floor(value / 2)); value = 0; shift = 0; }\n  }\n  assert.equal(shift, 0);\n  return values;\n}\nconsole.log(beaconDecode(beaconSegment).join(','));",
      "partA": {
        "ask": "What comma-separated numbers does the beacon VLQ decoder print? Treat the input as independent encoded integers, not accumulated source-map fields.",
        "accepted": [
          "1,0,0,-1,16"
        ]
      },
      "partB": {
        "ask": "What is a source map used for while debugging?",
        "options": [
          "Associating network responses with their cache keys.",
          "Relating generated code locations back to original sources.",
          "Associating saved cookies with their expiration dates.",
          "Relating database query results to their table schemas."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-logs-l1-s1-q16",
      "topicId": "dbg-logs",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst dinerLog = 'r7|order accepted\\nr9|table ready\\nr7|meal plated\\nr9|bill paid\\nr7|meal served';\n// Fixed request-id|message lines, already chronological; not multiline records.\nfunction dinerMessages(text, requestId) {\n  return text.split('\\n').map(line => line.split('|'))\n    .filter(([id]) => id === requestId).map(([, message]) => message);\n}\nassert(dinerLog.includes('|'));\nconsole.log(dinerMessages(dinerLog, 'r7').join('\\n'));",
      "partA": {
        "ask": "What messages does the diner helper print for request `r7`, in order?",
        "accepted": [
          "order accepted\nmeal plated\nmeal served"
        ]
      },
      "partB": {
        "ask": "Why add a request ID to server log records?",
        "options": [
          "To determine the memory address of the request body.",
          "To calculate the HTTP status from the message length.",
          "To choose the browser tab that receives the response.",
          "To connect events belonging to the same request."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-cors-auth-l1-s1-q17",
      "topicId": "dbg-cors-auth",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst studioClues = { status: 200, credentials: 'include', headers: { 'access-control-allow-origin': '*' }, error: 'CORS: credential is not supported with wildcard origin' };\n// Recognizes this documented CORS clue and HTTP 401; not a complete diagnosis engine.\nfunction studioCause(clues) {\n  if (clues.credentials === 'include' && clues.headers['access-control-allow-origin'] === '*' && clues.error.includes('CORS')) return 'credentialed CORS wildcard';\n  if (clues.status === 401) return 'authentication required';\n  return 'insufficient clues';\n}\nassert.equal(studioClues.status, 200);\nconsole.log(studioCause(studioClues));",
      "partA": {
        "ask": "A studio frontend reports these fixed clues after an API call. What most-likely-cause line does the helper print?",
        "accepted": [
          "credentialed CORS wildcard"
        ]
      },
      "partB": {
        "ask": "What does an HTTP 401 response indicate?",
        "options": [
          "The request lacks valid authentication credentials.",
          "The response body exceeds the server storage quota.",
          "The browser has cached an older stylesheet version.",
          "The connection completed without a response body."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-memory-l1-s1-q18",
      "topicId": "dbg-memory",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst gallerySamples = [30, 34, 38, 42];\n// Fixed post-GC heap samples in MB; positive growth is a clue, not proof of a leak.\nfunction galleryTrend(samples) {\n  const deltas = samples.slice(1).map((size, i) => size - samples[i]);\n  const steady = deltas.length >= 2 && deltas[0] > 0 && deltas.every(delta => delta === deltas[0]);\n  return steady ? 'steady growth ' + deltas[0] + ' MB/action' : 'no steady growth';\n}\nassert.equal(gallerySamples.length, 4);\nconsole.log(galleryTrend(gallerySamples));",
      "partA": {
        "ask": "In DevTools Memory, repeat a gallery action and compare heap samples after garbage collection. This fixture supplies fixed samples. What trend line prints?",
        "accepted": [
          "steady growth 4 MB/action"
        ]
      },
      "partB": {
        "ask": "What does a heap snapshot help you inspect?",
        "options": [
          "The HTTP headers used to negotiate content formats.",
          "The source commits chosen during a bisect session.",
          "The retained heap objects and references in memory.",
          "The CSS declarations applied to a selected element."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-env-l1-s1-q19",
      "topicId": "dbg-env",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst greenhouseExpected = { MODE: 'demo', REGION: 'east', RETRIES: '2' };\nconst greenhouseActual = { MODE: 'demo', RETRIES: '4', TRACE: 'yes' };\n// Case-sensitive fixture keys and string values; does not read the real environment.\nfunction greenhouseDiff(expected, actual) {\n  const missing = Object.keys(expected).filter(key => !Object.hasOwn(actual, key));\n  const extra = Object.keys(actual).filter(key => !Object.hasOwn(expected, key));\n  const different = Object.keys(expected).filter(key => Object.hasOwn(actual, key) && expected[key] !== actual[key]);\n  return [missing, extra, different].map(keys => keys.sort().join(','));\n}\nassert.equal(typeof greenhouseActual.RETRIES, 'string');\nconsole.log(greenhouseDiff(greenhouseExpected, greenhouseActual).join('\\n'));",
      "partA": {
        "ask": "What three lines does the greenhouse configuration helper print? Give missing keys, extra keys, then changed keys, relative to `greenhouseExpected`.",
        "accepted": [
          "REGION\nTRACE\nRETRIES"
        ]
      },
      "partB": {
        "ask": "How does Node represent values read from environment variables?",
        "options": [
          "As booleans when their spelling matches a boolean.",
          "As numbers when their spelling matches a number.",
          "As objects when their text contains JSON braces.",
          "As strings that application code can then parse."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-bisect-l1-s1-q20",
      "topicId": "dbg-bisect",
      "set": 1,
      "environment": "node",
      "code": "const { mkdtempSync, writeFileSync, rmSync } = require('node:fs');\nconst { tmpdir } = require('node:os');\nconst { join, resolve, dirname } = require('node:path');\nconst { execFileSync } = require('node:child_process');\n// Real linear Git history; fixed test exits 0 for good, 1 for bad; no merges or skips.\nfunction quiltBisect() {\n  const root = resolve(tmpdir()), dir = mkdtempSync(join(root, 'quilt-bisect-'));\n  const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null', GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n  const git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\n  try {\n    git('init', '-q'); git('config', 'user.name', 'Fake Quilt Tester'); git('config', 'user.email', 'quilt@example.test');\n    const revisions = [];\n    for (let i = 0; i < 5; i++) {\n      writeFileSync(join(dir, 'check.cjs'), 'process.exit(' + (i >= 3 ? 1 : 0) + ');');\n      git('add', 'check.cjs'); git('commit', '-q', '--allow-empty', '-m', 'quilt revision ' + i); revisions.push(git('rev-parse', 'HEAD'));\n    }\n    git('bisect', 'start', revisions[4], revisions[0]);\n    git('bisect', 'run', process.execPath.replace(/\\\\/g, '/'), 'check.cjs');\n    return git('show', '-s', '--format=%s', 'refs/bisect/bad');\n  } finally {\n    if (dirname(resolve(dir)) !== root) throw new Error('Unexpected temporary directory');\n    rmSync(dir, { recursive: true, force: true });\n  }\n} console.log(quiltBisect());",
      "partA": {
        "ask": "What first-bad-commit subject does this quilt repository experiment print? Git runs inside a new temporary repository; its progress output is captured.",
        "accepted": [
          "quilt revision 3"
        ]
      },
      "partB": {
        "ask": "Which starting information does `git bisect` need?",
        "options": [
          "A remote branch and the name of a release tag.",
          "A known good revision and a known bad revision.",
          "A staged patch and the name of its target file.",
          "A merge message and the name of a contributor."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-tests-l1-s1-q21",
      "topicId": "dbg-tests",
      "set": 1,
      "environment": "node",
      "code": "import { strict as assert } from 'node:assert';\nconst cinemaFailure = 'FAIL cinema.test.js\\n  ✕ ticket total\\n\\n    Expected: 12\\n    Received: 15';\n// Fixed single-test Jest-like scalar failure text; not colors, diffs, or nested suites.\nfunction cinemaParse(text) {\n  const name = text.match(/✕ (.+)/)[1];\n  const expected = text.match(/Expected: (.+)/)[1];\n  const received = text.match(/Received: (.+)/)[1];\n  return [name, expected, received];\n}\nassert(cinemaFailure.startsWith('FAIL'));\nconsole.log(cinemaParse(cinemaFailure).join('\\n'));",
      "partA": {
        "ask": "What three lines does this cinema failure parser print? Give the test name, expected value, then received value.",
        "accepted": [
          "ticket total\n12\n15"
        ]
      },
      "partB": {
        "ask": "What role does a test assertion play?",
        "options": [
          "It checks an observed result against an expectation.",
          "It records the package versions installed by a build.",
          "It schedules a browser request after a page reload.",
          "It allocates storage for a server response cache."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-method-l1-s2-q01",
      "topicId": "dbg-method",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst bakeryStages = {\n  repeatOrder: 'reproduce', narrowCart: 'isolate',\n  suspectTax: 'hypothesis', changeRounding: 'fix', rerunReceipt: 'verify'\n};\nconst bakeryActions = ['narrowCart', 'suspectTax', 'repeatOrder', 'changeRounding', 'rerunReceipt'];\n// Supports these named actions and stages; does not infer stages from prose.\nfunction labelBakery(actions) {\n  return actions.map(action => bakeryStages[action]).join(' -> ');\n}\nconsole.log(labelBakery(bakeryActions));",
      "partA": {
        "ask": "A bakery is investigating a wrong receipt. What does this print? Give the single line, including the arrows.",
        "accepted": [
          "isolate -> hypothesis -> reproduce -> fix -> verify"
        ]
      },
      "partB": {
        "ask": "What is a minimal reproducible example useful for during debugging?",
        "options": [
          "It supplies a full production deployment for comparing release behavior.",
          "It records a complete project history for choosing a previous revision.",
          "It provides a small runnable case that demonstrates the fault.",
          "It describes a proposed feature design for reviewing expected behavior."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `labelBakery` turns `bakeryActions` into the printed line and what the stages mean.",
        "keyPoints": [
          "`bakeryActions` determines the output order.",
          "`bakeryStages` supplies a stage for a named action.",
          "Reproducing repeats the fault; isolating narrows its cause.",
          "A hypothesis proposes a cause, a fix changes behavior, and verification checks the result."
        ],
        "modelAnswer": "`labelBakery` visits `bakeryActions` in their listed order. It looks up a stage in `bakeryStages` and joins the results with arrows. Reproducing repeats the fault, while isolating narrows the suspect area and a hypothesis proposes a cause. A fix changes the faulty behavior, and verification checks whether the change resolves it."
      }
    },
    {
      "id": "dbg-errors-l1-s2-q02",
      "topicId": "dbg-errors",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst libraryMessages = [\n  'ReferenceError: shelfCode is not defined',\n  \"TypeError: Cannot read properties of undefined (reading 'barcode')\",\n  \"SyntaxError: Unexpected token '}'\"\n];\n// Supports these V8 message forms; not a general or cross-engine error parser.\nfunction inspectLibrary(message) {\n  const kind = message.slice(0, message.indexOf(':'));\n  const property = message.match(/\\(reading '([^']+)'\\)/)?.[1];\n  return property ? kind + ' ' + property : kind;\n}\nconsole.log(libraryMessages.map(inspectLibrary).join('\\n'));",
      "partA": {
        "ask": "A library saved three error messages. What does this print? Give all three lines in order.",
        "accepted": [
          "ReferenceError\nTypeError barcode\nSyntaxError"
        ]
      },
      "partB": {
        "ask": "What does an error stack trace help a developer investigate?",
        "options": [
          "It shows function calls leading to the reported error location.",
          "It lists the sequence of HTTP responses returned by the web server.",
          "It shows the order of package versions installed for the application.",
          "It lists the sequence of database updates committed by the request."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-console-l1-s2-q03",
      "topicId": "dbg-console",
      "set": 2,
      "environment": "node",
      "code": "import { Console } from 'node:console'; // .mjs, Node 22+\nimport { Writable } from 'node:stream';\nconst theaterSales = [{row: 'A', seats: 9, sold: 4}, {row: 'B', seats: 8, sold: 6}];\n// Uses Node's real table formatter for flat rows; not the browser's visual table.\nfunction theaterTable(sales) {\n  let rendered = '';\n  const sink = new Writable({write(chunk, encoding, done) {\n    rendered += chunk.toString(); done();\n  }});\n  const printer = new Console({stdout: sink, colorMode: false});\n  printer.table(sales.map(sale => ({row: sale.row, free: sale.seats - sale.sold})));\n  return rendered.trimEnd();\n}\nconsole.log(theaterTable(theaterSales));",
      "partA": {
        "ask": "A theater computes unsold seats. What does this print on Node 22? Give the complete table, including the header, row indices, quotes, and border lines; spacing is ignored.",
        "accepted": [
          "┌─────────┬─────┬──────┐\n│ (index) │ row │ free │\n├─────────┼─────┼──────┤\n│ 0       │ 'A' │ 5    │\n│ 1       │ 'B' │ 2    │\n└─────────┴─────┴──────┘"
        ]
      },
      "partB": {
        "ask": "Why use a console group while investigating a sequence of operations?",
        "options": [
          "It combines related messages into a separate file for later review.",
          "It orders related messages by their severity for quicker inspection.",
          "It converts related messages into assertions for detecting failures.",
          "It nests related messages under a label for easier visual inspection."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sources-l1-s2-q04",
      "topicId": "dbg-sources",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst ferryRuns = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\n// Models one enabled conditional breakpoint reached once per run; no other pauses.\nfunction pausedFerries(runs) {\n  return runs.filter(ferryIndex => ferryIndex % 3 === 0).join(',');\n}\nconsole.log(pausedFerries(ferryRuns));",
      "partA": {
        "ask": "In Chrome Sources, open the ferry script, right-click a loop-body line, choose Add conditional breakpoint, and enter `ferryIndex % 3 === 0`. The helper simulates reaching that line. What does it print? Give one comma-separated line.",
        "accepted": [
          "3,6,9"
        ]
      },
      "partB": {
        "ask": "What is a watch expression in a paused debugger session?",
        "options": [
          "A saved edit that changes the source file before the program resumes.",
          "A saved expression whose current value can be inspected while paused.",
          "A saved command that clears the console before the program resumes.",
          "A saved request that repeats the network call while execution pauses."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-network-l1-s2-q05",
      "topicId": "dbg-network",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst floristTiming = {requestStart: 12, send: 8, responseStart: 95, responseEnd: 121};\n// Fixed millisecond offsets: wait starts after send; no redirects or service workers.\nfunction floristPhases(timing) {\n  const waiting = timing.responseStart - (timing.requestStart + timing.send);\n  const download = timing.responseEnd - timing.responseStart;\n  return 'waiting=' + waiting + 'ms download=' + download + 'ms';\n}\nconsole.log(floristPhases(floristTiming));",
      "partA": {
        "ask": "In Chrome Network, select the florist request and open Timing. This fixed input represents offsets from one common start; `send` is a duration. What does the helper print? Give the single line.",
        "accepted": [
          "waiting=75ms download=26ms"
        ]
      },
      "partB": {
        "ask": "What does disabling the browser cache in the Network panel help investigate?",
        "options": [
          "It compares request behavior when server response bodies are compressed.",
          "It compares request behavior when stored HTTP responses are bypassed.",
          "It compares request behavior when browser DNS records are refreshed.",
          "It compares request behavior when database query plans are rebuilt."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-elements-l1-s2-q06",
      "topicId": "dbg-elements",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst cafeColors = [\n  {value: 'red', important: false, specificity: [2, 0, 0], order: 1},\n  {value: 'blue', important: true, specificity: [0, 2, 0], order: 2},\n  {value: 'green', important: true, specificity: [1, 0, 1], order: 3},\n  {value: 'violet', important: true, specificity: [1, 0, 1], order: 4}\n];\n// Matching author rules in one layer, no scope/inline/animation/transition; tuples are id,class,type.\nfunction cafeWinner(declarations) {\n  const rank = rule => [Number(rule.important), ...rule.specificity, rule.order];\n  return declarations.reduce((best, candidate) => {\n    const a = rank(candidate), b = rank(best);\n    const first = a.findIndex((value, index) => value !== b[index]);\n    return first >= 0 && a[first] > b[first] ? candidate : best;\n  }).value;\n}\nconsole.log(cafeWinner(cafeColors));",
      "partA": {
        "ask": "In Chrome Elements, select the cafe sign, inspect its color rules in Styles, then check Computed. The matching declarations are represented by `cafeColors`. What does the helper print? Give one word.",
        "accepted": [
          "violet"
        ]
      },
      "partB": {
        "ask": "What does the Computed panel show for a selected element?",
        "options": [
          "It shows the original stylesheet text before the browser parses it.",
          "It shows the pending network response before the browser renders it.",
          "It shows the component source text before the framework compiles it.",
          "It shows the resolved property values used for the selected element."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `cafeWinner` chooses a value from `cafeColors` and why the other values lose.",
        "keyPoints": [
          "`important` is compared before `specificity` in this supported subset.",
          "`specificity` compares id counts, then class counts, then type counts.",
          "`order` breaks a tie between equally important and specific declarations.",
          "`cafeWinner` returns the winning declaration’s `value`."
        ],
        "modelAnswer": "`cafeWinner` builds a comparison rank for a declaration. The important declarations beat red, and the id counts let green and violet beat blue. Green and violet have equal importance and specificity, so the later `order` makes violet win. The helper returns that declaration’s `value`."
      }
    },
    {
      "id": "dbg-application-l1-s2-q07",
      "topicId": "dbg-application",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst gymStorage = new Map();\n// Models string storage for present keys; no quota, origin, or browser persistence.\nfunction gymRoundTrip() {\n  gymStorage.set('visits', String(12));\n  gymStorage.set('plain', String({visits: 12}));\n  gymStorage.set('encoded', JSON.stringify({visits: 12}));\n  const rawVisits = gymStorage.get('visits');\n  const plainProfile = gymStorage.get('plain');\n  const decodedProfile = JSON.parse(gymStorage.get('encoded'));\n  return [typeof rawVisits + ' ' + rawVisits,\n    typeof plainProfile + ' ' + plainProfile,\n    typeof decodedProfile.visits + ' ' + decodedProfile.visits].join('\\n');\n}\nconsole.log(gymRoundTrip());",
      "partA": {
        "ask": "In Chrome Application, expand Local Storage, select the gym origin, and inspect its saved values. This helper simulates string storage and a JSON round trip. What does it print? Give all three lines.",
        "accepted": [
          "string 12\nstring [object Object]\nnumber 12"
        ]
      },
      "partB": {
        "ask": "How does local storage differ from session storage in a browser?",
        "options": [
          "Local storage can keep its values across browser sessions for one origin.",
          "Local storage shares its values between sites that use the same network.",
          "Local storage sends its values with HTTP requests that match a cookie path.",
          "Local storage keeps its values in the HTML document that created them."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-react-l1-s2-q08",
      "topicId": "dbg-react",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst choirPrevious = [{room: 4}];\nconst choirNext = [{room: 4}];\n// Models dependency checks after mount with fixed list length; no Strict Mode replay.\nfunction choirReruns(previous, next) {\n  return next.some((dependency, index) => !Object.is(dependency, previous[index]));\n}\nconsole.log('object=' + choirReruns(choirPrevious, choirNext));\nconsole.log('same-number=' + choirReruns([4], [4]));\nconsole.log('changed-number=' + choirReruns([4], [5]));",
      "partA": {
        "ask": "A choir component has already mounted. The helper simulates React effect dependency checks on later renders. What does this print? Give all three lines.",
        "accepted": [
          "object=true\nsame-number=false\nchanged-number=true"
        ]
      },
      "partB": {
        "ask": "What is an effect cleanup function intended to do in React?",
        "options": [
          "It removes the rendered component markup before the next event handler.",
          "It copies the component state into storage before the next page navigation.",
          "It undoes setup work such as a subscription when that effect is cleaned up.",
          "It rebuilds the dependency list before React compares the next state value."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-query-devtools-l1-s2-q09",
      "topicId": "dbg-query-devtools",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst parcelReads = [['parcel', 7], ['parcel', 8], ['parcel', 7], ['parcel', 8]];\n// Models successful reads for string/number tuple keys; no eviction or object keys.\nfunction parcelCacheCounts(reads) {\n  const parcelCache = new Set();\n  return reads.map(key => {\n    parcelCache.add(JSON.stringify(key));\n    return parcelCache.size;\n  }).join(',');\n}\nconsole.log(parcelCacheCounts(parcelReads));",
      "partA": {
        "ask": "In TanStack Query Devtools, inspect the query list while reading parcel details. The helper simulates populated cache entries without eviction. What does it print? Give the entry count after each read as one comma-separated line.",
        "accepted": [
          "1,2,2,2"
        ]
      },
      "partB": {
        "ask": "What does a stale query mean in TanStack Query?",
        "options": [
          "Its cached data has been removed from memory after a failed response.",
          "Its response data has been rejected because the server returned an error.",
          "Its request data has been disabled until a component changes the query key.",
          "Its cached data is eligible for refetching under the configured triggers."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-node-inspector-l1-s2-q10",
      "topicId": "dbg-node-inspector",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst orchardLaunch = {\n  version: '0.2.0',\n  configurations: [{type: 'node', program: './orchard.mjs'}]\n};\n// Checks presence of universal configuration fields; not types or debugger-specific fields.\nfunction orchardMissing(launch) {\n  const required = ['type', 'request', 'name'];\n  return required.filter(field => !Object.hasOwn(launch.configurations[0], field)).join(',');\n}\nconsole.log(orchardMissing(orchardLaunch));",
      "partA": {
        "ask": "An orchard service has this VS Code launch configuration. The helper checks the universal configuration fields in its stated order. What does it print? Give the missing field names as one comma-separated line.",
        "accepted": [
          "request,name"
        ]
      },
      "partB": {
        "ask": "How does an attach request differ from a launch request in VS Code?",
        "options": [
          "Attach compiles the application before connecting to its new process.",
          "Attach copies the application into a temporary debugging workspace.",
          "Attach connects the debugger to an application that is already running.",
          "Attach runs the application tests before opening its debugging console."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what `orchardMissing` checks in `orchardLaunch` and how it builds the result.",
        "keyPoints": [
          "`orchardMissing` inspects the first object in `configurations`.",
          "`required` lists `type`, `request`, and `name` in output order.",
          "`Object.hasOwn` checks whether a field is present on that object.",
          "`program` does not replace a missing universal field."
        ],
        "modelAnswer": "`orchardMissing` reads the first entry in `orchardLaunch.configurations`. It filters `required` by checking for an own property with `Object.hasOwn`. The entry has `type` but lacks `request` and `name`, so those missing fields are joined with a comma. Having `program` does not supply either missing field."
      }
    },
    {
      "id": "dbg-express-l1-s2-q11",
      "topicId": "dbg-express",
      "set": 2,
      "environment": "node",
      "code": "// .cjs, Node 22+\nconst express = require('express');\nconst supertest = require('supertest');\n// Exercises real middleware ordering for one GET; no errors or next() calls.\nasync function nectarResponse() {\n  const nectarApp = express();\n  nectarApp.use((nectarReq, nectarRes) => nectarRes.status(404).send('fallback'));\n  nectarApp.get('/honey', (honeyReq, honeyRes) => honeyRes.send('honey'));\n  const nectarResult = await supertest(nectarApp).get('/honey');\n  return nectarResult.status + ' ' + nectarResult.text;\n}\nnectarResponse().then(result => console.log(result));",
      "partA": {
        "ask": "A honey shop registers a catch-all middleware before its route. What does this print? Give the status number and response text on one line.",
        "accepted": [
          "404 fallback"
        ]
      },
      "partB": {
        "ask": "What does calling the middleware continuation function mean in Express?",
        "options": [
          "It sends the current response body using the request content type.",
          "It passes control onward through the registered middleware chain.",
          "It closes the current request socket after flushing the response.",
          "It schedules the current handler to run again for the same request."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-api-tools-l1-s2-q12",
      "topicId": "dbg-api-tools",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst potteryTrace = [\n  '> POST /kilns HTTP/1.1', '> Host: pottery.test', '> Accept: application/json',\n  '> Content-Type: application/json', '>', '< HTTP/1.1 201 Created',\n  '< Content-Type: application/json', '< Content-Length: 2', '<', '{}'\n].join('\\n');\n// Parses one HTTP/1.1 verbose exchange with colon headers; no redirects or interim responses.\nfunction potterySummary(transcript) {\n  const lines = transcript.split('\\n');\n  const status = lines.find(line => line.startsWith('< HTTP/')).slice(2);\n  const contentType = lines.find(line => line.match(/^< content-type:/i)).split(':').slice(1).join(':').trim();\n  const requestHeaders = lines.filter(line => line.match(/^> [^ :]+:/)).length;\n  return [status, contentType, requestHeaders].join('\\n');\n}\nconsole.log(potterySummary(potteryTrace));",
      "partA": {
        "ask": "A pottery API investigation saved this `curl -v` transcript; the file sends no request. What does it print? Give the response status line, response content type, and request-header count on three lines.",
        "accepted": [
          "HTTP/1.1 201 Created\napplication/json\n3"
        ]
      },
      "partB": {
        "ask": "Why reproduce an API request with a command-line client?",
        "options": [
          "It helps inspect the HTTP exchange apart from the browser interface.",
          "It verifies that a database transaction committed before serving the page.",
          "It verifies that a frontend component rendered before sending the request.",
          "It helps inspect the source map apart from the generated server bundle."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-database-l1-s2-q13",
      "topicId": "dbg-database",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst aquariumPlan = {stage: 'COLLSCAN', totalDocsExamined: 900, nReturned: 3};\n// Positive returned count; review-index is a local >10 ratio heuristic, not proof of need.\nfunction aquariumReview(plan) {\n  const ratio = plan.totalDocsExamined / plan.nReturned;\n  const advice = plan.stage === 'COLLSCAN' && ratio > 10 ? 'review-index' : 'review-plan';\n  return 'ratio=' + ratio + ' ' + advice;\n}\nconsole.log(aquariumReview(aquariumPlan));",
      "partA": {
        "ask": "An aquarium has a selective lookup and this saved query plan. Its local review policy flags collection scans above a ratio of 10 for index investigation. What does the helper print? Give the single line; the flag is advice, not proof an index is required.",
        "accepted": [
          "ratio=300 review-index"
        ]
      },
      "partB": {
        "ask": "What is a database query execution plan?",
        "options": [
          "It describes the entity relationships used to design the database schema.",
          "It describes the permission rules used to authorize a database account.",
          "It describes operations used by the database to produce query results.",
          "It describes the backup schedule used to restore the database contents."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-async-l1-s2-q14",
      "topicId": "dbg-async",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst laundryLoads = ['linen', 'cotton'];\n// Uses resolved promises and sequential checkpoints; no timers, I/O, or rejections.\nasync function laundryProgress(loads) {\n  const loose = [], serial = [], report = [];\n  loads.forEach(async load => {\n    await Promise.resolve();\n    loose.push(load);\n  });\n  report.push('forEach-next=' + loose.length);\n  await Promise.resolve();\n  report.push('forEach-drained=' + loose.length);\n  for (const load of loads) {\n    await Promise.resolve();\n    serial.push(load);\n  }\n  report.push('forOf-next=' + serial.length);\n  return report.join('\\n');\n}\nconsole.log(await laundryProgress(laundryLoads));",
      "partA": {
        "ask": "A laundry service compares asynchronous iteration styles. What does this print? Give all three progress lines in order.",
        "accepted": [
          "forEach-next=0\nforEach-drained=2\nforOf-next=2"
        ]
      },
      "partB": {
        "ask": "What does the promise returned by an async function represent?",
        "options": [
          "It represents the creation order of callbacks waiting in the event loop.",
          "It represents a separate worker thread executing the function body.",
          "It represents the elapsed runtime measured while the function executes.",
          "It represents the eventual completion value or failure of that function."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sourcemaps-l1-s2-q15",
      "topicId": "dbg-sourcemaps",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst galleryMappings = [\n  {generatedLine: 0, generatedColumn: 0, source: 'src/gallery.ts', line: 4, column: 0},\n  {generatedLine: 0, generatedColumn: 12, source: 'src/gallery.ts', line: 6, column: 2},\n  {generatedLine: 0, generatedColumn: 28, source: 'src/gallery.ts', line: 9, column: 4}\n];\n// Exact mapped positions only, all stored coordinates zero-based; no VLQ or interpolation.\nfunction galleryOriginal(line, column) {\n  const match = galleryMappings.find(entry => entry.generatedLine === line && entry.generatedColumn === column);\n  return match ? match.source + ':' + (match.line + 1) + ':' + (match.column + 1) : 'unmapped';\n}\nconsole.log(galleryOriginal(0, 12));",
      "partA": {
        "ask": "In Chrome Sources, enable JavaScript source maps and open the original gallery source linked from the generated file. This helper looks up an exact decoded position. What does it print? Give `source:line:column`, with both displayed coordinates one-based.",
        "accepted": [
          "src/gallery.ts:7:3"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a source map when debugging compiled code?",
        "options": [
          "It connects generated code positions to positions in original source files.",
          "It connects browser requests to responses stored in the local HTTP cache.",
          "It connects database queries to tables defined in the application schema.",
          "It connects package dependencies to versions installed in the application."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-logs-l1-s2-q16",
      "topicId": "dbg-logs",
      "set": 2,
      "environment": "node",
      "code": "import { AsyncLocalStorage } from 'node:async_hooks'; // .mjs, Node 22+\nconst clinicContext = new AsyncLocalStorage();\n// Native promise awaits inside run retain context; no detached work or custom thenables.\nasync function clinicLines(id) {\n  return clinicContext.run(id, async () => {\n    const lines = [clinicContext.getStore() + ' start'];\n    await Promise.resolve();\n    lines.push(clinicContext.getStore() + ' complete');\n    return lines.join('\\n');\n  });\n}\nconsole.log(await clinicLines('FAKE-REQ-31'));\nconsole.log(await clinicLines('FAKE-REQ-32'));",
      "partA": {
        "ask": "A clinic demo uses fake request IDs to correlate logs across an await. What does this print? Give all four lines in order.",
        "accepted": [
          "FAKE-REQ-31 start\nFAKE-REQ-31 complete\nFAKE-REQ-32 start\nFAKE-REQ-32 complete"
        ]
      },
      "partB": {
        "ask": "Why include a correlation ID in logs from a web service?",
        "options": [
          "It ranks messages by severity so failures appear before normal events.",
          "It links messages from one operation across components for investigation.",
          "It records the source revision so a release can be restored after failure.",
          "It encodes elapsed durations so slow operations can be compared later."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-cors-auth-l1-s2-q17",
      "topicId": "dbg-cors-auth",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst museumRequest = {url: new URL('https://api.museum.test/exhibits/3'), sameSite: false};\nconst museumCookies = [\n  {label: 'shared', sameSite: 'None', secure: true, domain: 'museum.test', path: '/exhibits'},\n  {label: 'strict', sameSite: 'Strict', secure: true, domain: 'museum.test', path: '/exhibits'},\n  {label: 'insecure', sameSite: 'None', secure: false, domain: 'museum.test', path: '/exhibits'},\n  {label: 'wrong-path', sameSite: 'None', secure: true, domain: 'museum.test', path: '/exhibit'},\n  {label: 'wrong-domain', sameSite: 'None', secure: true, domain: 'tickets.test', path: '/exhibits'}\n];\n// Domain cookies, explicit SameSite, subresource GET; no expiry, partitioning or browser blocking.\n// sameSite is precomputed; credentials are enabled. Invalid None without Secure is rejected.\nfunction museumSends(cookie, request) {\n  const {hostname, pathname, protocol} = request.url;\n  const domainOK = hostname === cookie.domain || hostname.endsWith('.' + cookie.domain);\n  const pathOK = pathname === cookie.path || pathname.startsWith(cookie.path.endsWith('/') ? cookie.path : cookie.path + '/');\n  const secureOK = !cookie.secure || protocol === 'https:';\n  const siteOK = request.sameSite || cookie.sameSite === 'None';\n  return domainOK && pathOK && secureOK && siteOK && !(cookie.sameSite === 'None' && !cookie.secure);\n}\nconsole.log(museumCookies.map(cookie => cookie.label + '=' + museumSends(cookie, museumRequest)).join('\\n'));",
      "partA": {
        "ask": "A museum simulates a cross-site subresource GET with credentials enabled. Domain cookies and explicit same-site settings are supplied; other browser restrictions are excluded. What does this print? Give all five labeled lines.",
        "accepted": [
          "shared=true\nstrict=false\ninsecure=false\nwrong-path=false\nwrong-domain=false"
        ]
      },
      "partB": {
        "ask": "What does the HttpOnly attribute on a cookie control?",
        "options": [
          "It prevents page JavaScript from reading the cookie through `document.cookie`.",
          "It prevents the cookie from being attached to browser navigation requests.",
          "It prevents the cookie from being stored after the browser session ends.",
          "It prevents the cookie from being matched against the request hostname."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-memory-l1-s2-q18",
      "topicId": "dbg-memory",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst cinemaHeap = {\n  cache: {size: 12, refs: ['poster', 'common']},\n  poster: {size: 24, refs: []}, common: {size: 8, refs: []},\n  viewer: {size: 4, refs: ['common']}\n};\nconst cinemaRoots = ['cache', 'viewer'];\n// Finite graph with strong references and fixed byte sizes; no weak references or GC timing.\nfunction cinemaReachable(blocked) {\n  const seen = new Set();\n  function visit(name) {\n    if (name === blocked || seen.has(name)) return;\n    seen.add(name);\n    cinemaHeap[name].refs.forEach(visit);\n  }\n  cinemaRoots.forEach(visit);\n  return seen;\n}\nfunction cinemaRetained(name) {\n  const before = cinemaReachable(null), after = cinemaReachable(name);\n  return [...before].filter(node => !after.has(node)).reduce((sum, node) => sum + cinemaHeap[node].size, 0);\n}\nconsole.log(cinemaRetained('cache'));",
      "partA": {
        "ask": "In Chrome Memory, take a heap snapshot, select a cinema cache object, and inspect Retained Size and its retainers. This fixed graph lists root references and shallow sizes in bytes. What does the helper print for `cache`? Give the integer byte count.",
        "accepted": [
          "36"
        ]
      },
      "partB": {
        "ask": "What does a heap snapshot capture for memory debugging?",
        "options": [
          "It captures the JavaScript statement order observed during a request.",
          "It captures the HTTP response sizes observed during a page navigation.",
          "It captures the database page contents observed during a transaction.",
          "It captures heap objects and their reference relationships at a point in time."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-env-l1-s2-q19",
      "topicId": "dbg-env",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst tailorFiles = ['./mailCard.mjs', './thread.mjs'];\nconst tailorImport = './MailCard.mjs';\n// Simulates ASCII relative names with explicit extensions; no package or directory resolution.\nfunction tailorResolve(specifier, caseSensitive) {\n  return tailorFiles.find(file => caseSensitive ? file === specifier : file.toLowerCase() === specifier.toLowerCase()) ?? 'missing';\n}\nconsole.log('sensitive=' + tailorResolve(tailorImport, true));\nconsole.log('insensitive=' + tailorResolve(tailorImport, false));",
      "partA": {
        "ask": "A tailor app imports a file whose name has different capitalization. This helper compares two explicit filesystem models without touching disk. What does it print? Give both lines in order.",
        "accepted": [
          "sensitive=missing\ninsensitive=./mailCard.mjs"
        ]
      },
      "partB": {
        "ask": "Why should a deployment check the required environment variables at startup?",
        "options": [
          "It helps convert missing configuration into values stored in browser cookies.",
          "It helps recover missing configuration from the package dependency graph.",
          "It helps diagnose missing configuration before an affected feature runs.",
          "It helps expose missing configuration through generated client source maps."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-bisect-l1-s2-q20",
      "topicId": "dbg-bisect",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\nconst roverCandidates = [8, 100, 1000];\n// Ideal halving estimate for positive candidate counts; no skips, merges, or Git execution.\nfunction roverSteps(count) {\n  return Math.ceil(Math.log2(count));\n}\nconsole.log(roverCandidates.map(count => count + ':' + roverSteps(count)).join('\\n'));",
      "partA": {
        "ask": "A rover team estimates bisect work using ideal halving of candidate commits. What does this helper print for the three counts? Give three lines in `count:steps` format; this is an estimate, not an actual Git transcript.",
        "accepted": [
          "8:3\n100:7\n1000:10"
        ]
      },
      "partB": {
        "ask": "What information is needed to start a useful regression bisect?",
        "options": [
          "A branch name and a merge message describing the planned release.",
          "A known good revision and a known bad revision bracketing the regression.",
          "A package name and a version range describing the runtime dependency.",
          "A working tree and a remote URL describing the preferred deployment."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-tests-l1-s2-q21",
      "topicId": "dbg-tests",
      "set": 2,
      "environment": "node",
      "code": "import 'node:console'; // .mjs, Node 22+\n// Sequential test simulation; resets between suites, not between cases; no test framework.\nfunction parkingSuite(order) {\n  let parkingCounter = 0;\n  const parkingCases = {\n    issue: () => ++parkingCounter === 1,\n    empty: () => parkingCounter === 0\n  };\n  return order.map(name => name + ':' + (parkingCases[name]() ? 'pass' : 'fail')).join(',');\n}\nconsole.log(parkingSuite(['issue', 'empty']));\nconsole.log(parkingSuite(['empty', 'issue']));",
      "partA": {
        "ask": "A parking service has two simulated tests sharing a counter within a suite. What does this print for the two test orders? Give both comma-separated result lines in order.",
        "accepted": [
          "issue:pass,empty:fail\nempty:pass,issue:pass"
        ]
      },
      "partB": {
        "ask": "What is the purpose of resetting shared state before a test case?",
        "options": [
          "It gives the case a known starting state independent of earlier cases.",
          "It makes the suite execute its cases in the order of their source lines.",
          "It makes the suite repeat its failed cases until their assertions pass.",
          "It gives the case the results collected from earlier completed cases."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-method-l1-s3-q01",
      "topicId": "dbg-method",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst bakeryState = { trays: 4, perTray: 3 };\nconst bakeryChanges = [\n  ['extra-tray', { trays: 5 }],\n  ['larger-batch', { perTray: 5 }],\n  ['fewer-trays', { trays: 3 }]\n];\n// Tests independent shallow numeric changes; no combined or nested changes.\nfunction findBakeryFix(original, candidates, expected) {\n  return candidates.filter(([, change]) => {\n    const trial = { ...original, ...change };\n    return trial.trays * trial.perTray === expected;\n  }).map(([name]) => name).join(', ');\n}\nconsole.log(findBakeryFix(bakeryState, bakeryChanges, 20));",
      "partA": {
        "ask": "A bakery expects 20 pastries. What does `findBakeryFix` print? Give the single output line.",
        "accepted": [
          "larger-batch"
        ]
      },
      "partB": {
        "ask": "What is a minimal reproduction useful for during debugging?",
        "options": [
          "It estimates release speed from the size of a failing application.",
          "It confirms a fix by counting changes in the application source.",
          "It isolates a failure in a smaller example that still fails.",
          "It ranks bug severity from the number of files in an application."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `findBakeryFix` tests the bakery changes and selects its output.",
        "keyPoints": [
          "`trial` starts from `bakeryState` for each candidate.",
          "`change` replaces one numeric property in the fresh copy.",
          "The three totals are 15, 20, and 9.",
          "`larger-batch` is the single change that meets the expected total."
        ],
        "modelAnswer": "`findBakeryFix` creates a fresh `trial` from `bakeryState` for each candidate. It applies that candidate and multiplies `trays` by `perTray`. The totals are 15, 20, and 9, so the changes do not accumulate. The helper keeps and prints `larger-batch` because its total matches 20."
      }
    },
    {
      "id": "dbg-errors-l1-s3-q02",
      "topicId": "dbg-errors",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst archiveDisk = new Error('Archive disk full');\nconst archiveSave = new Error('Catalog save failed', { cause: archiveDisk });\nconst archiveRequest = new Error('Checkout failed', { cause: archiveSave });\n// Walks a finite chain of Error objects; no cycles or non-Error causes.\nfunction archiveMessages(error) {\n  const messages = [];\n  for (let current = error; current instanceof Error; current = current.cause) {\n    messages.push(current.message);\n  }\n  return messages.join('\\n');\n}\nconsole.log(archiveMessages(archiveRequest));",
      "partA": {
        "ask": "A library wraps a storage failure twice. What does `archiveMessages` print? Give all three lines in order.",
        "accepted": [
          "Checkout failed\nCatalog save failed\nArchive disk full"
        ]
      },
      "partB": {
        "ask": "What does an error stack trace normally help you locate?",
        "options": [
          "It shows function calls associated with the creation of an error.",
          "It shows HTTP requests scheduled after the handling of an error.",
          "It shows variable assignments recorded before the creation of an error.",
          "It shows source edits proposed during the investigation of an error."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-console-l1-s3-q03",
      "topicId": "dbg-console",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nimport { Console } from 'node:console';\nimport { Writable } from 'node:stream';\n// Uses real Console groups with default indentation; no browser UI folding.\nfunction ticketGroupText() {\n  let text = '';\n  const sink = new Writable({ write(chunk, encoding, done) {\n    text += chunk.toString(); done();\n  } });\n  const ticketConsole = new Console({ stdout: sink, colorMode: false });\n  ticketConsole.group('Ticket desk');\n  ticketConsole.log('Open');\n  ticketConsole.group('Refund');\n  ticketConsole.log('Approved');\n  ticketConsole.groupEnd();\n  ticketConsole.log('Next customer');\n  ticketConsole.groupEnd();\n  ticketConsole.log('Closed');\n  return text.trimEnd();\n}\nconsole.log(ticketGroupText());",
      "partA": {
        "ask": "What does `ticketGroupText` print for the ticket desk? Give all six lines, preserving the leading spaces from the nested groups.",
        "accepted": [
          "Ticket desk\n  Open\n  Refund\n    Approved\n  Next customer\nClosed"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `console.count(label)` when investigating repeated work?",
        "options": [
          "It reports the elapsed milliseconds spent processing the supplied label.",
          "It reports the retained memory size associated with the supplied label.",
          "It reports the active stack depth associated with the supplied label.",
          "It reports the current count of calls recorded for that label in its counter."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-sources-l1-s3-q04",
      "topicId": "dbg-sources",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst orchardPasses = [1, 2, 3, 4, 5];\n// Models a guarded logpoint reached once per pass; no debugger connection.\nfunction orchardLogpoint(passes) {\n  const lines = [];\n  const pauses = 0;\n  for (const pass of passes) {\n    if (pass % 2 === 0) lines.push('basket=' + pass * 3);\n  }\n  return [...lines, 'pauses=' + pauses].join('\\n');\n}\nconsole.log(orchardLogpoint(orchardPasses));",
      "partA": {
        "ask": "In Chrome DevTools, open Sources, right-click the line inside an even-pass guard, choose Add logpoint, and enter the basket expression. `orchardLogpoint` simulates that setup for an orchard. What does it print? Give all lines in order.",
        "accepted": [
          "basket=6\nbasket=12\npauses=0"
        ]
      },
      "partB": {
        "ask": "What is a Watch expression useful for in a debugger?",
        "options": [
          "It measures network transfer sizes while a page loads its resources.",
          "It displays an expression value in the selected execution context.",
          "It rewrites a source expression when a bundle is rebuilt locally.",
          "It lists stylesheet selectors matching the selected page element."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-network-l1-s3-q05",
      "topicId": "dbg-network",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst museumHar = { log: { entries: [\n  { request: { url: 'https://museum.test/halls' }, time: 145 },\n  { request: { url: 'https://museum.test/audio' }, time: 310 },\n  { request: { url: 'https://museum.test/map' }, time: 205 }\n] } };\n// Uses fixed HAR total times in ms; no live requests, ties, or phase summing.\nfunction slowestMuseumRequest(har) {\n  const slowest = har.log.entries.reduce((best, entry) =>\n    entry.time > best.time ? entry : best);\n  return slowest.request.url + ' ' + slowest.time + ' ms';\n}\nconsole.log(slowestMuseumRequest(museumHar));",
      "partA": {
        "ask": "In Chrome DevTools, open Network, reload the page, and sort the Time column to investigate slow requests. `museumHar` is a fixed HAR-like export for a museum. What does `slowestMuseumRequest` print? Give URL, total, and unit on one line.",
        "accepted": [
          "https://museum.test/audio 310 ms"
        ]
      },
      "partB": {
        "ask": "What does the Network panel Initiator information help identify?",
        "options": [
          "The code or resource that triggered a recorded network request.",
          "The browser storage quota allocated to a recorded network response.",
          "The CSS layout dimensions computed for a recorded network resource.",
          "The server deployment version installed before a recorded network request."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-elements-l1-s3-q06",
      "topicId": "dbg-elements",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst theaterComputed = { display: 'block', visibility: 'hidden', opacity: '0' };\n// Checks this element's three style values; no ancestors, children, or layout.\nfunction theaterHiddenReasons(style) {\n  const reasons = [];\n  if (style.display === 'none') reasons.push('display:none');\n  if (style.visibility === 'hidden') reasons.push('visibility:hidden');\n  if (Number(style.opacity) === 0) reasons.push('opacity:0');\n  return reasons.join('\\n') || 'no listed reason';\n}\nconsole.log(theaterHiddenReasons(theaterComputed));",
      "partA": {
        "ask": "In Chrome DevTools, inspect the theater banner in Elements, open Computed, and check `display`, `visibility`, and `opacity`. `theaterComputed` stores those values. What does `theaterHiddenReasons` print? Give the lines in their printed order.",
        "accepted": [
          "visibility:hidden\nopacity:0"
        ]
      },
      "partB": {
        "ask": "What does the Computed pane show about a selected element?",
        "options": [
          "It lists stylesheet declarations before resolving competing property values.",
          "It lists JavaScript assignments queued for the next rendering update.",
          "It lists the resolved CSS property values after applying the cascade rules.",
          "It lists network response headers used to retrieve the stylesheet."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `theaterHiddenReasons` inspects `theaterComputed` and why it prints these reasons.",
        "keyPoints": [
          "`display` is `block`, so the `display:none` check does not match.",
          "`visibility` is `hidden`, which hides the element while retaining its layout space.",
          "`opacity` converts from the string `0` to numeric zero, making the element transparent.",
          "The helper reports matching reasons in check order and does not inspect ancestors."
        ],
        "modelAnswer": "`theaterHiddenReasons` checks the three values in `theaterComputed` in order. The `display` value is `block`, so that check adds nothing. The `visibility` value is `hidden`, and `opacity` converts to zero, so the helper adds those two reasons. It joins the reasons with a line break and does not model ancestors or other visibility causes."
      }
    },
    {
      "id": "dbg-application-l1-s3-q07",
      "topicId": "dbg-application",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst floristCookies = [\n  { name: 'bouquetSession', value: 'FAKE_SESSION', httpOnly: true },\n  { name: 'petalTheme', value: 'violet', httpOnly: false },\n  { name: 'stemCart', value: '2', httpOnly: false }\n];\n// Cookies are unexpired and scope-matched; models HttpOnly filtering, not order rules.\nfunction floristReadable(cookies) {\n  return cookies.filter(cookie => !cookie.httpOnly)\n    .map(cookie => cookie.name + '=' + cookie.value).join('; ');\n}\nconsole.log(floristReadable(floristCookies));",
      "partA": {
        "ask": "In Chrome DevTools, open Application, select Cookies for the florist origin, and inspect the HttpOnly column. These cookies already match the current page scope. What does `floristReadable` print as a `document.cookie`-style string? Use input order and separate pairs with a semicolon and space.",
        "accepted": [
          "petalTheme=violet; stemCart=2"
        ]
      },
      "partB": {
        "ask": "What does the `Secure` attribute on a cookie primarily restrict?",
        "options": [
          "It restricts the cookie to requests initiated from a matching page path.",
          "It restricts the cookie to transmission over a secure connection in normal use.",
          "It restricts the cookie to storage during the current browser tab session.",
          "It restricts the cookie to responses containing a matching content type."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-react-l1-s3-q08",
      "topicId": "dbg-react",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst galleryPrevious = ['portrait'];\nconst galleryMutated = galleryPrevious;\ngalleryMutated.push('landscape');\nconst galleryCopied = [...galleryPrevious, 'sketch'];\n// Models React's Object.is state comparison for arrays; no rendering or hooks.\nfunction galleryReferenceChanged(before, after) {\n  return !Object.is(before, after);\n}\nconsole.log('mutated=' + galleryReferenceChanged(galleryPrevious, galleryMutated));\nconsole.log('copied=' + galleryReferenceChanged(galleryPrevious, galleryCopied));",
      "partA": {
        "ask": "A gallery investigates array state updates. What do the two calls to `galleryReferenceChanged` print? Give the two labeled lines in order.",
        "accepted": [
          "mutated=false\ncopied=true"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a stable `key` on a React list item?",
        "options": [
          "It chooses the CSS specificity used when styling a rendered sibling.",
          "It stores the server response associated with a rendered list component.",
          "It determines the JavaScript type accepted by a rendered child component.",
          "It helps React match list items with their identities across renders."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-query-devtools-l1-s3-q09",
      "topicId": "dbg-query-devtools",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst ferryQuery = { retry: 3, fails: true };\n// Models one TanStack Query v5 browser fetch cycle; no delays or extra refetches.\nfunction ferryRequestCount(query) {\n  let requests = 0;\n  for (let attempt = 0; attempt <= query.retry; attempt++) {\n    requests++;\n    if (!query.fails) break;\n  }\n  return requests;\n}\nconsole.log(ferryRequestCount(ferryQuery));",
      "partA": {
        "ask": "A ferry timetable query fails on every attempt. `ferryQuery` models the default browser retry count of TanStack Query v5, even though this simulation runs in Node. What does `ferryRequestCount` print? Give one integer.",
        "accepted": [
          "4"
        ]
      },
      "partB": {
        "ask": "What does `staleTime` control in TanStack Query?",
        "options": [
          "How long a failed mutation waits before its rollback is scheduled.",
          "How long a disconnected request waits before transport is abandoned.",
          "How long fetched data stays fresh before it becomes stale.",
          "How long a query observer stays attached after a component unmounts."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-node-inspector-l1-s3-q10",
      "topicId": "dbg-node-inspector",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst planetariumScenarios = [\n  { name: 'sky-worker', running: true },\n  { name: 'dome-script', running: false },\n  { name: 'star-feed', running: true }\n];\n// Running targets already expose an inspector; no remote or process-ID setup.\nfunction planetariumMode(scenario) {\n  return scenario.running ? 'attach' : 'launch';\n}\nconsole.log(planetariumScenarios.map(scenario =>\n  scenario.name + ': ' + planetariumMode(scenario)).join('\\n'));",
      "partA": {
        "ask": "A planetarium wants VS Code to start scripts that are stopped and connect to inspector-ready scripts that are running. What does `planetariumMode` produce? Give all three labeled lines in order.",
        "accepted": [
          "sky-worker: attach\ndome-script: launch\nstar-feed: attach"
        ]
      },
      "partB": {
        "ask": "What does a line breakpoint let you do during an inspector session?",
        "options": [
          "It pauses execution at a chosen source line so you can inspect program state.",
          "It saves application memory into a file for comparison after shutdown.",
          "It rebuilds generated JavaScript from the original TypeScript source files.",
          "It forwards application requests through a proxy for inspecting HTTP headers."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `planetariumMode` chooses the mode for the three scenarios and what VS Code does in those modes.",
        "keyPoints": [
          "`running` is checked separately for each scenario.",
          "`sky-worker` and `star-feed` already run with an inspector, so they use `attach`.",
          "`dome-script` is stopped, so it uses `launch`.",
          "`attach` connects to a process; `launch` starts a program under the debugger."
        ],
        "modelAnswer": "`planetariumMode` reads `running` for each scenario. It chooses `attach` for `sky-worker` and `star-feed` because they already expose an inspector. It chooses `launch` for `dome-script` because that script needs to be started. VS Code connects to an existing process with `attach` and starts a program with `launch`."
      }
    },
    {
      "id": "dbg-express-l1-s3-q11",
      "topicId": "dbg-express",
      "set": 3,
      "environment": "node",
      "code": "// .cjs (Node.js 22+)\nconst express = require('express');\nconst supertest = require('supertest');\n// Exercises two real sends; catches the second error without another response.\nasync function cinemaDoubleSend() {\n  const cinemaApp = express();\n  let cinemaError;\n  cinemaApp.get('/seat', (req, res) => {\n    try {\n      res.status(409).send('Seat taken');\n      res.status(200).send('Seat booked');\n    } catch (error) { cinemaError = error.code; }\n  });\n  const cinemaReply = await supertest(cinemaApp).get('/seat');\n  return cinemaReply.status + '\\n' + cinemaError;\n}\ncinemaDoubleSend().then(result => console.log(result));",
      "partA": {
        "ask": "A cinema handler forgets to return after reporting a taken seat. What does `cinemaDoubleSend` print? Give the received HTTP status on the first line and the caught error code on the second.",
        "accepted": [
          "409\nERR_HTTP_HEADERS_SENT"
        ]
      },
      "partB": {
        "ask": "In an Express handler, what does `req` represent?",
        "options": [
          "It represents the outgoing response used to send headers and a body.",
          "It represents the incoming request carrying HTTP headers and submitted body data.",
          "It represents the route registry used to configure application URL patterns.",
          "It represents the next callback used to continue through middleware functions."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-api-tools-l1-s3-q12",
      "topicId": "dbg-api-tools",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst workshopExchanges = [\n  { status: 415, sent: 'text/plain', detail: 'JSON required' },\n  { status: 401, sent: 'no credentials', detail: 'Sign in required' },\n  { status: 400, sent: 'missing quantity', detail: 'Quantity required' },\n  { status: 404, sent: '/absent-tool', detail: 'Route not found' },\n  { status: 403, sent: 'member credentials', detail: 'Manager role required' }\n];\n// Classifies these explicit response hints; not a universal HTTP diagnosis.\nfunction workshopCause(exchange) {\n  if (exchange.status === 400 && exchange.detail === 'Quantity required') return 'missing field';\n  if (exchange.status === 401 && exchange.sent === 'no credentials') return 'missing authentication';\n  if (exchange.status === 403 && exchange.detail === 'Manager role required') return 'insufficient permission';\n  if (exchange.status === 404 && exchange.detail === 'Route not found') return 'wrong route';\n  if (exchange.status === 415 && exchange.sent === 'text/plain') return 'unsupported media type';\n  return 'inspect further';\n}\nconsole.log(workshopExchanges.map(exchange =>\n  exchange.status + ': ' + workshopCause(exchange)).join('\\n'));",
      "partA": {
        "ask": "A repair workshop records fixed request summaries and server replies from an API client. What does `workshopCause` report? Give the five labeled lines in input order.",
        "accepted": [
          "415: unsupported media type\n401: missing authentication\n400: missing field\n404: wrong route\n403: insufficient permission"
        ]
      },
      "partB": {
        "ask": "What is a request correlation ID useful for when investigating an API failure?",
        "options": [
          "It determines the permission role granted to the client making a request.",
          "It specifies the response media type requested by the client application.",
          "It chooses the server route used to process the incoming application request payload.",
          "It links related log entries to the same request across service boundaries."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-database-l1-s3-q13",
      "topicId": "dbg-database",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst seedDocument = { _id: { $oid: '0000000000000000000000a1' } };\nconst seedFilter = { _id: '0000000000000000000000a1' };\n// Treats a single $oid marker as ObjectId-like; no driver casting or DB access.\nfunction seedValueType(value) {\n  return typeof value === 'object' && value !== null && '$oid' in value\n    ? 'ObjectId-like' : typeof value;\n}\nfunction seedMismatch(filter, document) {\n  const wanted = seedValueType(filter._id);\n  const stored = seedValueType(document._id);\n  return wanted === stored ? 'same type' : wanted + ' != ' + stored;\n}\nconsole.log(seedMismatch(seedFilter, seedDocument));",
      "partA": {
        "ask": "A seed bank gets no result when matching an ID. What does `seedMismatch` print for `seedFilter` and `seedDocument`? Give the single line.",
        "accepted": [
          "string != ObjectId-like"
        ]
      },
      "partB": {
        "ask": "What is a projection used for in a database query?",
        "options": [
          "It selects which document fields appear in the returned database query results.",
          "It selects which storage engine persists the indexed collection records.",
          "It selects which account credentials authorize the incoming database connection.",
          "It selects which transaction boundary commits the pending document updates."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-async-l1-s3-q14",
      "topicId": "dbg-async",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst parcelRecord = { crates: 6 };\n// Uses an already-fulfilled promise to expose a missing await; no I/O or timers.\nfunction parcelTotal() {\n  const parcelResult = Promise.resolve(parcelRecord);\n  return (parcelResult.crates ?? 0) + 1;\n}\nconsole.log(parcelTotal());",
      "partA": {
        "ask": "A parcel counter forgets to await a lookup represented by `Promise.resolve`. What does `parcelTotal` print? Give one integer.",
        "accepted": [
          "1"
        ]
      },
      "partB": {
        "ask": "What is a `finally` block useful for around an asynchronous operation?",
        "options": [
          "It retries a rejected operation using a configurable delay policy.",
          "It converts a rejected promise into a supplied successful value.",
          "It runs cleanup after the guarded work succeeds or throws.",
          "It schedules an operation ahead of callbacks in the promise queue."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-sourcemaps-l1-s3-q15",
      "topicId": "dbg-sourcemaps",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst atlasBundle = [\n  'function tile(){return 2}',\n  '// source map uploaded separately',\n  '//# sourceMappingURL=maps/tiles.js.map',\n  ''\n].join('\\n');\n// Reads a trailing standalone //# directive; no strings, block comments, or loading.\nfunction atlasMapLink(text) {\n  for (const line of text.split(/\\r?\\n/).reverse()) {\n    if (!line.trim()) continue;\n    return line.match(/^\\s*\\/\\/# sourceMappingURL=(\\S+)\\s*$/)?.[1] ?? 'missing';\n  }\n  return 'missing';\n}\nconsole.log(atlasMapLink(atlasBundle));",
      "partA": {
        "ask": "A map publisher inspects the end of `atlasBundle`. What does `atlasMapLink` print? Give the relative map URL on one line.",
        "accepted": [
          "maps/tiles.js.map"
        ]
      },
      "partB": {
        "ask": "What information does a JavaScript source map provide to debugging tools?",
        "options": [
          "It describes which generated functions should run first during application startup.",
          "It describes which browser requests should share a cached JavaScript response.",
          "It describes which source variables should receive different values during execution.",
          "It describes how generated code positions correspond to original source positions."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-logs-l1-s3-q16",
      "topicId": "dbg-logs",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst vineyardLines = [\n  { level: 'debug', message: 'row scanned' },\n  { level: 'info', message: 'press ready' },\n  { level: 'warn', message: 'barrel low' },\n  { level: 'error', message: 'pump stopped' }\n];\nconst vineyardRanks = { debug: 20, info: 30, warn: 40, error: 50 };\n// Pino-style minimum severity for four valid levels; no logger package or env reads.\nfunction vineyardVisible(LOG_LEVEL) {\n  return vineyardLines.filter(line => vineyardRanks[line.level] >= vineyardRanks[LOG_LEVEL])\n    .map(line => line.message).join(' | ');\n}\nconsole.log('info: ' + vineyardVisible('info'));\nconsole.log('error: ' + vineyardVisible('error'));",
      "partA": {
        "ask": "A vineyard simulates two `LOG_LEVEL` settings with `vineyardVisible`. What does it print? Give both labeled lines, retaining the vertical-bar separators.",
        "accepted": [
          "info: press ready | barrel low | pump stopped\nerror: pump stopped"
        ]
      },
      "partB": {
        "ask": "What makes structured logs easier to search than unstructured message text?",
        "options": [
          "They place recent entries before older entries in a compressed archive.",
          "They store named fields that analysis tools can filter and group consistently.",
          "They choose shorter messages to reduce the disk space used by logs.",
          "They replace error details with a numeric application performance score."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-cors-auth-l1-s3-q17",
      "topicId": "dbg-cors-auth",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst harborRequest = { origin: 'https://harbor.test', credentials: 'include' };\nconst harborReplies = [\n  { 'access-control-allow-origin': '*', 'access-control-allow-credentials': 'true' },\n  { 'access-control-allow-origin': 'https://harbor.test' },\n  { 'access-control-allow-origin': 'https://harbor.test', 'access-control-allow-credentials': 'true' }\n];\n// Checks normalized headers for a credentialed simple GET; no preflight or cookie policy.\nfunction harborCorsIssue(request, response) {\n  if (response['access-control-allow-origin'] !== request.origin)\n    return 'Access-Control-Allow-Origin wrong';\n  if (request.credentials === 'include' && response['access-control-allow-credentials'] !== 'true')\n    return 'Access-Control-Allow-Credentials missing or wrong';\n  return 'CORS headers valid';\n}\nconsole.log(harborReplies.map(reply => harborCorsIssue(harborRequest, reply)).join('\\n'));",
      "partA": {
        "ask": "A harbor dashboard makes a credentialed cross-origin simple GET. What does `harborCorsIssue` print for the three fixed replies? Give all three lines in order.",
        "accepted": [
          "Access-Control-Allow-Origin wrong\nAccess-Control-Allow-Credentials missing or wrong\nCORS headers valid"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a browser CORS preflight request?",
        "options": [
          "It refreshes expired login credentials before the server reads application data.",
          "It downloads response content before deciding which local cache entry to use.",
          "It checks the server permission for a proposed cross-origin method and headers.",
          "It negotiates response compression before the browser creates a secure connection."
        ],
        "correct": 2
      }
    },
    {
      "id": "dbg-memory-l1-s3-q18",
      "topicId": "dbg-memory",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nimport { EventEmitter } from 'node:events';\n// Uses real repeated listener registrations; removal uses the same function identity.\nfunction aquariumListenerCount(cleanup) {\n  const aquariumBus = new EventEmitter();\n  const onTankReading = () => {};\n  for (let visit = 0; visit < 4; visit++) {\n    aquariumBus.on('reading', onTankReading);\n    if (cleanup) aquariumBus.off('reading', onTankReading);\n  }\n  return aquariumBus.listenerCount('reading');\n}\nconsole.log('without cleanup=' + aquariumListenerCount(false));\nconsole.log('with cleanup=' + aquariumListenerCount(true));",
      "partA": {
        "ask": "An aquarium repeatedly mounts a reading subscriber. What does `aquariumListenerCount` print with and without cleanup? Give both labeled lines in output order.",
        "accepted": [
          "without cleanup=4\nwith cleanup=0"
        ]
      },
      "partB": {
        "ask": "What can a heap snapshot help investigate in a memory leak?",
        "options": [
          "Which objects remain reachable and what references retain them.",
          "Which network endpoints responded slowly during the latest page load.",
          "Which stylesheet rules increased the size of the rendered document.",
          "Which source commits introduced compilation errors in the latest build."
        ],
        "correct": 0
      }
    },
    {
      "id": "dbg-env-l1-s3-q19",
      "topicId": "dbg-env",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst observatoryInstant = new Date('2025-01-15T20:00:00Z');\nconst observatoryZones = ['UTC', 'Asia/Kolkata'];\n// Formats a fixed instant in explicit zones; no host timezone or current clock.\nfunction observatoryClock(zone) {\n  const formatter = new Intl.DateTimeFormat('en-GB', {\n    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',\n    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'\n  });\n  const parts = Object.fromEntries(formatter.formatToParts(observatoryInstant)\n    .map(part => [part.type, part.value]));\n  return parts.year + '-' + parts.month + '-' + parts.day + ' ' + parts.hour + ':' + parts.minute;\n}\nconsole.log(observatoryZones.map(zone => zone + ': ' + observatoryClock(zone)).join('\\n'));",
      "partA": {
        "ask": "An observatory compares two explicit time zones for `observatoryInstant`. What does `observatoryClock` print? Give both labeled lines in the displayed date and time format.",
        "accepted": [
          "UTC: 2025-01-15 20:00\nAsia/Kolkata: 2025-01-16 01:30"
        ]
      },
      "partB": {
        "ask": "How are configured environment variable values represented in Node.js `process.env`?",
        "options": [
          "They are represented as booleans when their text matches a boolean literal.",
          "They are represented as numbers when their text matches a numeric literal.",
          "They are represented as objects when their text matches a JSON document.",
          "They are represented as strings when an environment variable has a value."
        ],
        "correct": 3
      }
    },
    {
      "id": "dbg-bisect-l1-s3-q20",
      "topicId": "dbg-bisect",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nconst millTranscript = [\n  { index: 0, result: 'good' }, { index: 12, result: 'bad' },\n  { index: 6, result: 'bad' }, { index: 3, result: 'good' },\n  { index: 4, result: 'good' }, { index: 5, result: 'bad' }\n];\n// Linear history with one good-to-bad transition; no merges, skips, or flaky checks.\nfunction millFirstBad(transcript) {\n  let lastGood = -1;\n  let firstBad = Infinity;\n  for (const entry of transcript) {\n    if (entry.result === 'good') lastGood = Math.max(lastGood, entry.index);\n    if (entry.result === 'bad') firstBad = Math.min(firstBad, entry.index);\n  }\n  return firstBad === lastGood + 1 ? firstBad : 'not isolated';\n}\nconsole.log(millFirstBad(millTranscript));",
      "partA": {
        "ask": "A flour mill records a completed bisect session over a linear history with zero-based indices and a single regression. What does `millFirstBad` print? Give the first bad index as one integer.",
        "accepted": [
          "5"
        ]
      },
      "partB": {
        "ask": "What does `git bisect reset` do after an investigation?",
        "options": [
          "It records the checked revision as bad and narrows the current search range.",
          "It ends the bisect session and returns to the previously checked-out revision.",
          "It creates a repair commit by reverting the revision identified as faulty.",
          "It removes the faulty revision and its descendants from the branch history."
        ],
        "correct": 1
      }
    },
    {
      "id": "dbg-tests-l1-s3-q21",
      "topicId": "dbg-tests",
      "set": 3,
      "environment": "node",
      "code": "// .mjs (Node.js 22+)\nimport console from 'node:console';\nlet badgeAssertionRan = false;\nfunction badgeCheckLater() {\n  return Promise.resolve().then(() => { badgeAssertionRan = true; });\n}\nfunction badgeForgottenAwait() {\n  badgeCheckLater();\n}\n// Models completion tracking for sync success or returned promises; no late failures.\nfunction badgeRunner(body) {\n  const returned = body();\n  return returned instanceof Promise ? 'waiting' : 'passed';\n}\nconsole.log(badgeRunner(badgeForgottenAwait) + ' checked=' + badgeAssertionRan);\nawait Promise.resolve();\nconsole.log('after microtask: checked=' + badgeAssertionRan);",
      "partA": {
        "ask": "A badge service test forgets to await or return `badgeCheckLater`. What does the simplified `badgeRunner` example print? Give both lines, including the check flags.",
        "accepted": [
          "passed checked=false\nafter microtask: checked=true"
        ]
      },
      "partB": {
        "ask": "Why should tests create fresh mutable fixture state when practical?",
        "options": [
          "It makes network requests finish in the same order across separate test runs.",
          "It makes test assertions independent of the programming language in use.",
          "It reduces interference from state changes made by previously executed tests.",
          "It reduces the number of test cases needed to cover separate code branches."
        ],
        "correct": 2
      }
    }
  ],
};
