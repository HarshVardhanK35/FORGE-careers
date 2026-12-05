// Web performance, level 2 (intermediate): 3 sets of 18 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const WEB_PERFORMANCE_LEVEL_2: QuestionBank = {
  skillId: "web-performance",
  level: 2,
  questions: [
    {
      "id": "wp-vitals-l2-s1-q01",
      "topicId": "wp-vitals",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst bakery = { impact: 0.6, distance: 0.25,\n  symptoms: ['jumping text', 'slow big image', 'laggy button'] };\n// One eligible shift and symptom labels; not full CLS session aggregation.\nfunction diagnoseBakery(report) {\n  const metrics = { 'slow big image': 'LCP', 'laggy button': 'INP', 'jumping text': 'CLS' };\n  return [(report.impact * report.distance).toFixed(2),\n    report.symptoms.map(s => metrics[s]).join(' ')].join('\\n');\n}\nconsole.log(diagnoseBakery(bakery));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "0.15\nCLS LCP INP"
        ]
      },
      "partB": {
        "ask": "Which data source supports a Core Web Vitals assessment of actual visitors?",
        "options": [
          "A scripted local trace summarized by its fastest successful navigation.",
          "A server access log summarized by its average response body transfer.",
          "A field dataset evaluated at its seventy-fifth percentile of page loads.",
          "A screenshot audit summarized by its median visual comparison score."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step how `diagnoseBakery` computes the score and labels the symptoms.",
        "keyPoints": [
          "Multiply `bakery.impact` by `bakery.distance`.",
          "`toFixed(2)` formats the score as two decimal places.",
          "The symptom lookup preserves the order in `bakery.symptoms`.",
          "A single shift score does not aggregate CLS session windows."
        ],
        "modelAnswer": "`diagnoseBakery` multiplies the two fractions to obtain 0.15. It formats this single shift score to two decimal places. It then maps the symptoms in their original order to CLS, LCP, and INP. The helper reports a single shift rather than computing a complete CLS value."
      }
    },
    {
      "id": "wp-lab-tools-l2-s1-q02",
      "topicId": "wp-lab-tools",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst ticketTasks = [50, 85, 20, 120];\nconst ticketScores = [93, 65, 81];\n// Tasks are inside the TBT measurement window; scores are a three-run summary.\nfunction summarizeTickets(tasks, scores) {\n  const long = tasks.filter(ms => ms > 50);\n  const sorted = [...scores].sort((a, b) => a - b);\n  return ['long=' + long.length + ' tbt=' + long.reduce((n, ms) => n + ms - 50, 0),\n    'median=' + sorted[1] + ' best=' + sorted[2]].join('\\n');\n}\nconsole.log(summarizeTickets(ticketTasks, ticketScores));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "long=2 tbt=105\nmedian=81 best=93"
        ]
      },
      "partB": {
        "ask": "Why can a lab performance score differ from a field performance report?",
        "options": [
          "The lab run uses a controlled setup; field data reflects actual visits.",
          "The lab run measures server logs; field data reflects compiled bundles.",
          "The lab run estimates SEO quality; field data reflects image metadata.",
          "The lab run counts source files; field data reflects deployed CSS rules."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-rum-l2-s1-q03",
      "topicId": "wp-rum",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst libraryReleases = [\n  { name: 'catalog', before: [100, 150, 180, 200], after: [100, 180, 230, 250] },\n  { name: 'search', before: [120, 160, 190], after: [120, 200, 240] }\n];\n// Nearest-rank p75; local policy needs >=4 per group and a rise >30 ms.\n// This sample-size policy is a teaching rule, not statistical confidence.\nfunction compareLibrary(row) {\n  if (Math.min(row.before.length, row.after.length) < 4) return row.name + ':insufficient';\n  const p75 = values => [...values].sort((a, b) => a - b)[Math.ceil(values.length * 0.75) - 1];\n  const delta = p75(row.after) - p75(row.before);\n  return row.name + ':' + delta + ':' + (delta > 30 ? 'regression' : 'stable');\n}\nconsole.log(libraryReleases.map(compareLibrary).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "catalog:50:regression\nsearch:insufficient"
        ]
      },
      "partB": {
        "ask": "Why segment real-user measurements by device class when comparing releases?",
        "options": [
          "It replaces the need to gather observations across a release window.",
          "It turns individual interaction durations into server response times.",
          "It converts field observations into repeatable local benchmark runs.",
          "It reduces the confounding effect of changes in the visitor device mix."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-crp-l2-s1-q04",
      "topicId": "wp-crp",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst galleryScripts = [{ name: 'frame', mode: 'async', ready: 20 },\n  { name: 'caption', mode: 'defer', ready: 10 }];\nconst galleryLinks = [{ name: 'base', media: 'all' },\n  { name: 'poster', media: 'all', convert: true }, { name: 'paper', media: 'print' }];\n// External classic scripts call document.getElementById('art') at execution.\n// Element parsed at 60, parsing ends at 100; screen media, no CSS overrides.\nfunction inspectGallery(scripts, links) {\n  const calls = scripts.map(s => s.name + ':' +\n    ((s.mode === 'defer' ? Math.max(100, s.ready) : s.ready) >= 60));\n  const updated = links.map(l => ({ ...l, media: l.convert ? 'print' : l.media }));\n  return [calls.join(' '), 'blocking=' + updated.filter(l => l.media === 'all').map(l => l.name).join(',')].join('\\n');\n}\nconsole.log(inspectGallery(galleryScripts, galleryLinks));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "frame:false caption:true\nblocking=base"
        ]
      },
      "partB": {
        "ask": "How does an external module script normally participate in page loading?",
        "options": [
          "It uses the classic script parser pause before downloading its imports.",
          "It has deferred execution by default and resolves its module imports.",
          "It executes in a worker context and communicates through DOM events.",
          "It runs as an inline style dependency during the first layout calculation."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-network-l2-s1-q05",
      "topicId": "wp-network",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst orchardResponses = [\n  { name: 'menu', type: 'text/html; charset=utf-8', headers: { 'Content-Encoding': 'br', Vary: 'Origin' } },\n  { name: 'stock', type: 'application/json', headers: { 'Content-Encoding': 'gzip', Vary: 'Origin, ACCEPT-ENCODING' } },\n  { name: 'fruit', type: 'image/jpeg', headers: {} }\n];\n// Limited MIME allowlist, case-insensitive header tokens; assumes encoding negotiation.\n// Flags cache risk, not an actual cache lookup; no size or CPU threshold model.\nfunction inspectOrchard(rows) {\n  return rows.map(r => {\n    const mime = r.type.split(';')[0].trim();\n    const compress = mime.startsWith('text/') || ['application/json', 'application/javascript', 'image/svg+xml'].includes(mime);\n    const headers = Object.fromEntries(Object.entries(r.headers).map(([k, v]) => [k.toLowerCase(), v.toLowerCase()]));\n    const enc = (headers['content-encoding'] || 'identity').split(',').map(s => s.trim());\n    const vary = (headers.vary || '').split(',').map(s => s.trim());\n    const risk = enc.some(e => e !== 'identity') && !vary.includes('accept-encoding') && !vary.includes('*');\n    return r.name + ':' + compress + ':' + risk;\n  }).join('\\n');\n}\nconsole.log(inspectOrchard(orchardResponses));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "menu:true:true\nstock:true:false\nfruit:false:false"
        ]
      },
      "partB": {
        "ask": "What is a typical benefit of Brotli when compared with gzip for web text?",
        "options": [
          "It tends to replace image resizing for photos displayed in small cards.",
          "It tends to remove JavaScript execution work from the browser main thread.",
          "It tends to provide cache validation without response validator headers.",
          "It tends to produce smaller transferred text payloads than gzip compression does."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-hints-l2-s1-q06",
      "topicId": "wp-hints",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst museumHints = ['https://art.museum.test/a', 'https://font.museum.test/x',\n  'https://art.museum.test/b', 'https://video.museum.test/v'];\nconst museumQueue = [{ name: 'tour', priority: 'low' }, { name: 'map', priority: 'default' },\n  { name: 'hero', priority: 'high' }, { name: 'audio', priority: 'default' }];\n// Local limit 2 origins; toy queue high > default > low, ties in input order.\n// Browser scheduling also depends on type, discovery, and available connections.\nfunction planMuseum(hints, queue) {\n  const count = new Set(hints.map(url => new URL(url).origin)).size;\n  const rank = { high: 0, default: 1, low: 2 };\n  const ordered = [...queue].sort((a, b) => rank[a.priority] - rank[b.priority]);\n  return [count + ' ' + (count > 2 ? 'over-limit' : 'within-limit'),\n    ordered.map(r => r.name).join(' ')].join('\\n');\n}\nconsole.log(planMuseum(museumHints, museumQueue));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "3 over-limit\nhero map audio tour"
        ]
      },
      "partB": {
        "ask": "How does a preload hint differ from a preconnect hint?",
        "options": [
          "Preload validates a stored response; preconnect obtains its new body.",
          "Preload delays script execution; preconnect defers stylesheet parsing.",
          "Preload starts a resource fetch; preconnect prepares an origin connection.",
          "Preload reserves image geometry; preconnect selects a responsive source."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step how `planMuseum` counts connections and orders the resource list.",
        "keyPoints": [
          "`new URL(url).origin` removes path differences.",
          "`Set` leaves three distinct origins, exceeding the local limit of two.",
          "`rank` places high before default before low.",
          "The two default entries retain their input order."
        ],
        "modelAnswer": "`planMuseum` extracts origins and removes the duplicate art origin. Three origins exceed the stated limit of two. It sorts a copied queue using the explicit priority ranks. The map and audio entries keep their relative order because the sort is stable."
      }
    },
    {
      "id": "wp-caching-l2-s1-q07",
      "topicId": "wp-caching",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst harborLog = ['hit', 'miss', 'hit', 'hit', 'miss'];\nconst harborCopies = [{ name: 'chart', control: 'public, max-age=120', age: 119 },\n  { name: 'tide', control: 'max-age=120', age: 120 }];\n// Request-count hit ratio; age is current age in seconds at the decision point.\n// Positive max-age, no s-maxage/no-cache or other overriding directives.\nfunction auditHarbor(log, copies) {\n  const ratio = log.filter(value => value === 'hit').length / log.length;\n  const states = copies.map(c => c.name + ':' +\n    (c.age < Number(c.control.match(/max-age=(\\d+)/)[1]) ? 'fresh' : 'stale'));\n  return [(ratio * 100).toFixed(0) + '%', states.join(' ')].join('\\n');\n}\nconsole.log(auditHarbor(harborLog, harborCopies));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "60%\nchart:fresh tide:stale"
        ]
      },
      "partB": {
        "ask": "Which cache policy fits content-hashed assets alongside frequently updated HTML?",
        "options": [
          "Use long immutable asset freshness and make the HTML response revalidate.",
          "Use short asset freshness and mark the HTML response as immutable for a year.",
          "Use response body size as asset freshness and disable HTML version checks.",
          "Use HTML document age for asset freshness and drop HTML response validators."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-bundle-l2-s1-q08",
      "topicId": "wp-bundle",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst floristStats = [{ name: 'shell', kib: 70 }, { name: 'calendar', kib: 95 },\n  { name: 'checkout', kib: 25 }];\n// Additive uncompressed KiB report; replacement has equivalent required features.\n// No shared chunks, tree-shaking estimates, or compression ratios.\nfunction budgetFlorist(stats, limit, replacement) {\n  const total = stats.reduce((sum, part) => sum + part.kib, 0);\n  const saving = stats.find(part => part.name === 'calendar').kib - replacement;\n  return ['before=' + total + ' over=' + Math.max(0, total - limit),\n    'saving=' + saving + ' after=' + (total - saving) + ' over=' + Math.max(0, total - saving - limit)].join('\\n');\n}\nconsole.log(budgetFlorist(floristStats, 150, 30));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "before=190 over=40\nsaving=65 after=125 over=0"
        ]
      },
      "partB": {
        "ask": "Why do ES modules help a bundler perform tree shaking?",
        "options": [
          "Their runtime exports are enumerated after the application finishes rendering.",
          "Their static imports and exports let tooling analyze unused module bindings.",
          "Their module wrappers move unused functions into a separate browser worker.",
          "Their source maps describe which exports are absent from deployed HTML pages."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-split-l2-s1-q09",
      "topicId": "wp-split",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst cinemaChunks = [{ name: 'seats', failFirst: true }, { name: 'trailer', failFirst: false }];\nconst cinemaAttempts = new Map();\n// Fixed promise-based loader stand-in; one retry, no network or measured delays.\nasync function loadCinema(chunk) {\n  for (let attempt = 1; attempt <= 2; attempt++) {\n    cinemaAttempts.set(chunk.name, attempt);\n    try {\n      await Promise.resolve();\n      if (chunk.failFirst && attempt === 1) throw new Error('chunk unavailable');\n      return chunk.name + ':ok';\n    } catch (error) { if (attempt === 2) throw error; }\n  }\n}\nconst cinemaResults = await Promise.all(cinemaChunks.map(loadCinema));\nconsole.log(cinemaResults.join(' '));\nconsole.log(cinemaChunks.map(c => c.name + '=' + cinemaAttempts.get(c.name)).join(' '));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "seats:ok trailer:ok\nseats=2 trailer=1"
        ]
      },
      "partB": {
        "ask": "What is a likely tradeoff when moving an infrequently used view into a lazy chunk?",
        "options": [
          "Initial CSS can disappear, while first use reconstructs the document styles.",
          "Initial JavaScript can shrink, while first use may wait for a chunk download.",
          "Initial API data can grow, while first use skips the route authentication step.",
          "Initial HTML can become cached, while first use bypasses module evaluation."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-mainthread-l2-s1-q10",
      "topicId": "wp-mainthread",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs).\nconst { Worker, isMainThread, parentPort } = require('node:worker_threads');\n// Node worker analogue of CPU offloading; transfer a standalone ArrayBuffer.\n// Output order follows message handling, not a claim about CPU scheduling.\nfunction sumObservatory(buffer) {\n  let sum = 0;\n  for (let n = 1; n <= 1000000; n++) sum += n;\n  return sum + ':' + buffer.byteLength;\n}\nif (isMainThread) {\n  const observatoryBuffer = new ArrayBuffer(16);\n  const observatoryWorker = new Worker(__filename);\n  observatoryWorker.once('message', value => console.log('worker=' + value));\n  observatoryWorker.once('error', error => { throw error; });\n  console.log('main first');\n  console.log('before=' + observatoryBuffer.byteLength);\n  observatoryWorker.postMessage(observatoryBuffer, [observatoryBuffer]);\n  console.log('after=' + observatoryBuffer.byteLength);\n} else {\n  parentPort.once('message', buffer => {\n    parentPort.postMessage(sumObservatory(buffer));\n    parentPort.close();\n  });\n}",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "main first\nbefore=16\nafter=0\nworker=500000500000:16"
        ]
      },
      "partB": {
        "ask": "Which constraint matters when moving browser work to a Web Worker?",
        "options": [
          "The worker shares the document tree and relies on CSS rules to isolate writes.",
          "The worker receives DOM methods through its message port during creation.",
          "The worker renders page elements through its separate document layout tree.",
          "The worker lacks DOM access and sends results to the main thread by messages."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-thirdparty-l2-s1-q11",
      "topicId": "wp-thirdparty",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst clinicAssets = [\n  { owner: 'clinic', url: 'https://clinic.test/app.js', kb: 80, early: true },\n  { owner: 'chat', url: 'https://chat.vendor.test/widget.js', kb: 45, early: true },\n  { owner: 'stats', url: 'https://stats.vendor.test/a.js', kb: 20, early: true },\n  { owner: 'stats', url: 'https://stats.vendor.test/b.js', kb: 10, early: true },\n  { owner: 'video', url: 'https://film.vendor.test/player.js', kb: 60, early: false }\n];\n// Additive fixed KB; preconnect policy: retained, early, cross-origin resources.\n// No browser connection reuse or indirect dependency model.\nfunction trimClinic(rows) {\n  const kept = rows.filter(r => r.owner !== 'chat');\n  const weight = list => list.reduce((sum, r) => sum + r.kb, 0);\n  const origins = new Set(kept.filter(r => r.early && new URL(r.url).origin !== 'https://clinic.test')\n    .map(r => new URL(r.url).origin));\n  return [weight(rows) + '->' + weight(kept), 'preconnect=' + origins.size].join('\\n');\n}\nconsole.log(trimClinic(clinicAssets));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "215->170\npreconnect=1"
        ]
      },
      "partB": {
        "ask": "Why can a small third-party script still harm interaction responsiveness?",
        "options": [
          "Its transfer size determines the browser layout shift session window length.",
          "Its origin name selects the interaction timing threshold used by the browser.",
          "Its callbacks can perform costly synchronous work on the page main thread.",
          "Its cache lifetime changes the number of frames in the display refresh cycle."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step how `trimClinic` changes the weight and chooses preconnect origins.",
        "keyPoints": [
          "`kept` excludes the chat provider.",
          "`weight` sums the listed KB before and after removal.",
          "Early same-origin resources do not enter `origins`.",
          "Two stats resources share one origin; the video resource is not early."
        ],
        "modelAnswer": "`trimClinic` removes the chat resource, subtracting 45 KB from the original 215 KB. It then considers the retained resources marked early. The clinic resource is same-origin and does not qualify under the stated policy. The two stats resources collapse to one origin, while the later video resource is excluded."
      }
    },
    {
      "id": "wp-images-l2-s1-q12",
      "topicId": "wp-images",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst travelMarkup = '<img id=\"summit\" width=\"1200\" height=\"800\" loading=\"lazy\">' +\n  '<img id=\"trail\" width=\"400\">';\nconst travelSizes = [{ name: 'summit', natural: [1200, 800], shown: [600, 400] },\n  { name: 'trail', natural: [400, 300], shown: [200, 150] }];\n// Controlled flat lowercase tags, double-quoted attributes; not an HTML parser.\n// Dimensions are explicit positive attributes; pixel comparison assumes DPR 1.\nfunction auditTravel(html, sizes) {\n  const warnings = [...html.matchAll(/<img\\b[^>]*>/g)].flatMap(([tag]) => {\n    const id = tag.match(/id=\"([^\"]+)\"/)[1];\n    const flags = [];\n    if (!/\\bwidth=\"[1-9]\\d*\"/.test(tag) || !/\\bheight=\"[1-9]\\d*\"/.test(tag)) flags.push(id + ':dimensions');\n    if (id === 'summit' && /\\bloading=\"lazy\"/.test(tag)) flags.push(id + ':lazy-LCP');\n    return flags;\n  });\n  const pixels = sizes.map(s => s.name + ':' + Math.max(0,\n    s.natural[0] * s.natural[1] - s.shown[0] * s.shown[1]));\n  return [warnings.join(' '), pixels.join(' ')].join('\\n');\n}\nconsole.log(auditTravel(travelMarkup, travelSizes));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "summit:lazy-LCP trail:dimensions\nsummit:720000 trail:90000"
        ]
      },
      "partB": {
        "ask": "What does the `sizes` attribute contribute when using width-descriptor `srcset`?",
        "options": [
          "It declares the intended layout width used to help choose a source candidate.",
          "It declares the original image height used to compute the intrinsic aspect ratio.",
          "It declares the compression quality used when the browser generates candidates.",
          "It declares the cache lifetime used for the selected responsive image candidate."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-layout-l2-s1-q13",
      "topicId": "wp-layout",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst schoolMarkup = '<img id=\"badge\" width=\"80\" height=\"80\">' +\n  '<iframe id=\"lesson\" width=\"640\"></iframe><img id=\"notice\">';\nconst schoolCauses = [{ name: 'banner', kind: 'insert-above' },\n  { name: 'badge-motion', kind: 'transform' }, { name: 'fade', kind: 'opacity' },\n  { name: 'unreserved-photo', kind: 'grow-above' }];\n// Flat controlled tags, no CSS sizing fallback; not a complete HTML/CSS audit.\n// Existing visible content moves for insert/grow-above; no recent user input.\nfunction inspectSchool(html, causes) {\n  const missing = [...html.matchAll(/<(?:img|iframe)\\b[^>]*>/g)]\n    .filter(([tag]) => !/\\bwidth=\"[1-9]\\d*\"/.test(tag) || !/\\bheight=\"[1-9]\\d*\"/.test(tag))\n    .map(([tag]) => tag.match(/id=\"([^\"]+)\"/)[1]);\n  const moves = new Set(['insert-above', 'grow-above']);\n  return [missing.join(' '), causes.map(c => c.name + ':' + moves.has(c.kind)).join(' ')].join('\\n');\n}\nconsole.log(inspectSchool(schoolMarkup, schoolCauses));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "lesson notice\nbanner:true badge-motion:false fade:false unreserved-photo:true"
        ]
      },
      "partB": {
        "ask": "How does reserving an aspect ratio for an unloaded image improve stability?",
        "options": [
          "It lets image compression reduce the dimensions of adjacent text blocks.",
          "It lets compositing skip image decoding during the first scroll interaction.",
          "It lets caching validate the image without checking a response validator.",
          "It lets layout reserve space before the intrinsic image dimensions arrive."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-fonts-l2-s1-q14",
      "topicId": "wp-fonts",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst theaterPreloads = [{ name: 'script-face', as: 'font', crossorigin: false },\n  { name: 'symbol-face', as: 'fetch', crossorigin: true },\n  { name: 'title-face', as: 'font', crossorigin: true }];\nconst theaterNeeds = [{ name: 'body', need: 'fallback-then-swap' },\n  { name: 'icons', need: 'brief-block-no-late-swap' },\n  { name: 'logo', need: 'block-then-swap' }];\n// Scenario policy, not universal font-role advice; periods are browser-chosen.\n// Preload records model rel=preload links; no URL/type matching audit.\nfunction planTheater(links, needs) {\n  const values = { 'fallback-then-swap': 'swap', 'brief-block-no-late-swap': 'optional', 'block-then-swap': 'block' };\n  return [links.map(l => l.name + ':' + (l.as === 'font' && l.crossorigin)).join(' '),\n    needs.map(n => n.name + ':' + values[n.need]).join(' ')].join('\\n');\n}\nconsole.log(planTheater(theaterPreloads, theaterNeeds));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "script-face:false symbol-face:false title-face:true\nbody:swap icons:optional logo:block"
        ]
      },
      "partB": {
        "ask": "How can font subsetting reduce the cost of delivering a web font?",
        "options": [
          "It converts the font outlines into layout placeholders used during image decode.",
          "It removes glyphs beyond the chosen character set from the delivered font file.",
          "It converts font files into stylesheet rules that bypass the glyph rasterizer.",
          "It removes fallback fonts from the operating system after the page is rendered."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-lists-l2-s1-q15",
      "topicId": "wp-lists",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst marketItems = [9, 8, 7, 6, 5, 4];\n// Descending unique IDs, page size 3, single insertion above the saved cursor.\n// N+1: one list query plus one detail query per row; joined batch: one query total.\nfunction paginateMarket(items) {\n  const firstPage = items.slice(0, 3);\n  const cursor = firstPage.at(-1);\n  const changed = [10, ...items];\n  const offsetPage = changed.slice(3, 6);\n  const cursorPage = changed.filter(id => id < cursor).slice(0, 3);\n  return ['queries=' + (1 + firstPage.length) + ' batch=1',\n    'offset=' + offsetPage.join(',') + ' cursor=' + cursorPage.join(',')].join('\\n');\n}\nconsole.log(paginateMarket(marketItems));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "queries=4 batch=1\noffset=7,6,5 cursor=6,5,4"
        ]
      },
      "partB": {
        "ask": "What does list virtualization change in a large scrolling interface?",
        "options": [
          "It renders a viewport window of rows with a small extra overscan region.",
          "It combines related detail queries into a joined database response per page.",
          "It replaces page cursors with offsets derived from the vertical scroll position.",
          "It caches rendered row screenshots to eliminate updates to changed row data."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-server-l2-s1-q16",
      "topicId": "wp-server",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst archivePlan = { stage: 'COLLSCAN', filter: { shelf: 'blue' },\n  indexes: ['_id'], examined: 900, returned: 2 };\nconst archiveRows = [{ id: 1, title: 'Atlas', notes: 'old map' },\n  { id: 2, title: 'Diary', notes: 'ink' }];\n// Flat explain-like model; missing index comes from explicit index inventory.\n// COLLSCAN alone does not prove an index is absent. ASCII JSON lengths are bytes.\nfunction inspectArchive(plan, rows) {\n  const missing = !plan.indexes.includes('shelf');\n  const slim = rows.map(({ id, title }) => ({ id, title }));\n  return [plan.stage + ' missing=' + missing,\n    JSON.stringify(rows).length + '->' + JSON.stringify(slim).length].join('\\n');\n}\nconsole.log(inspectArchive(archivePlan, archiveRows));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "COLLSCAN missing=true\n83->51"
        ]
      },
      "partB": {
        "ask": "What does Time to First Byte describe for a navigation request?",
        "options": [
          "The interval from first paint until the largest visible image finishes decoding.",
          "The interval from the first user input until its resulting frame is presented.",
          "The interval from a navigation start until the first response byte is received.",
          "The interval from parsing completion until deferred script execution finishes."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step how `inspectArchive` checks the plan and compares payload sizes.",
        "keyPoints": [
          "`archivePlan.stage` is reported as `COLLSCAN`.",
          "The explicit `indexes` inventory lacks the filtered `shelf` field.",
          "`slim` keeps `id` and `title`, dropping `notes`.",
          "`JSON.stringify` lengths compare the two ASCII payloads."
        ],
        "modelAnswer": "`inspectArchive` reports the collection-scan stage from the supplied plan. It checks the explicit index inventory to find that the `shelf` index is missing. It creates a projected array retaining `id` and `title`. It serializes the original and projected arrays and prints their lengths, which also equal byte counts for these ASCII values."
      }
    },
    {
      "id": "wp-sw-l2-s1-q17",
      "topicId": "wp-sw",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst gardenRequests = [{ name: 'style', type: 'static', method: 'GET', cached: true },\n  { name: 'home', type: 'html', method: 'GET', cached: false },\n  { name: 'beds', type: 'api', method: 'GET', cached: true },\n  { name: 'booking', type: 'api', method: 'POST', cached: false }];\n// Local route policy; network fails, with no offline shell or mutation queue.\n// Cache entries are valid matching responses; background errors are handled.\nfunction offlineGarden(requests) {\n  const routes = { static: 'cache-first', html: 'network-first', api: 'stale-while-revalidate' };\n  return requests.map(r => {\n    const strategy = r.method === 'POST' ? 'network-only' : routes[r.type];\n    const succeeds = strategy !== 'network-only' && r.cached;\n    return r.name + ':' + strategy + ':' + (succeeds ? 'ok' : 'fail');\n  }).join('\\n');\n}\nconsole.log(offlineGarden(gardenRequests));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "style:cache-first:ok\nhome:network-first:fail\nbeds:stale-while-revalidate:ok\nbooking:network-only:fail"
        ]
      },
      "partB": {
        "ask": "How does a newly installed service worker usually take control during an update?",
        "options": [
          "It replaces the document JavaScript heap during the install event handler.",
          "It may wait while the earlier worker still controls open client pages.",
          "It transfers the earlier worker cache entries into the browser HTTP cache.",
          "It reruns pending page form submissions before activating the new version."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-crp-l2-s1-q18",
      "topicId": "wp-crp",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs).\nimport \"node:assert/strict\";\nconst festivalTags = [\n  { name: 'gate', mode: 'none', ready: 30, duration: 5 },\n  { name: 'lineup', mode: 'defer', ready: 80, duration: 4 },\n  { name: 'sponsor', mode: 'async', ready: 40, duration: 3 },\n  { name: 'tickets', mode: 'defer', ready: 50, duration: 2 }\n];\n// External classics discovered at 0; one blocking script first, then zero-cost tags.\n// Async ready after blocking script but before parse end; no CSS, ties, or overlap.\n// Remaining HTML needs 20 ms of parser work; scripts use fixed durations.\nfunction timelineFestival(tags) {\n  const blocking = tags.find(s => s.mode === 'none');\n  let clock = blocking.ready + blocking.duration;\n  let remaining = 20;\n  const order = [blocking.name];\n  for (const script of tags.filter(s => s.mode === 'async').sort((a, b) => a.ready - b.ready)) {\n    remaining -= script.ready - clock;\n    clock = script.ready + script.duration;\n    order.push(script.name);\n  }\n  const parseEnd = clock + remaining;\n  clock = parseEnd;\n  for (const script of tags.filter(s => s.mode === 'defer')) {\n    clock = Math.max(clock, script.ready) + script.duration;\n    order.push(script.name);\n  }\n  return [order.join(' '), 'parse=' + parseEnd + ' DCL=' + clock].join('\\n');\n}\nconsole.log(timelineFestival(festivalTags));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "gate sponsor lineup tickets\nparse=58 DCL=86"
        ]
      },
      "partB": {
        "ask": "How does DOMContentLoaded differ from the window load event?",
        "options": [
          "DOMContentLoaded follows parsing and deferred scripts; load also waits for images.",
          "DOMContentLoaded waits for image decoding; load waits for inline event handlers.",
          "DOMContentLoaded waits for a navigation response; load waits for HTML tokenizing.",
          "DOMContentLoaded follows worker activation; load waits for response validation."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-vitals-l2-s2-q01",
      "topicId": "wp-vitals",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst bakerySymptoms = ['slow big image', 'laggy button', 'jumping text'];\nconst bakeryLoads = { LCP: [2400, 2500, 4100, 1800], INP: [200, 201, 500, 120], CLS: [0.1, 0.11, 0.26, 0.02] };\n// Given the image is the LCP element; per-metric good shares, not a p75 assessment.\nfunction bakeryReport(symptoms, loads) {\n  const metrics = { 'slow big image': 'LCP', 'laggy button': 'INP', 'jumping text': 'CLS' };\n  const limits = { LCP: 2500, INP: 200, CLS: 0.1 };\n  return symptoms.map(s => {\n    const m = metrics[s], good = loads[m].filter(v => v <= limits[m]).length;\n    return m + ':' + (100 * good / loads[m].length) + '%';\n  });\n}\nassert.equal(bakerySymptoms.length, 3);\nconsole.log(bakeryReport(bakerySymptoms, bakeryLoads).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "LCP:75%\nINP:50%\nCLS:50%"
        ]
      },
      "partB": {
        "ask": "What population summary is used to assess Core Web Vitals?",
        "options": [
          "The mean across page loads, grouped by deployment version.",
          "The best recorded page load, grouped by connection speed.",
          "The 75th percentile of real loads, segmented by device class.",
          "The median of synthetic runs, segmented by browser version."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the program does and why it prints these results.",
        "keyPoints": [
          "`bakeryReport` maps symptoms to loading, interaction and stability metrics.",
          "Good counts include the boundary values in `limits`.",
          "The good shares are computed separately from the four values per metric.",
          "These shares are not the formal 75th-percentile assessment."
        ],
        "modelAnswer": "`bakeryReport` maps the image, button and text symptoms to LCP, INP and CLS. It counts values at or below the corresponding good threshold in `limits`. It divides each count by four and prints percentages of 75, 50 and 50. The program reports per-metric good shares rather than assessing the 75th percentile."
      }
    },
    {
      "id": "wp-lab-tools-l2-s2-q02",
      "topicId": "wp-lab-tools",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst ticketScores = [91, 63, 79];\nconst ticketQuestions = ['what loads first', 'what is unused', 'what blocks the thread'];\n// Three fixed scores; tool names represent panels, not a running browser.\nfunction ticketAudit(scores, questions) {\n  const sorted = [...scores].sort((a, b) => a - b);\n  const tools = { 'what loads first': 'Network', 'what is unused': 'Coverage', 'what blocks the thread': 'Performance' };\n  return [sorted[1] + '/' + sorted.at(-1), questions.map(q => tools[q]).join(',')];\n}\nassert.equal(ticketScores.length, 3);\nconsole.log(ticketAudit(ticketScores, ticketQuestions).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "79/91\nNetwork,Coverage,Performance"
        ]
      },
      "partB": {
        "ask": "Why compare field measurements with a synthetic performance audit?",
        "options": [
          "Field data reflects user conditions; lab data provides controlled diagnosis.",
          "Field data describes source structure; lab data tracks user navigation paths.",
          "Field data estimates bundle sizes; lab data determines production cache ages.",
          "Field data replaces profiling traces; lab data supplies actual audience shares."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-rum-l2-s2-q03",
      "topicId": "wp-rum",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst libraryVisits = [['wifi', 900], ['cell', 2400], ['wifi', 1500], ['cell', 800], ['wifi', 1100]];\n// Teaching policy: require 3 samples per group; not a statistical guarantee.\n// Median averages the middle pair for even counts; no percentile estimator here.\nfunction librarySummary(visits) {\n  return ['wifi', 'cell'].map(net => {\n    const values = visits.filter(v => v[0] === net).map(v => v[1]).sort((a,b) => a-b);\n    const n = values.length, m = Math.floor(n / 2);\n    const median = n % 2 ? values[m] : (values[m-1] + values[m]) / 2;\n    return net + ':' + median + ':' + (n >= 3 ? 'enough' : 'need-' + (3-n));\n  });\n}\nassert.equal(libraryVisits.length, 5);\nconsole.log(librarySummary(libraryVisits).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "wifi:1100:enough\ncell:1600:need-1"
        ]
      },
      "partB": {
        "ask": "What sampling issue can distort conclusions drawn from real user monitoring?",
        "options": [
          "A larger payload can increase transfer time on slower network connections.",
          "A delayed external stylesheet can postpone page painting of visible page content.",
          "A busy browser event loop can delay handling of a queued user interaction.",
          "A volunteer-heavy sample can underrepresent groups in the site's real audience."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-crp-l2-s2-q04",
      "topicId": "wp-crp",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst floristLinks = [\n  { href: 'petals.css', media: 'all' }, { href: 'receipt.css', media: 'all' },\n  { href: 'narrow.css', media: '(max-width: 600px)' }\n];\n// Head stylesheets on an 800px screen; supports these three media values.\n// Count HTML plus matching external CSS; no scripts, imports, fonts or redirects.\nfunction floristPaint(links) {\n  const changed = links.map(l => l.href === 'receipt.css' ? {...l, media: 'print'} : l);\n  const blocking = changed.filter(l => l.media === 'all');\n  return [blocking.map(l => l.href).join(','), 'requests:' + (1 + blocking.length)];\n}\nassert.equal(floristLinks.length, 3);\nconsole.log(floristPaint(floristLinks).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "petals.css\nrequests:2"
        ]
      },
      "partB": {
        "ask": "How does CSS participate in the critical rendering path?",
        "options": [
          "The CSSOM records completed requests for reuse during later navigation.",
          "The CSSOM combines with the DOM to determine rendered page content.",
          "The CSSOM compiles script functions before their event handlers execute.",
          "The CSSOM stores encoded response bodies for decoding during layout."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-network-l2-s2-q05",
      "topicId": "wp-network",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst museumHeaders = { 'content-encoding': ' br ', vary: 'Accept-Language' };\nconst museumTiming = { startTime: 0, requestStart: 40, responseStart: 260, responseEnd: 380 };\n// Cacheable negotiated response; normalized header names; Vary * forbids reuse.\n// TTFB is startTime to responseStart; fixed timings, no real compression measured.\nfunction museumNetwork(headers, t) {\n  const encoding = headers['content-encoding'].trim().toLowerCase();\n  const vary = headers.vary.split(',').map(v => v.trim().toLowerCase());\n  const risk = encoding !== 'identity' && !vary.includes('accept-encoding') && !vary.includes('*');\n  return ['wrong-encoding-risk:' + risk, 'ttfb:' + (t.responseStart-t.startTime),\n    'download:' + (t.responseEnd-t.responseStart), 'compression-target:download'];\n}\nassert.ok(museumTiming.requestStart > 0);\nconsole.log(museumNetwork(museumHeaders, museumTiming).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "wrong-encoding-risk:true\nttfb:260\ndownload:120\ncompression-target:download"
        ]
      },
      "partB": {
        "ask": "Which statement describes HTTP content compression for text responses?",
        "options": [
          "Gzip primarily reduces connection setup cost by encoding handshake data.",
          "Brotli often reduces text sizes more than gzip for typical delivery.",
          "Brotli primarily reduces database work by encoding query result indexes.",
          "Gzip often reduces image sizes greatly after lossy image encoding occurs."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-hints-l2-s2-q06",
      "topicId": "wp-hints",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst cinemaQueue = [\n  {url:'trailer.js', priority:'low'}, {url:'poster.avif', priority:'high'},\n  {url:'seats.css', priority:'default'}, {url:'titles.woff2', priority:'high'}\n];\nconst cinemaHtml = '<img src=\"poster.avif\"><script src=\"trailer.js\"></script><link rel=\"stylesheet\" href=\"seats.css\">';\nconst cinemaPreloads = ['poster.avif', 'titles.woff2'];\n// Model: discovered together, high/default/low, stable ties; not browser scheduling.\n// Exact quoted URL matching for this HTML; no CSS, dynamic uses or CORS modeling.\nfunction cinemaHints(queue, html, preloads) {\n  const rank = {high:0, default:1, low:2};\n  const order = [...queue].sort((a,b) => rank[a.priority]-rank[b.priority]);\n  const unused = preloads.filter(url => !html.includes('\"' + url + '\"'));\n  return [order.map(r => r.url).join(','), 'unmatched:' + unused.join(',')];\n}\nassert.equal(cinemaQueue.length, 4);\nconsole.log(cinemaHints(cinemaQueue, cinemaHtml, cinemaPreloads).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "poster.avif,titles.woff2,seats.css,trailer.js\nunmatched:titles.woff2"
        ]
      },
      "partB": {
        "ask": "Why does a font preload typically need a crossorigin attribute?",
        "options": [
          "It makes font rendering start before the stylesheet has been parsed.",
          "It allows a font response to replace a stylesheet in the local cache.",
          "It raises font requests above image requests in the network scheduler.",
          "It matches the CORS fetch mode used by the later font request."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the program does and why it prints these results.",
        "keyPoints": [
          "`cinemaHints` sorts a copy using the stated priority ranks.",
          "Equal priorities retain their order in `cinemaQueue`.",
          "`titles.woff2` has no matching quoted URL in `cinemaHtml`.",
          "The model excludes indirect uses and actual browser scheduling."
        ],
        "modelAnswer": "`cinemaHints` ranks the resources as high, default and low priority. The two high-priority resources retain their discovery order, followed by the stylesheet and the script. It checks the preload URLs against quoted URLs in `cinemaHtml` and reports `titles.woff2` as unmatched. This is a restricted HTML check, so it does not establish whether a stylesheet might use that font."
      }
    },
    {
      "id": "wp-caching-l2-s2-q07",
      "topicId": "wp-caching",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst cafePolicy = {maxAge:10, swr:20, initialAge:8};\nconst cafeRequests = [1, 4, 5, 40];\n// Seconds; cache seeded at t=0. Successful background refresh completes before next request.\n// No latency, validators or failures; a refresh installs a new response with age zero.\nfunction cafeCache(policy, times) {\n  let stored = -policy.initialAge, version = 1;\n  return times.map(t => {\n    const age = t-stored;\n    if (age < policy.maxAge) return t + ':fresh:v' + version + ':bg-none';\n    if (age < policy.maxAge + policy.swr) {\n      const served = version++;\n      stored = t;\n      return t + ':stale:v' + served + ':bg-v' + version;\n    }\n    stored = t;\n    return t + ':network:v' + (++version) + ':bg-none';\n  });\n}\nassert.equal(cafeRequests.length, 4);\nconsole.log(cafeCache(cafePolicy, cafeRequests).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "1:fresh:v1:bg-none\n4:stale:v1:bg-v2\n5:fresh:v2:bg-none\n40:network:v3:bg-none"
        ]
      },
      "partB": {
        "ask": "What does an HTTP 304 response contribute during cache revalidation?",
        "options": [
          "It indicates the stored representation can be reused without a new body.",
          "It delivers a replacement response body with a revised expiration time.",
          "It redirects the cache lookup toward a different representation location.",
          "It marks the stored representation as unsuitable for later private reuse."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-bundle-l2-s2-q08",
      "topicId": "wp-bundle",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst tailorStats = [{name:'coat-core',kb:42}, {name:'date-heavy',kb:90}, {name:'zip-ui',kb:18}];\nconst tailorModules = [{name:'legacy-fit',format:'require',pure:true}, {name:'modern-fit',format:'esm',pure:true}];\n// Uncompressed additive stats; replacement size 12 KB; no shared dependencies.\n// Teaching bundler shakes unused exports in pure ESM, without CommonJS analysis.\nfunction tailorBundle(stats, modules) {\n  const before = stats.reduce((sum,r) => sum+r.kb, 0);\n  const after = before-stats.find(r => r.name === 'date-heavy').kb+12;\n  return [before + '->' + after + ':saved-' + (before-after),\n    modules.map(m => m.name + ':' + (m.format === 'esm' && m.pure)).join(',')];\n}\nassert.equal(tailorModules.length, 2);\nconsole.log(tailorBundle(tailorStats, tailorModules).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "150->72:saved-78\nlegacy-fit:false,modern-fit:true"
        ]
      },
      "partB": {
        "ask": "What does a package side-effects declaration help a bundler decide?",
        "options": [
          "Whether a package can be split according to its compressed transfer size.",
          "Whether a dependency needs a dedicated connection during initial loading.",
          "Whether unused module evaluation can be removed without observable changes.",
          "Whether an exported function should run outside the browser main thread."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-split-l2-s2-q09",
      "topicId": "wp-split",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst atlasModules = [{name:'map-editor',kb:85,use:0.15}, {name:'legend',kb:9,use:0.1}, {name:'route-shell',kb:70,use:1}];\nconst atlasOutcomes = [false, true];\n// Local retry model, at most two attempts; no imports or network requests.\n// App policy: split modules >=50 KB used in <50% of sessions, not a universal rule.\nfunction atlasPlan(modules, outcomes) {\n  let attempts = 0, result = 'failed';\n  for (const success of outcomes.slice(0,2)) {\n    attempts++;\n    if (success) { result = 'loaded'; break; }\n  }\n  return ['attempts:' + attempts + ':' + result,\n    'split:' + modules.filter(m => m.kb >= 50 && m.use < 0.5).map(m => m.name).join(',')];\n}\nassert.equal(atlasOutcomes.length, 2);\nconsole.log(atlasPlan(atlasModules, atlasOutcomes).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "attempts:2:loaded\nsplit:map-editor"
        ]
      },
      "partB": {
        "ask": "How does prefetching differ from deferring a chunk until a feature opens?",
        "options": [
          "Prefetching trades reduced cache storage for a smaller initial document body.",
          "Prefetching trades earlier script execution for a substantially smaller compiled function.",
          "Prefetching trades additional source maps for a simpler browser call stack.",
          "Prefetching trades earlier network work for a potentially shorter later wait."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-mainthread-l2-s2-q10",
      "topicId": "wp-mainthread",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport { Worker } from 'node:worker_threads';\nconst orchardBuffer = new ArrayBuffer(24);\nconst orchardSymptoms = ['yield between DOM batches', 'CPU-only sorting', 'typing burst', 'duplicate calculations'];\n// Actual Node transfer; browser-fix lookup is illustrative, not a DOM simulation.\nfunction orchardFixes(symptoms) {\n  const fixes = {'yield between DOM batches':'chunking', 'CPU-only sorting':'worker', 'typing burst':'debounce', 'duplicate calculations':'less work'};\n  return symptoms.map(s => fixes[s]).join(',');\n}\nconsole.log('before:' + orchardBuffer.byteLength);\nconst orchardWorker = new Worker('const {parentPort}=require(\"node:worker_threads\"); parentPort.once(\"message\", b => parentPort.postMessage(b.byteLength));', {eval:true});\nconst orchardReply = new Promise((resolve,reject) => {\n  orchardWorker.once('message', resolve);\n  orchardWorker.once('error', reject);\n});\norchardWorker.postMessage(orchardBuffer, [orchardBuffer]);\nconsole.log('after:' + orchardBuffer.byteLength);\nconsole.log('worker:' + await orchardReply);\nawait orchardWorker.terminate();\nconsole.log(orchardFixes(orchardSymptoms));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "before:24\nafter:0\nworker:24\nchunking,worker,debounce,less work"
        ]
      },
      "partB": {
        "ask": "Which operation is suitable inside a browser Web Worker?",
        "options": [
          "Reading a computed element style to prepare the next animation frame.",
          "Replacing a document subtree to reduce work in an input event handler.",
          "Sorting a large data set and sending the results back through messages.",
          "Measuring a visible element rectangle to choose a responsive layout mode."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-thirdparty-l2-s2-q11",
      "topicId": "wp-thirdparty",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst exhibitOwnOrigin = 'https://exhibit.test';\nconst exhibitVendors = [\n  {url:'https://pay.exhibit.test/a.js',early:true,kb:45},\n  {url:'https://pay.exhibit.test/b.js',early:true,kb:20},\n  {url:'https://video.example/p.js',early:false,kb:80},\n  {url:'https://exhibit.test/cart.js',early:true,kb:90},\n  {url:'https://fonts.example/f.woff2',early:true,kb:25}\n];\n// Policy: preconnect distinct early third-party origins; budget >60 KB per origin.\n// Third party means different origin here; no connection reuse or ownership model.\nfunction exhibitBudget(resources, own) {\n  const third = resources.filter(r => new URL(r.url).origin !== own);\n  const connect = new Set(third.filter(r => r.early).map(r => new URL(r.url).origin));\n  const totals = new Map();\n  for (const r of third) {\n    const origin = new URL(r.url).origin;\n    totals.set(origin, (totals.get(origin) || 0) + r.kb);\n  }\n  return ['preconnect:' + connect.size, 'over:' + [...totals].filter(([,kb]) => kb > 60).map(([o]) => o).join(',')];\n}\nassert.equal(exhibitVendors.length, 5);\nconsole.log(exhibitBudget(exhibitVendors, exhibitOwnOrigin).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "preconnect:2\nover:https://pay.exhibit.test,https://video.example"
        ]
      },
      "partB": {
        "ask": "What does a third-party performance budget provide for a team?",
        "options": [
          "A review threshold for accepting new external resource and execution costs.",
          "A browser priority setting for moving vendor work behind page rendering.",
          "A network protocol for sharing vendor connections across separate origins.",
          "A cache partition setting for retaining vendor responses across later navigation."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the program does and why it prints these results.",
        "keyPoints": [
          "`exhibitBudget` excludes the page origin before counting or summing.",
          "Distinct early external origins determine the preconnect count.",
          "The two payment resources total 65 KB for one origin.",
          "The video origin exceeds the budget despite not being marked early."
        ],
        "modelAnswer": "`exhibitBudget` removes resources whose origin matches `exhibitOwnOrigin`. It counts two distinct early external origins, since the two payment URLs share an origin. It then totals the sizes of all third-party resources per origin, including late resources. The payment origin totals 65 KB and the video origin totals 80 KB, so those two exceed the 60 KB budget."
      }
    },
    {
      "id": "wp-images-l2-s2-q12",
      "topicId": "wp-images",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst galleryImages = [{name:'portrait',nw:1200,nh:800,w:600,h:400}, {name:'stamp',nw:100,nh:100,w:100,h:100}];\nconst gallerySources = [{type:'image/webp',file:'frame.webp'}, {type:'image/avif',file:'frame.avif'}, {type:'image/jpeg',file:'frame.jpg'}];\nconst gallerySupport = ['image/avif', 'image/jpeg'];\n// DPR=1, no cropping: excess decoded pixel area, not encoded byte savings.\n// Picture model: matching media, one URL per source, first supported type wins.\nfunction galleryChoice(images, sources, support) {\n  const waste = images.reduce((sum,i) => sum+Math.max(0,i.nw*i.nh-i.w*i.h), 0);\n  return ['wasted:' + waste, 'source:' + (sources.find(s => support.includes(s.type))?.file || 'fallback.png')];\n}\nassert.equal(galleryImages.length, 2);\nconsole.log(galleryChoice(galleryImages, gallerySources, gallerySupport).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "wasted:720000\nsource:frame.avif"
        ]
      },
      "partB": {
        "ask": "What is the role of the image element inside a picture element?",
        "options": [
          "It provides the rendered image element, alternative text and a fallback URL.",
          "It determines the source format by measuring the available connection speed.",
          "It converts a selected source into the file format requested by the server.",
          "It downloads an extra image to compare decoding performance across source formats."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-layout-l2-s2-q13",
      "topicId": "wp-layout",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst theatreCauses = [{name:'unreserved-ad',moves:true}, {name:'reserved-poster',moves:false}, {name:'opacity-fade',moves:false}];\nconst theatreShifts = [\n  {t:0,score:0.2,cause:'unreserved-ad',recent:false},\n  {t:300,score:0.07,cause:'font-resize',recent:false},\n  {t:800,score:0.6,cause:'button-expand',recent:true},\n  {t:900,score:0.04,cause:'late-banner',recent:false},\n  {t:2200,score:0.09,cause:'late-caption',recent:false}\n];\n// Fixed cause effects; reserve ad space, exclude hadRecentInput entries.\n// Ordered shifts, strict <1s gaps and <5s span; no score geometry calculation.\nfunction theatreStability(causes, shifts) {\n  let start = -Infinity, last = -Infinity, sum = 0, peak = 0;\n  for (const s of shifts.filter(s => !s.recent && s.cause !== 'unreserved-ad')) {\n    if (s.t-last >= 1000 || s.t-start >= 5000) { start = s.t; sum = 0; }\n    sum += s.score; last = s.t; peak = Math.max(peak, sum);\n  }\n  const rating = peak <= 0.1 ? 'good' : peak > 0.25 ? 'poor' : 'needs improvement';\n  return ['causes:' + causes.filter(c => c.moves).map(c => c.name).join(','), 'cls:' + peak.toFixed(2) + ':' + rating];\n}\nassert.equal(theatreShifts.length, 5);\nconsole.log(theatreStability(theatreCauses, theatreShifts).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "causes:unreserved-ad\ncls:0.11:needs improvement"
        ]
      },
      "partB": {
        "ask": "How is the score of an individual layout shift calculated?",
        "options": [
          "The impact fraction is added to the distance fraction of moved content.",
          "The impact fraction is multiplied by the distance fraction of moved content.",
          "The moved element count is divided by the total visible element count.",
          "The movement duration is multiplied by the fraction of affected page loads."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-fonts-l2-s2-q14",
      "topicId": "wp-fonts",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst studioScenarios = [{role:'body',goal:'read-now'}, {role:'icon',goal:'hide-until-ready'}, {role:'logo',goal:'avoid-late-swap'}];\nconst studioFonts = [{format:'woff2',file:'ink.woff2'}, {format:'woff',file:'ink.woff'}, {format:'truetype',file:'ink.ttf'}];\nconst studioBrowser = ['woff', 'truetype'];\n// Explicit design preferences, not universal role rules; browser chooses period lengths.\n// Font selection: successful downloads, first supported format; no local() or tech().\nfunction studioTypography(scenarios, sources, support) {\n  const display = {'read-now':'swap', 'hide-until-ready':'block', 'avoid-late-swap':'optional'};\n  return [scenarios.map(s => s.role + ':' + display[s.goal]).join(','),\n    'supported:' + sources.filter(s => support.includes(s.format)).map(s => s.format).join(','),\n    'picked:' + sources.find(s => support.includes(s.format)).file];\n}\nassert.equal(studioScenarios.length, 3);\nconsole.log(studioTypography(studioScenarios, studioFonts, studioBrowser).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "body:swap,icon:block,logo:optional\nsupported:woff,truetype\npicked:ink.woff"
        ]
      },
      "partB": {
        "ask": "Why can a fallback font still contribute to layout instability?",
        "options": [
          "Its font file can be served from a cache partition with a different lifetime.",
          "Its format label can cause the server to choose a different compression mode.",
          "Its stylesheet priority can cause the browser to reorder DOM nodes on parsing.",
          "Its glyph metrics can differ from the web font that replaces it after loading."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-lists-l2-s2-q15",
      "topicId": "wp-lists",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst archiveBefore = ['r6', 'r5', 'r4', 'r3', 'r2', 'r1'];\nconst archiveAfter = ['r7', ...archiveBefore];\nconst archiveWindow = {total:10000,first:100,visible:12,overscan:3};\n// Stable descending IDs; page size 3, exclusive cursor; no deletions or filtering.\n// Virtual rows clipped at list bounds; overscan on both sides; no spacer rows counted.\nfunction archivePages(before, after, window) {\n  const size = 3, cursor = before[size-1];\n  const offset = after.slice(size,size*2);\n  const start = after.indexOf(cursor)+1;\n  const endRow = Math.min(window.total, window.first+window.visible+window.overscan);\n  const startRow = Math.max(0,window.first-window.overscan);\n  return ['offset:' + offset.join(','), 'cursor:' + after.slice(start,start+size).join(','),\n    'rows:' + window.total + '/' + (endRow-startRow)];\n}\nassert.equal(archiveAfter.length, 7);\nconsole.log(archivePages(archiveBefore, archiveAfter, archiveWindow).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "offset:r4,r3,r2\ncursor:r3,r2,r1\nrows:10000/18"
        ]
      },
      "partB": {
        "ask": "Why do virtualized lists commonly use overscan?",
        "options": [
          "It duplicates visible rows to improve the screen reader navigation order.",
          "It fetches later pages to maintain a stable database cursor after record insertion.",
          "It mounts nearby additional rows to reduce blank flashes during rapid scrolling.",
          "It increases row height so the scroll container matches the data size."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-server-l2-s2-q16",
      "topicId": "wp-server",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst clinicRecords = [{id:1,name:'Ada',notes:'follow-up',history:[1,2,3]}, {id:2,name:'Bo',notes:'checkup',history:[4,5]}];\nconst clinicSymptoms = ['slow query', 'big payload', 'sequential independent awaits', 'cold start'];\n// ASCII JSON lengths; fixed records, not measured latency or compressed bytes.\n// Fix lookup assumes the stated bottleneck; concurrency requires independence.\nfunction clinicResponse(records, symptoms) {\n  const selected = records.map(({id,name}) => ({id,name}));\n  const fixes = {'slow query':'index-plan', 'big payload':'select-fields', 'sequential independent awaits':'Promise.all', 'cold start':'warm-instance'};\n  return [JSON.stringify(records).length + '->' + JSON.stringify(selected).length,\n    symptoms.map(s => fixes[s]).join(',')];\n}\nassert.equal(clinicRecords.length, 2);\nconsole.log(clinicResponse(clinicRecords, clinicSymptoms).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "116->44\nindex-plan,select-fields,Promise.all,warm-instance"
        ]
      },
      "partB": {
        "ask": "What does server response streaming let a browser do?",
        "options": [
          "It lets the browser reuse a cached response without validating its metadata.",
          "It lets the browser begin consuming response data before the body is complete.",
          "It lets the browser infer missing API fields from previously received responses.",
          "It lets the browser move server database queries into a local worker thread."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the program does and why it prints these results.",
        "keyPoints": [
          "`clinicResponse` selects `id` and `name` into new objects.",
          "The first line compares full and selected JSON string lengths.",
          "The input is ASCII, so these lengths also equal UTF-8 byte counts.",
          "The lookup assumes independent awaits and the specified bottlenecks."
        ],
        "modelAnswer": "`clinicResponse` builds a smaller array by retaining `id` and `name` from the two records. It serializes the original and selected arrays and prints their lengths; the ASCII input makes the character counts equal to UTF-8 byte counts here. It then looks up a fix for each symptom in `clinicSymptoms` in order. The concurrency suggestion relies on the awaits being independent, and the lookup does not benchmark the proposed fixes."
      }
    },
    {
      "id": "wp-sw-l2-s2-q17",
      "topicId": "wp-sw",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst trailCaches = {v1:{'trail.html':'page-1','trail.js':'script-1'},v2:{'trail.html':'page-2','trail.js':'script-2'}};\nconst trailRequests = ['trail.html', 'forecast.json'];\n// Network fails; network-first falls back to cache, cache-first checks cache first.\n// New worker precache is complete but waiting; after old tabs close it activates.\n// Model then reloads under v2; no skipWaiting, HTTP cache or runtime writes.\nfunction trailOffline(cache, requests, strategy) {\n  return requests.map(url => url + ':' + (strategy === 'network-only' ? 'fail' : cache[url] || 'fail')).join(',');\n}\nassert.ok(trailCaches.v2['trail.js']);\nfor (const trailStrategy of ['cache-first', 'network-first', 'network-only']) {\n  console.log(trailStrategy + ':' + trailOffline(trailCaches.v1, trailRequests, trailStrategy));\n}\nconsole.log('waiting:' + ['trail.html','trail.js'].map(url => trailCaches.v1[url]).join(','));\nconsole.log('activated:' + ['trail.html','trail.js'].map(url => trailCaches.v2[url]).join(','));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "cache-first:trail.html:page-1,forecast.json:fail\nnetwork-first:trail.html:page-1,forecast.json:fail\nnetwork-only:trail.html:fail,forecast.json:fail\nwaiting:page-1,script-1\nactivated:page-2,script-2"
        ]
      },
      "partB": {
        "ask": "How does the Cache API differ from ordinary HTTP caching?",
        "options": [
          "The Cache API exposes storage and matching that application code manages.",
          "The Cache API selects freshness periods from the response encoding format.",
          "The Cache API keys stored responses by their compressed response body size.",
          "The Cache API interprets a service worker version as a response validator."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-caching-l2-s2-q18",
      "topicId": "wp-caching",
      "set": 2,
      "environment": "node",
      "code": "// .mjs; Node 22+\nimport assert from 'node:assert/strict';\nconst kioskFiles = [{name:'kiosk.a81f.js',kind:'hashed'}, {name:'index.html',kind:'html'}, {name:'account.json',kind:'private-api'}];\nconst kioskTimes = [0, 9, 10, 11, 21];\n// Policy: hashed public assets, revalidated HTML, sensitive API not stored.\n// Separate cache trace: max-age=10s, empty initially, zero latency, new 200 on miss.\n// No validators, errors, request directives or heuristic freshness.\nfunction kioskDelivery(files, times) {\n  const headers = {hashed:'public, max-age=31536000, immutable',html:'no-cache','private-api':'no-store'};\n  let storedAt = -Infinity;\n  const trace = times.map(t => {\n    const hit = t-storedAt < 10;\n    if (!hit) storedAt = t;\n    return t + ':' + (hit ? 'hit' : 'network');\n  });\n  return [...files.map(f => f.name + ':' + headers[f.kind]), trace.join(',')];\n}\nassert.equal(kioskFiles.length, 3);\nconsole.log(kioskDelivery(kioskFiles, kioskTimes).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every line in order, with line breaks.",
        "accepted": [
          "kiosk.a81f.js:public, max-age=31536000, immutable\nindex.html:no-cache\naccount.json:no-store\n0:network,9:hit,10:network,11:hit,21:network"
        ]
      },
      "partB": {
        "ask": "What does the private response directive mean for HTTP caches?",
        "options": [
          "It requires encryption with a user-specific key before caching the response.",
          "It marks the response as fresh until the current browser session ends.",
          "It permits private cache storage while preventing shared cache storage.",
          "It separates cache entries according to the page navigation initiator."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-vitals-l2-s3-q01",
      "topicId": "wp-vitals",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst crumbShift = { impact: 0.5, distance: 0.2 };\nconst crumbLoads = [0.04, 0.1, 0.12, 0.08, 0.11];\n// One shift and supplied page CLS samples; no session-window calculation.\nfunction crumbReport(shift, loads) {\n  const score = shift.impact * shift.distance;\n  const good = loads.filter(value => value <= 0.1).length;\n  return 'shift=' + score.toFixed(2) + ' good=' + good / loads.length * 100 + '%';\n}\nconsole.log(crumbReport(crumbShift, crumbLoads));",
      "partA": {
        "ask": "A bakery reviews visual stability. What does this print? Give the single line exactly.",
        "accepted": [
          "shift=0.10 good=60%"
        ]
      },
      "partB": {
        "ask": "Which neighbouring metric describes responsiveness during a page visit?",
        "options": [
          "LCP tracks the delay until the initial server response arrives.",
          "CLS tracks the delay between a user action and a later paint.",
          "INP tracks latency from user interaction to the next paint.",
          "TTFB tracks how quickly the largest page image finishes decoding."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step in your own words how `crumbReport` combines `crumbShift` and `crumbLoads`, and what its percentage means.",
        "keyPoints": [
          "Multiply `crumbShift.impact` by `crumbShift.distance`.",
          "Include the boundary value 0.1 when filtering `crumbLoads`.",
          "Divide three good loads by five total loads.",
          "The share does not calculate a 75th percentile assessment."
        ],
        "modelAnswer": "`crumbReport` multiplies the two fractions in `crumbShift` and formats the score as 0.10. It counts three entries in `crumbLoads` at or below 0.1. Three out of five gives 60%. This reports a sample share rather than calculating the 75th percentile used for a field assessment."
      }
    },
    {
      "id": "wp-lab-tools-l2-s3-q02",
      "topicId": "wp-lab-tools",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst kioskTasks = [50, 95, 30, 65, 120];\nconst kioskQuestions = ['unused', 'loads-first', 'thread'];\n// Tasks are fully inside the FCP-to-TTI interval; no trace parsing.\nfunction kioskAudit(tasks, requests) {\n  const long = tasks.filter(ms => ms > 50);\n  const tools = { 'loads-first': 'Network', unused: 'Coverage', thread: 'Performance' };\n  console.log('long=' + long.length + ' tbt=' + long.reduce((sum, ms) => sum + ms - 50, 0));\n  console.log(requests.map(key => tools[key]).join(','));\n}\nkioskAudit(kioskTasks, kioskQuestions);",
      "partA": {
        "ask": "A ticket kiosk inspects a fixed trace. What does this print? Give both lines in order.",
        "accepted": [
          "long=3 tbt=130\nCoverage,Network,Performance"
        ]
      },
      "partB": {
        "ask": "What distinguishes a controlled lab audit from field monitoring?",
        "options": [
          "A lab audit uses configured conditions rather than a population of visits.",
          "A lab audit estimates user satisfaction from the number of page resources.",
          "A lab audit derives production percentiles from a single simulated visit.",
          "A lab audit records connection quality across the actual visitor population."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-rum-l2-s3-q03",
      "topicId": "wp-rum",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst reefBefore = [900, 1200, 1500, 1800, 2200, 2400, 2600, 3100];\nconst reefAfter = [1000, 1400, 1600, 2000, 2500, 2800, 3200, 3900];\nconst reefVisits = [{ net: '4g', ms: 1000 }, { net: '3g', ms: 2800 },\n  { net: '4g', ms: 1600 }, { net: '3g', ms: 3200 }];\n// Nearest-rank p75 and arithmetic median; no weighting or statistical inference.\nfunction reefSummary(before, after, visits) {\n  const rank = values => [...values].sort((a, b) => a - b)[Math.ceil(values.length * 0.75) - 1];\n  const median = values => {\n    const sorted = [...values].sort((a, b) => a - b), mid = Math.floor(sorted.length / 2);\n    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;\n  };\n  const delta = (rank(after) / rank(before) - 1) * 100;\n  console.log('p75=' + rank(before) + '->' + rank(after) + ' regression=' + (delta > 10));\n  console.log(['4g', '3g'].map(net => net + '=' + median(visits.filter(v => v.net === net).map(v => v.ms))).join(','));\n}\nreefSummary(reefBefore, reefAfter, reefVisits);",
      "partA": {
        "ask": "An aquarium compares LCP samples in milliseconds using a strictly greater than 10% regression threshold. What does this print? Give both lines in order.",
        "accepted": [
          "p75=2400->2800 regression=true\n4g=1300,3g=3000"
        ]
      },
      "partB": {
        "ask": "Why can a field metric differ from a lab result for the same release?",
        "options": [
          "Field metrics use server processing time as a proxy for browser rendering.",
          "Field metrics remove device differences before combining visits into one dataset.",
          "Field metrics infer user connection speeds from a fixed desktop benchmark.",
          "Field metrics include varied user devices, networks, and real browsing behaviour."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-crp-l2-s3-q04",
      "topicId": "wp-crp",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst lanternPage = { parseEnd: 80, targetParsed: 60, scripts: [\n  { mode: 'defer', downloaded: 20 }, { mode: 'async', downloaded: 35 },\n  { mode: 'async', downloaded: 70 }] };\nconst lanternRequests = [{ kind: 'css', media: 'screen' },\n  { kind: 'classic', mode: 'sync' }, { kind: 'classic', mode: 'defer' },\n  { kind: 'css', media: 'print' }, { kind: 'image' }];\n// Head resources on a screen; no CSS imports, scheduling contention or explicit blocking attribute.\nfunction lanternPlan(page, resources) {\n  const works = page.scripts.map(s => {\n    const runAt = s.mode === 'defer' ? Math.max(page.parseEnd, s.downloaded) : s.downloaded;\n    return runAt >= page.targetParsed;\n  });\n  const blockers = resources.filter(r => r.kind === 'css' && r.media === 'screen' ||\n    r.kind === 'classic' && r.mode === 'sync').length;\n  console.log('found=' + works.join(',') + ' blockers=' + blockers);\n}\nlanternPlan(lanternPage, lanternRequests);",
      "partA": {
        "ask": "A lantern shop models scripts calling `document.getElementById` for a later element. With the fixed parsing timeline shown, what does this print? Give one line.",
        "accepted": [
          "found=true,false,true blockers=2"
        ]
      },
      "partB": {
        "ask": "What does the browser preload scanner contribute while the main parser is paused?",
        "options": [
          "It executes deferred scripts to finish building the remaining document nodes.",
          "It discovers resource URLs so their requests can begin ahead of parsing.",
          "It converts external stylesheets into inline rules before layout calculations.",
          "It postpones image requests until the complete layout tree has been created."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-network-l2-s3-q05",
      "topicId": "wp-network",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst parcelTypes = ['text/html; charset=utf-8', 'image/jpeg', 'application/json', 'image/svg+xml', 'image/avif'];\nconst parcelTiming = { startTime: 0, requestStart: 40, responseStart: 220, responseEnd: 340 };\n// Large unencoded responses and fixed resource timing; no server compression CPU cost.\nfunction parcelTransfer(types, timing) {\n  const compress = types.map(type => type.split(';')[0]).filter(type =>\n    type.startsWith('text/') || ['application/json', 'image/svg+xml'].includes(type));\n  console.log(compress.join(','));\n  console.log('ttfb=' + (timing.responseStart - timing.startTime) +\n    ' download=' + (timing.responseEnd - timing.responseStart) + ' target=download');\n}\nparcelTransfer(parcelTypes, parcelTiming);",
      "partA": {
        "ask": "A parcel tracker models TTFB from resource fetch start to first byte. What does this print? Give both lines in order.",
        "accepted": [
          "text/html,application/json,image/svg+xml\nttfb=220 download=120 target=download"
        ]
      },
      "partB": {
        "ask": "What is a typical tradeoff when choosing a stronger dynamic compression level?",
        "options": [
          "It reduces header size while increasing the number of browser layout passes.",
          "It reduces origin CPU use while increasing the size of the response body.",
          "It reduces transfer size while increasing server CPU work per response.",
          "It reduces request latency while increasing the number of DNS lookups."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-hints-l2-s3-q06",
      "topicId": "wp-hints",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst orchidLinks = [\n  { rel: 'preconnect', href: 'https://media.orchid.test/a' },\n  { rel: 'preconnect', href: 'https://media.orchid.test/b' },\n  { rel: 'preconnect', href: 'https://fonts.orchid.test' },\n  { rel: 'preconnect', href: 'https://stats.orchid.test' },\n  { rel: 'preload', href: '/bloom.js' }, { rel: 'preload', href: '/unused.css' }];\nconst orchidHtml = '<script src=\"/bloom.js\"></script><img src=\"/rose.avif\">';\n// Exact local src/href uses in this controlled HTML; no CSS, modules, or URL resolution.\nfunction orchidHints(links, html, limit) {\n  const origins = new Set(links.filter(l => l.rel === 'preconnect').map(l => new URL(l.href).origin));\n  const uses = [...html.matchAll(/(?:src|href)=\"([^\"]+)\"/g)].map(m => m[1]);\n  const unused = links.filter(l => l.rel === 'preload' && !uses.includes(l.href));\n  console.log('origins=' + origins.size + ' excess=' + (origins.size > limit));\n  console.log('unused=' + unused.map(l => l.href).join(','));\n}\norchidHints(orchidLinks, orchidHtml, 2);",
      "partA": {
        "ask": "An orchid nursery sets a local policy of at most two preconnected origins. What does this print? Give both lines in order.",
        "accepted": [
          "origins=3 excess=true\nunused=/unused.css"
        ]
      },
      "partB": {
        "ask": "How does prefetch differ from a hint aimed at a resource needed on the current page?",
        "options": [
          "Prefetch asks the browser to establish a connection for a current-page font.",
          "Prefetch asks the browser to execute a script before its markup is parsed.",
          "Prefetch asks the browser to reserve layout space for an approaching image.",
          "Prefetch asks the browser to fetch a resource for a likely future navigation."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step in your own words how `orchidHints` counts origins and finds an unused preload. State the limits of its HTML check.",
        "keyPoints": [
          "`new URL` normalizes the two media URLs to one origin.",
          "`origins` contains three distinct origins, above the supplied limit.",
          "`uses` contains `/bloom.js` but not `/unused.css`.",
          "`orchidHints` does not inspect CSS or dynamically loaded resources."
        ],
        "modelAnswer": "`orchidHints` extracts the origins of the four connection hints and removes duplicates with a set. Three origins exceed the supplied limit of two. It then compares the two preload paths with the attribute URLs found in `orchidHtml`, leaving `/unused.css` unmatched. That warning applies to this fixed HTML model; a fuller audit would also inspect CSS and script usage."
      }
    },
    {
      "id": "wp-caching-l2-s3-q07",
      "topicId": "wp-caching",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst ciderEdges = ['hit', 'miss', 'hit', 'hit', 'miss'];\nconst ciderRequests = [3, 12, 13, 44];\n// max-age=10, SWR=20; background 200 refresh finishes before the next request.\nfunction ciderCache(times) {\n  let storedAt = 0, version = 1;\n  return times.map(now => {\n    const age = now - storedAt;\n    if (age < 10) return version + ':fresh';\n    if (age < 30) {\n      const stale = version;\n      version++; storedAt = now;\n      return stale + ':stale+background';\n    }\n    version++; storedAt = now;\n    return version + ':network';\n  });\n}\nconsole.log('hitRatio=' + ciderEdges.filter(result => result === 'hit').length / ciderEdges.length * 100 + '%');\nconsole.log(ciderCache(ciderRequests).join(','));",
      "partA": {
        "ask": "A cider store separates its CDN hit log from a browser cache simulation. Requests use fixed logical seconds. What does this print? Give both lines in order.",
        "accepted": [
          "hitRatio=60%\n1:fresh,1:stale+background,2:fresh,3:network"
        ]
      },
      "partB": {
        "ask": "Which response does a successful conditional revalidation usually receive when its validator still matches?",
        "options": [
          "A 304 response refers the client back to its stored response body.",
          "A 200 response instructs the client to discard its stored validators.",
          "A 204 response supplies a replacement body without entity metadata.",
          "A 301 response redirects the client toward a newly generated asset."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-bundle-l2-s3-q08",
      "topicId": "wp-bundle",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst violinChunks = [{ name: 'score', kib: 72 }, { name: 'tuner', kib: 49 }];\nconst violinModules = [{ name: 'old-notes', format: 'require', sideEffects: false },\n  { name: 'new-notes', format: 'esm', sideEffects: false }];\n// Static ES-module exports, known unused code; no CommonJS conversion or side effects.\nfunction violinBudget(chunks, modules, budget) {\n  const total = chunks.reduce((sum, chunk) => sum + chunk.kib, 0);\n  console.log('total=' + total + ' over=' + Math.max(0, total - budget));\n  console.log(modules.map(m => m.name + '=' + (m.format === 'esm' && !m.sideEffects)).join(','));\n}\nviolinBudget(violinChunks, violinModules, 110);",
      "partA": {
        "ask": "A violin tutor applies a budget to uncompressed bundle sizes in KiB. What does this print? Give both lines in order.",
        "accepted": [
          "total=121 over=11\nold-notes=false,new-notes=true"
        ]
      },
      "partB": {
        "ask": "Why can a small transferred JavaScript bundle still be expensive for a browser?",
        "options": [
          "The compressed byte count determines how many DOM nodes the browser creates.",
          "The download completion event includes the full cost of running the script.",
          "The decompressed source code still needs parsing, compilation, and execution.",
          "The compression ratio determines how frequently the browser recalculates page CSS."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-split-l2-s3-q09",
      "topicId": "wp-split",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst atlasModules = [{ name: 'map', kib: 90, use: 0.9 },\n  { name: 'exporter', kib: 70, use: 0.1 }, { name: 'legend', kib: 12, use: 0.2 }];\nlet atlasRelease;\nconst atlasGate = new Promise(resolve => { atlasRelease = resolve; });\n// Promise-based chunk stand-ins; no downloads or browser scheduling.\nasync function atlasLoad(name) {\n  if (name === 'atlas-panel') await atlasGate;\n  else atlasRelease();\n  return name;\n}\n// Local size/use policy; no dependency graph or shared-chunk analysis.\nfunction atlasChoose(modules) {\n  return modules.filter(m => m.kib >= 50 && m.use < 0.25).map(m => m.name);\n}\nconst atlasResults = await Promise.all([atlasLoad('atlas-panel'), atlasLoad('atlas-key')]);\nconsole.log(atlasResults.join(','));\nconsole.log('split=' + atlasChoose(atlasModules).join(','));",
      "partA": {
        "ask": "A hiking atlas defers large features used on fewer than 25% of visits; large means at least 50 KiB. What does this print? Give both lines in order.",
        "accepted": [
          "atlas-panel,atlas-key\nsplit=exporter"
        ]
      },
      "partB": {
        "ask": "What is a practical tradeoff of splitting a feature into a separately loaded chunk?",
        "options": [
          "It reduces entry downloads but increases the number of rendered visible document nodes.",
          "It reduces entry downloads but may add an additional request when the feature is opened.",
          "It reduces entry downloads but converts the feature into a separate server-rendered page.",
          "It reduces entry downloads but moves the feature computation into a worker thread."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-mainthread-l2-s3-q10",
      "topicId": "wp-mainthread",
      "set": 3,
      "environment": "node",
      "code": "// .cjs, Node 22+\nconst { Worker, isMainThread, parentPort } = require('node:worker_threads');\n// CPU-only worker and curated symptoms; no browser DOM or duration measurement.\nfunction loomFix(symptom) {\n  return { 'many-small-steps': 'chunking', 'pure-cpu': 'worker',\n    'typing-bursts': 'debounce', 'duplicate-calculation': 'less-work' }[symptom];\n}\nif (isMainThread) {\n  const loomSymptoms = ['pure-cpu', 'typing-bursts', 'many-small-steps', 'duplicate-calculation'];\n  const loomWorker = new Worker(__filename);\n  console.log('main:first');\n  console.log(loomSymptoms.map(loomFix).join(','));\n  loomWorker.once('message', value => console.log('sum=' + value));\n  loomWorker.on('error', error => { throw error; });\n} else {\n  let loomSum = 0;\n  for (let loomIndex = 1; loomIndex <= 1000000; loomIndex++) loomSum += loomIndex;\n  parentPort.postMessage(loomSum);\n}",
      "partA": {
        "ask": "A weaving dashboard computes in a worker. What does this print? Give all three lines in order, without timing values.",
        "accepted": [
          "main:first\nworker,debounce,chunking,less-work\nsum=500000500000"
        ]
      },
      "partB": {
        "ask": "What happens to an ordinary ArrayBuffer in the sender when its ownership is transferred to a worker?",
        "options": [
          "The sender buffer becomes detached, and its byte length becomes zero.",
          "The sender buffer retains its bytes, and writes are copied to the worker.",
          "The sender buffer becomes write-locked, and its byte length stays unchanged.",
          "The sender buffer shares its bytes, and writes appear across the threads."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-thirdparty-l2-s3-q11",
      "topicId": "wp-thirdparty",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst cinemaResources = [\n  { url: 'https://cinema.test/home.js', kib: 100 },\n  { url: 'https://ads.screen.test/slot.js', kib: 40 },\n  { url: 'https://ads.screen.test/video.js', kib: 35 },\n  { url: 'https://chat.screen.test/widget.js', kib: 55 },\n  { url: 'https://stats.screen.test/count.js', kib: 20 }];\n// Fixed transferred KiB by origin; no dependency cascades or CPU cost.\nfunction cinemaWeight(resources, removed, budget) {\n  const totals = new Map();\n  for (const resource of resources) {\n    const origin = new URL(resource.url).origin;\n    totals.set(origin, (totals.get(origin) ?? 0) + resource.kib);\n  }\n  const before = resources.reduce((sum, resource) => sum + resource.kib, 0);\n  const over = [...totals].filter(([origin, size]) => origin !== 'https://cinema.test' && size > budget);\n  console.log('before=' + before + ' after=' + (before - (totals.get(removed) ?? 0)));\n  console.log('over=' + over.map(([origin]) => origin).join(','));\n}\ncinemaWeight(cinemaResources, 'https://ads.screen.test', 50);",
      "partA": {
        "ask": "A cinema removes an advertising provider. The per-origin budget is checked against the original list. What does this print? Give both lines in order.",
        "accepted": [
          "before=250 after=175\nover=https://ads.screen.test,https://chat.screen.test"
        ]
      },
      "partB": {
        "ask": "Why might loading a third-party script asynchronously still affect user responsiveness?",
        "options": [
          "Its asynchronous download makes its page callbacks execute inside the browser compositor.",
          "Its asynchronous download replaces the need to parse its source on the main thread.",
          "Its asynchronous download moves its DOM updates into a separate browser process.",
          "Its asynchronous download can still be followed by expensive main-thread script execution."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step in your own words how `cinemaWeight` groups costs, removes a provider, and applies the original per-origin budget.",
        "keyPoints": [
          "The two advertising files share an origin and total 75 KiB.",
          "The original page total is 250 KiB; removing that origin leaves 175 KiB.",
          "Advertising and chat exceed 50 KiB in the original list.",
          "The first-party cinema origin is excluded from the third-party budget check."
        ],
        "modelAnswer": "`cinemaWeight` groups the resources by origin and adds their KiB values. The advertising files total 75 KiB, so removing them lowers the page from 250 to 175 KiB. The budget check uses the original groups and excludes the cinema origin. Advertising at 75 KiB and chat at 55 KiB both exceed 50 KiB."
      }
    },
    {
      "id": "wp-images-l2-s3-q12",
      "topicId": "wp-images",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst museumHtml = '<img src=\"statue.jpg\" width=\"800\" height=\"600\" loading=\"lazy\" data-lcp=\"yes\">' +\n  '<img src=\"coin.jpg\" width=\"100\"><img src=\"vase.jpg\" width=\"200\" height=\"200\">';\nconst museumSources = [{ type: 'image/webp', file: 'exhibit.webp' },\n  { type: 'image/avif', file: 'exhibit.avif' }, { type: 'image/jpeg', file: 'exhibit.jpg' }];\n// Controlled lowercase double-quoted tags; picture sources have no media conditions.\nfunction museumImages(html, sources) {\n  const tags = html.match(/<img\\b[^>]*>/g) ?? [];\n  const missing = tags.filter(tag => !/\\bwidth=\"\\d+\"/.test(tag) || !/\\bheight=\"\\d+\"/.test(tag));\n  const lazyLcp = tags.filter(tag => tag.includes('data-lcp=\"yes\"') && tag.includes('loading=\"lazy\"'));\n  const supported = ['image/avif', 'image/jpeg'];\n  console.log('missing=' + missing.length + ' lazyLcp=' + lazyLcp.length);\n  console.log('picture=' + (sources.find(source => supported.includes(source.type))?.file ?? 'exhibit-fallback.jpg'));\n}\nmuseumImages(museumHtml, museumSources);",
      "partA": {
        "ask": "A museum audits fixed image markup and a picture source list. What does this print? Give both lines in order.",
        "accepted": [
          "missing=1 lazyLcp=1\npicture=exhibit.avif"
        ]
      },
      "partB": {
        "ask": "What problem does image art direction address in responsive design?",
        "options": [
          "It sends a denser copy of the same composition to suit higher pixel density.",
          "It selects a different crop or composition to suit the available page layout.",
          "It stores several image compression levels inside the same raster image resource.",
          "It delays decoding individual offscreen images until they approach the visible viewport."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-layout-l2-s3-q13",
      "topicId": "wp-layout",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst harborHtml = '<img src=\"pier.jpg\" width=\"400\">' +\n  '<iframe src=\"https://tides.test\" width=\"300\" height=\"180\"></iframe><iframe src=\"https://buoy.test\"></iframe>';\nconst harborShifts = [{ at: 0, score: 0.2, input: false, fixed: true },\n  { at: 600, score: 0.07, input: false, fixed: false },\n  { at: 900, score: 0.04, input: false, fixed: false },\n  { at: 1300, score: 0.3, input: true, fixed: false },\n  { at: 2100, score: 0.09, input: false, fixed: false }];\n// Sorted ms timestamps; input means excluded by recent-input flag; fixed shifts disappear.\nfunction harborLayout(html, shifts) {\n  const missing = (html.match(/<(?:img|iframe)\\b[^>]*>/g) ?? []).filter(tag =>\n    !/\\bwidth=\"\\d+\"/.test(tag) || !/\\bheight=\"\\d+\"/.test(tag)).length;\n  let start = 0, previous = -Infinity, sum = 0, largest = 0;\n  for (const shift of shifts.filter(s => !s.fixed && !s.input)) {\n    if (shift.at - previous >= 1000 || shift.at - start >= 5000) {\n      start = shift.at; sum = 0;\n    }\n    sum += shift.score; largest = Math.max(largest, sum); previous = shift.at;\n  }\n  const rating = largest <= 0.1 ? 'good' : largest <= 0.25 ? 'needs-improvement' : 'poor';\n  console.log('missing=' + missing + ' cls=' + largest.toFixed(2) + ' rating=' + rating);\n}\nharborLayout(harborHtml, harborShifts);",
      "partA": {
        "ask": "A harbor removes the shifts marked `fixed` while auditing its original markup. What does this print? Give one line.",
        "accepted": [
          "missing=2 cls=0.11 rating=needs-improvement"
        ]
      },
      "partB": {
        "ask": "Why should a dynamically inserted advertising slot reserve space before its content arrives?",
        "options": [
          "Reserved space reduces the time needed to establish the advertising connection.",
          "Reserved space compresses the advertising payload before the browser receives it.",
          "Reserved space reduces movement of surrounding page content when the slot fills.",
          "Reserved space changes the image format selected for the advertising creative."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-fonts-l2-s3-q14",
      "topicId": "wp-fonts",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst operaPreloads = [{ file: 'aria.woff2', as: 'font', crossorigin: true },\n  { file: 'chorus.woff2', as: 'fetch', crossorigin: true },\n  { file: 'solo.woff2', as: 'font', crossorigin: false }];\nconst operaSrc = [{ file: 'overture.woff2', format: 'woff2' },\n  { file: 'overture.woff', format: 'woff' }, { file: 'overture.ttf', format: 'truetype' }];\nconst operaBrowsers = [{ name: 'legacy', formats: ['woff', 'truetype'] },\n  { name: 'modern', formats: ['woff2', 'woff'] }];\n// Successful font URLs in declared order; no local(), unicode-range, or download failure.\nfunction operaFonts(preloads, sources, browsers) {\n  console.log('invalid=' + preloads.filter(p => p.as !== 'font' || !p.crossorigin).map(p => p.file).join(','));\n  console.log(browsers.map(b => b.name + ':' + sources.find(s => b.formats.includes(s.format)).file).join(','));\n}\noperaFonts(operaPreloads, operaSrc, operaBrowsers);",
      "partA": {
        "ask": "An opera archive models two font-support profiles and font preloads. What does this print? Give both lines in order.",
        "accepted": [
          "invalid=chorus.woff2,solo.woff2\nlegacy:overture.woff,modern:overture.woff2"
        ]
      },
      "partB": {
        "ask": "What does font subsetting do when preparing a font for a known writing system?",
        "options": [
          "It removes unneeded glyphs from the font to reduce the downloaded resource.",
          "It replaces font outlines with raster images to speed up character rendering.",
          "It embeds the complete font in HTML to avoid requesting an external resource.",
          "It postpones font discovery until the page has completed its initial layout."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-lists-l2-s3-q15",
      "topicId": "wp-lists",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst archiveView = { total: 10000, first: 0, visible: 18, overscan: 4 };\nconst archiveLoans = ['folio', 'mapbook', 'ledger', 'gazette', 'codex', 'atlasbook'];\n// One parent query plus one per item, or one combined batch; fixed-height window.\nfunction archiveCounts(items, view) {\n  const start = Math.max(0, view.first - view.overscan);\n  const end = Math.min(view.total, view.first + view.visible + view.overscan);\n  console.log('queries=' + (1 + items.length) + ' batched=1');\n  console.log('rows=' + view.total + ' virtual=' + (end - start));\n}\narchiveCounts(archiveLoans, archiveView);",
      "partA": {
        "ask": "A library compares N+1 detail loading with one combined database query. Overscan is requested on each side but clamped at list boundaries. What does this print? Give both lines in order.",
        "accepted": [
          "queries=7 batched=1\nrows=10000 virtual=22"
        ]
      },
      "partB": {
        "ask": "How does pagination differ from using a window of rendered rows?",
        "options": [
          "Pagination trims DOM nodes as the viewport moves through a loaded dataset.",
          "Pagination retrieves a bounded page of data rather than the complete dataset.",
          "Pagination batches database lookups while retaining the full data response.",
          "Pagination compresses record fields before sending the complete data response."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-server-l2-s3-q16",
      "topicId": "wp-server",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst forgeExplain = { stage: 'COLLSCAN', docsExamined: 8000, nReturned: 4, matchingIndexExists: false };\nconst forgeSymptoms = ['slow-query', 'big-payload', 'sequential-awaits', 'cold-start'];\n// Flat explain-like plan with explicit index metadata; curated independent symptoms.\nfunction forgeDiagnose(plan, symptoms) {\n  const missing = plan.stage === 'COLLSCAN' && !plan.matchingIndexExists && plan.docsExamined > plan.nReturned * 100;\n  const fixes = { 'slow-query': 'index', 'big-payload': 'trim-fields',\n    'sequential-awaits': 'parallel-independent-io', 'cold-start': 'reduce-init' };\n  console.log('stage=' + plan.stage + ' missing=' + missing);\n  console.log(symptoms.map(s => fixes[s]).join(','));\n}\nforgeDiagnose(forgeExplain, forgeSymptoms);",
      "partA": {
        "ask": "A metal workshop profiles a selective lookup. `matchingIndexExists` is supplied metadata, and the awaited operations are independent. What does this print? Give both lines in order.",
        "accepted": [
          "stage=COLLSCAN missing=true\nindex,trim-fields,parallel-independent-io,reduce-init"
        ]
      },
      "partB": {
        "ask": "Why can a high server response delay limit perceived loading performance?",
        "options": [
          "The browser must finish decoding its hero image before it can receive HTML.",
          "The browser must compile its complete script graph before it can receive HTML.",
          "The browser must calculate its final document layout before it can receive HTML.",
          "The browser must receive the HTML bytes before discovering resources within its tags."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step in your own words how `forgeDiagnose` uses `forgeExplain` and maps the four symptoms to fixes. Explain why the stage alone would be insufficient.",
        "keyPoints": [
          "`COLLSCAN` means a collection scan, not proof of a missing index.",
          "`matchingIndexExists` explicitly reports no matching index.",
          "`docsExamined` greatly exceeds `nReturned` under the supplied heuristic.",
          "The mapping targets query work, response size, independent I/O, and initialization."
        ],
        "modelAnswer": "`forgeDiagnose` reads a collection-scan stage and checks the supplied index metadata. The plan also examines far more documents than it returns, so the exercise flags the missing matching index. A collection scan by itself would not prove that an index is absent. The lookup then suggests indexing, trimming fields, parallel independent I/O, and reducing initialization for the four symptoms in order."
      }
    },
    {
      "id": "wp-sw-l2-s3-q17",
      "topicId": "wp-sw",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst trailRequests = [{ kind: 'static', method: 'GET' }, { kind: 'html', method: 'GET' },\n  { kind: 'api', method: 'GET' }, { kind: 'api', method: 'POST' }];\nconst trailCaches = { v1: { '/shell.html': 'shell-old', '/route.js': 'route-old' },\n  v2: { '/shell.html': 'shell-new', '/route.js': 'route-new' } };\n// App policy; v2 has installed, activated and taken control before these cache reads.\nfunction trailStrategy(request) {\n  if (request.method !== 'GET') return 'network-only';\n  return { static: 'cache-first', html: 'network-first', api: 'stale-while-revalidate' }[request.kind];\n}\n// Read the active precache after cleanup; no lifecycle or network simulation.\nfunction trailUpgrade(caches, active) {\n  for (const version of Object.keys(caches)) if (version !== active) delete caches[version];\n  return ['/shell.html', '/route.js'].map(file => caches[active][file]);\n}\nconsole.log(trailRequests.map(trailStrategy).join(','));\nconsole.log(trailUpgrade(trailCaches, 'v2').join(','));",
      "partA": {
        "ask": "A trail guide chooses request strategies and separately reads precached files after an activated version takes control. What does this print? Give both lines in order.",
        "accepted": [
          "cache-first,network-first,stale-while-revalidate,network-only\nshell-new,route-new"
        ]
      },
      "partB": {
        "ask": "What does the default service worker update lifecycle generally do when a replacement finishes installing?",
        "options": [
          "It keeps the replacement waiting while open pages remain controlled by the old worker.",
          "It swaps the active worker while retaining the previous document script execution.",
          "It restarts the current document while transferring its runtime state to the worker.",
          "It removes the old HTTP cache while preserving the previous service worker registration."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-images-l2-s3-q18",
      "topicId": "wp-images",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node 22+\nconst summitSrcset = [{ file: 'ridge-480.jpg', width: 480 },\n  { file: 'ridge-800.jpg', width: 800 }, { file: 'ridge-1200.jpg', width: 1200 }];\nconst summitFiles = [{ bytes: 100000, format: 'webp' }, { bytes: 160000, format: 'avif' },\n  { bytes: 60000, format: 'webp' }];\nconst summitRatios = { webp: 0.7, avif: 0.5 };\n// Idealized smallest-wide-enough choice; no cache/network heuristics or real encoding.\nfunction summitImages(candidates, cssWidth, dpr, files) {\n  const ordered = [...candidates].sort((a, b) => a.width - b.width);\n  const selected = ordered.find(c => c.width >= cssWidth * dpr) ?? ordered.at(-1);\n  const saved = files.reduce((sum, file) => sum + file.bytes - Math.round(file.bytes * summitRatios[file.format]), 0);\n  console.log('candidate=' + selected.file + ' saved=' + saved);\n}\nsummitImages(summitSrcset, 410, 2, summitFiles);",
      "partA": {
        "ask": "A mountaineering gallery models responsive selection and image conversion. Ratios are retained-byte fractions, not savings percentages. What does this print? Give one line.",
        "accepted": [
          "candidate=ridge-1200.jpg saved=128000"
        ]
      },
      "partB": {
        "ask": "What is the difference between lossy and lossless image compression?",
        "options": [
          "Lossy compression retains source pixels; lossless compression discards subtle detail.",
          "Lossy compression changes display dimensions; lossless compression changes color depth.",
          "Lossy compression discards image information; lossless compression preserves source data.",
          "Lossy compression reduces network headers; lossless compression reduces decoding work."
        ],
        "correct": 2
      }
    }
  ],
};
