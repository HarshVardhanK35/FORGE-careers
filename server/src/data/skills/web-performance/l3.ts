// Web performance, level 3 (production level): 3 sets of 15 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const WEB_PERFORMANCE_LEVEL_3: QuestionBank = {
  skillId: "web-performance",
  level: 3,
  questions: [
    {
      "id": "wp-lab-tools-l3-s1-q01",
      "topicId": "wp-lab-tools",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Bakery checkout trace: the receipt handler blocks typing during startup.\nconst crumbTrace = [\n  { label: 'boot', start: 0, duration: 95 },\n  { label: 'receipt', start: 120, duration: 130 },\n  { label: 'badge', start: 260, duration: 50 },\n  { label: 'tax', start: 320, duration: 75 },\n  { label: 'idle-sync', start: 700, duration: 160 }\n];\nconst crumbWindow = { fcp: 100, end: 500 };\n// Whole tasks inside this fixed FCP-to-end window; no boundary-crossing tasks.\nfunction crumbBlocking(tasks, window) {\n  const included = tasks.filter(t => t.start >= window.fcp &&\n    t.start + t.duration <= window.end && t.duration > 50);\n  const total = included.reduce((sum, t) => sum + t.duration - 50, 0);\n  return included.map(t => t.label).join(',') + ';TBT=' + total;\n}\nconsole.log(crumbBlocking(crumbTrace, crumbWindow));",
      "partA": {
        "ask": "The bakery sees input stalls after first paint. What does `crumbBlocking` print? Give the single line exactly.",
        "accepted": [
          "receipt,tax;TBT=105"
        ]
      },
      "partB": {
        "ask": "The receipt calculation must remain on the main thread and its result is needed before checkout. Which change best reduces input stalls?",
        "options": [
          "Move receipt calculation into a microtask, keeping its synchronous loop intact.",
          "Mark receipt data as cacheable, keeping its synchronous processing loop intact.",
          "Split receipt calculation into smaller tasks, yielding between processing batches.",
          "Raise receipt request priority, keeping its original synchronous processing loop intact."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-crp-l3-s1-q02",
      "topicId": "wp-crp",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Ticket kiosk: both classic scripts are encountered in the document head.\nconst kioskParseEnd = 100;\nconst kioskScripts = [\n  { name: 'seat-map', mode: 'defer', ready: 20 },\n  { name: 'queue-badge', mode: 'async', ready: 40 },\n  { name: 'checkout-panel', mode: 'defer', ready: 10 }\n];\n// Zero-duration execution; one async script, no CSS or module dependencies.\nfunction kioskSchedule(scripts, parsed) {\n  const eager = scripts.filter(s => s.mode === 'async')\n    .map(s => ({ ...s, at: s.ready }));\n  let cursor = parsed;\n  const deferred = scripts.filter(s => s.mode === 'defer').map(s => {\n    cursor = Math.max(cursor, s.ready);\n    return { ...s, at: cursor };\n  });\n  return [...eager, ...deferred].sort((a, b) => a.at - b.at)\n    .map(s => s.name + ':' + (s.at >= parsed ? 'found' : 'missing')).join('|');\n}\nconsole.log(kioskSchedule(kioskScripts, kioskParseEnd));",
      "partA": {
        "ask": "The target elements appear at the end of parsing in this kiosk model. What does `kioskSchedule` print? Give one line, including separators.",
        "accepted": [
          "queue-badge:missing|seat-map:found|checkout-panel:found"
        ]
      },
      "partB": {
        "ask": "The kiosk also loads a stylesheet in the document head. Why can that stylesheet delay the first visible render?",
        "options": [
          "The browser needs matching CSS rules to compute the initial render tree.",
          "The browser needs stylesheet selectors to construct the initial HTML tree.",
          "The browser needs stylesheet completion to negotiate the document encoding.",
          "The browser needs stylesheet evaluation to discover the document language."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-network-l3-s1-q03",
      "topicId": "wp-network",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Library gateway negotiates encodings, but its cache policy lost a header.\nconst folioResponse = {\n  path: '/catalog',\n  headers: { 'content-encoding': 'br', vary: 'Accept-Language' },\n  body: 'fixed Brotli representation'\n};\nconst folioRequest = { 'accept-encoding': 'identity', 'accept-language': 'en' };\n// One cached response, no Vary:*; this demonstrates a URL-plus-Vary cache key.\n// Encoding negotiation itself is not implemented; identity is a fixed input.\nfunction folioKey(url, request, headers) {\n  const names = (headers.vary || '').toLowerCase().split(',')\n    .map(name => name.trim()).filter(Boolean);\n  return url + names.map(name => '|' + name + '=' + (request[name] || '')).join('');\n}\nconst folioOriginal = { 'accept-encoding': 'br', 'accept-language': 'en' };\nconst folioHit = folioKey(folioResponse.path, folioOriginal, folioResponse.headers)\n  === folioKey(folioResponse.path, folioRequest, folioResponse.headers);\nconsole.log('hit=' + folioHit + ';served=' + (folioHit ? folioResponse.headers['content-encoding'] : 'miss'));",
      "partA": {
        "ask": "A library client requests the identity representation after another client cached Brotli. What does this cache-key helper cause the final log to print? Give one line.",
        "accepted": [
          "hit=true;served=br"
        ]
      },
      "partB": {
        "ask": "The library wants to reduce transfer bytes further. Which compression policy is the best starting point?",
        "options": [
          "Recompress JPEG covers with Brotli and estimate savings from their pixel dimensions.",
          "Compress WOFF2 fonts with gzip and estimate savings from their character coverage.",
          "Recompress AVIF covers with gzip and estimate savings from their display dimensions.",
          "Compress HTML and JSON with Brotli or gzip and compare their encoded response sizes."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `folioKey` produces this result, why it is a gateway flaw, and how you would fix it.",
        "keyPoints": [
          "`folioKey` includes the path and `accept-language` value.",
          "`folioOriginal` and `folioRequest` differ in `accept-encoding`, which the key omits.",
          "`folioHit` permits a Brotli body for an identity request in this limited model.",
          "Add `Accept-Encoding` to `vary` and replace or invalidate old cache entries."
        ],
        "modelAnswer": "`folioKey` reads `vary` and adds the language value to the path. Both requests produce the same key because their differing `accept-encoding` values are absent from it. The simulated cache therefore serves `br` to a request for `identity`. I would preserve `Accept-Language`, add `Accept-Encoding` to `vary`, and invalidate entries stored under the old key."
      }
    },
    {
      "id": "wp-hints-l3-s1-q04",
      "topicId": "wp-hints",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Museum landing page: a team policy allows two distinct preconnect origins.\nconst muralHints = [\n  'https://art.museum.test/hero.avif',\n  'https://type.museum.test/body.woff2',\n  'https://art.museum.test/thumb.avif',\n  'https://metrics.museum.test/pixel',\n  'https://tickets.museum.test/api'\n];\nconst muralCap = 2;\n// Counts distinct origins for a local policy; does not simulate sockets or RTT.\nfunction muralAudit(urls, cap) {\n  const origins = new Set(urls.map(url => new URL(url).origin));\n  return 'origins=' + origins.size + ';excess=' + Math.max(0, origins.size - cap);\n}\nconsole.log(muralAudit(muralHints, muralCap));",
      "partA": {
        "ask": "The museum currently preconnects to every listed resource origin. What does `muralAudit` print? Give one line.",
        "accepted": [
          "origins=4;excess=2"
        ]
      },
      "partB": {
        "ask": "The hero image is needed at first render; the metrics and ticket widget wait for consent or a click. Which hint strategy best fits that need?",
        "options": [
          "Preload the metrics script before consent so its connection is available for the hero.",
          "Preconnect the hero origin early and defer widget connections until features are needed.",
          "Prefetch the ticket widget before the hero so its cached response can accelerate image loading.",
          "Use DNS prefetch for the hero origin as a substitute for its required image download."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-caching-l3-s1-q05",
      "topicId": "wp-caching",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Garden store accidentally copied its static-asset policy onto changing HTML.\nconst petalEntry = { maxAge: 600, ageAtReceipt: 240, body: 'sale-v1' };\nconst petalOriginBody = 'sale-v2';\nconst petalElapsed = [359, 360];\n// Full current ages are supplied as Age plus residence time; no other directives.\n// No clock skew, transit correction, revalidation, or stale-serving extensions.\nfunction petalFresh(entry, elapsed) {\n  const age = entry.ageAtReceipt + elapsed;\n  return age < entry.maxAge;\n}\nfunction petalRead(entry, elapsed, current) {\n  return elapsed + ':' + (petalFresh(entry, elapsed) ? entry.body : current);\n}\nconsole.log(petalElapsed.map(seconds =>\n  petalRead(petalEntry, seconds, petalOriginBody)).join('|'));",
      "partA": {
        "ask": "A sale page changed at the origin after the cached copy was received. A stale entry fetches the current body in this model. What does the final log print? Give one line.",
        "accepted": [
          "359:sale-v1|360:sale-v2"
        ]
      },
      "partB": {
        "ask": "For future releases, the garden store wants changed HTML to be checked before HTTP-cache reuse while hashed assets stay cheap to load. Which policy fits?",
        "options": [
          "Give HTML `immutable` and give hashed assets `no-cache` to track deployment changes.",
          "Give HTML `no-cache` and give hashed assets a long `max-age` with `immutable`.",
          "Give HTML `no-store` and give hashed assets `no-store` to preserve reusable responses.",
          "Give HTML a long `max-age` and give hashed assets `no-cache` to refresh versioned files."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-bundle-l3-s1-q06",
      "topicId": "wp-bundle",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Observatory build report: fixed Brotli KiB from the release artifact report.\nconst orbitChunks = [\n  { file: 'orbit-entry.js', kib: 42, initial: true },\n  { file: 'orbit-vendor.js', kib: 76, initial: true },\n  { file: 'orbit-chart.js', kib: 58, initial: false },\n  { file: 'orbit-shared.js', kib: 19, initial: true }\n];\nconst orbitBudget = 125;\n// Manifest lists distinct files once; sums initial Brotli KiB, not parse time.\nfunction orbitGate(chunks, budget) {\n  const initial = chunks.filter(chunk => chunk.initial);\n  const total = initial.reduce((sum, chunk) => sum + chunk.kib, 0);\n  return total > budget ? 'FAIL over=' + (total - budget) + 'KiB' : 'PASS';\n}\nconst orbitBefore = orbitGate(orbitChunks, orbitBudget);\nconst orbitAfter = orbitGate(orbitChunks.map(chunk =>\n  chunk.file === 'orbit-vendor.js' ? { ...chunk, kib: 60 } : chunk), orbitBudget);\nconsole.log(orbitBefore + ' -> ' + orbitAfter);",
      "partA": {
        "ask": "The observatory replaces a dependency in `orbit-vendor.js` without changing the other chunks. What does the final log print? Give one line.",
        "accepted": [
          "FAIL over=12KiB -> PASS"
        ]
      },
      "partB": {
        "ask": "The team also wants unused library exports removed during a production build. Which package characteristic helps tree shaking?",
        "options": [
          "CommonJS wrappers and top-level registration calls help remove unused library export code.",
          "A single global script and runtime property lookup help remove unused exports.",
          "A precompressed archive and a longer cache lifetime help remove unused exports.",
          "ES module exports and accurate side-effect metadata help remove unused code."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `orbitGate` evaluates the two builds and what this result cannot establish about user experience.",
        "keyPoints": [
          "`orbitGate` includes three initial files and excludes `orbit-chart.js`.",
          "The original initial size is 137 KiB, 12 KiB above `orbitBudget`.",
          "Reducing `orbit-vendor.js` by 16 KiB makes the new total 121 KiB.",
          "Transfer-size compliance does not prove low execution time or good field metrics."
        ],
        "modelAnswer": "`orbitGate` filters for initial files, so the deferred chart does not count toward this gate. The first build totals 137 KiB and exceeds `orbitBudget` by 12 KiB. Replacing the vendor dependency reduces that total to 121 KiB, which passes. This checks a transfer-size budget; I would still measure execution cost and real user performance."
      }
    },
    {
      "id": "wp-split-l3-s1-q07",
      "topicId": "wp-split",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Aquarium route: a failed chunk leaves the loading overlay stuck.\nconst reefLoads = [\n  { file: 'reef-map.js', ok: true },\n  { file: 'reef-guide.js', ok: false }\n];\nconst reefState = { loading: false, screen: 'previous' };\n// Fixed promises stand in for imports; no network, retry, or module evaluation.\nfunction reefImport(chunk) {\n  return chunk.ok ? Promise.resolve(chunk.file) : Promise.reject(new Error('chunk missing'));\n}\nasync function reefNavigate(chunks) {\n  reefState.loading = true;\n  try {\n    await Promise.all(chunks.map(reefImport));\n    reefState.loading = false;\n    reefState.screen = 'map';\n  } catch {\n    reefState.screen = 'fallback';\n  }\n  return 'loading=' + reefState.loading + ';screen=' + reefState.screen;\n}\nconsole.log(await reefNavigate(reefLoads));",
      "partA": {
        "ask": "The aquarium user navigates while one route chunk is unavailable. What does `reefNavigate` print? Give one line.",
        "accepted": [
          "loading=true;screen=fallback"
        ]
      },
      "partB": {
        "ask": "What lifecycle change best fixes the stuck loading overlay while retaining a visible failure state?",
        "options": [
          "Clear `reefState.loading` in a `finally` block and keep the failure screen assignment.",
          "Clear `reefState.loading` when navigation starts and remove the failure screen assignment.",
          "Clear `reefState.loading` before importing chunks and leave the failure state unchanged.",
          "Clear `reefState.loading` in the success path and schedule a new navigation on failure."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-mainthread-l3-s1-q08",
      "topicId": "wp-mainthread",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\nimport { Worker } from 'node:worker_threads';\nimport { once } from 'node:events';\n// Music editor transfers a disposable sample buffer for background analysis.\nconst tempoSamples = new ArrayBuffer(12);\nnew Uint8Array(tempoSamples).set([3, 5, 7]);\n// Node worker models transferable ownership; no browser DOM or CPU timing.\nasync function tempoAnalyze(buffer) {\n  const worker = new Worker(`\n    const { parentPort } = require('node:worker_threads');\n    parentPort.once('message', buffer => {\n      const total = new Uint8Array(buffer).reduce((sum, n) => sum + n, 0);\n      parentPort.postMessage(total);\n    });\n  `, { eval: true });\n  const reply = once(worker, 'message');\n  const before = buffer.byteLength;\n  worker.postMessage(buffer, [buffer]);\n  const after = buffer.byteLength;\n  const [total] = await reply;\n  await worker.terminate();\n  return before + '->' + after + ';sum=' + total;\n}\nconsole.log(await tempoAnalyze(tempoSamples));",
      "partA": {
        "ask": "The music editor no longer needs the original sample storage after submission. What does `tempoAnalyze` print? Give one line.",
        "accepted": [
          "12->0;sum=15"
        ]
      },
      "partB": {
        "ask": "A browser version must keep controls responsive while analyzing a large sample. Which architecture best fits that need?",
        "options": [
          "Run analysis in a promise callback, return compact results, and update controls afterward.",
          "Run analysis in an animation callback, retain its full loop, and update controls afterward.",
          "Run analysis in a worker, return compact results, and update controls on the main thread.",
          "Run analysis in a deferred script, retain its loop, and update controls after parsing."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-images-l3-s1-q09",
      "topicId": "wp-images",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Travel booking page: server template metadata for the hero and two thumbnails.\nconst atlasImages = [\n  { id: 'atlas-hero', width: 1200, height: 800, loading: 'lazy', lcp: true },\n  { id: 'atlas-cabin', width: 480, loading: 'lazy', lcp: false },\n  { id: 'atlas-trail', width: 480, height: 320, loading: 'lazy', lcp: false }\n];\n// Audits explicit positive dimensions and a known LCP candidate; no CSS sizing.\n// Metadata is already parsed; this is not a general HTML or LCP detector.\nfunction atlasAudit(images) {\n  return images.flatMap(image => {\n    const issues = [];\n    if (!(image.width > 0 && image.height > 0)) issues.push(image.id + ':space');\n    if (image.lcp && image.loading === 'lazy') issues.push(image.id + ':lazy-lcp');\n    return issues;\n  }).join('|');\n}\nconsole.log(atlasAudit(atlasImages));",
      "partA": {
        "ask": "The travel team reused its thumbnail component for the hero. What does `atlasAudit` print? Give one line in the printed order.",
        "accepted": [
          "atlas-hero:lazy-lcp|atlas-cabin:space"
        ]
      },
      "partB": {
        "ask": "The team fixes the flagged template attributes. Which further change addresses excessive image bytes on narrow high-density screens?",
        "options": [
          "Supply responsive candidates with `srcset` and accurate `sizes` for the actual rendered layout.",
          "Give the desktop image a shorter cache lifetime and retain its existing pixel dimensions.",
          "Preload the desktop image from multiple origins and retain its existing pixel dimensions.",
          "Give the desktop image a lower fetch priority and retain its existing pixel dimensions."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `atlasAudit` identifies the regressions and how you would repair the template.",
        "keyPoints": [
          "`atlas-hero` has dimensions but combines `lcp: true` with lazy loading.",
          "`atlas-cabin` lacks `height`, so its explicit dimensions fail the audit.",
          "`atlas-trail` satisfies the two checks and adds no issue.",
          "Remove hero lazy loading and supply correct cabin dimensions; CSS space reservation is outside this helper."
        ],
        "modelAnswer": "`atlasAudit` visits the images in template order and checks dimensions before loading behavior. `atlas-hero` has space metadata but is flagged because a known LCP candidate is lazy loaded. `atlas-cabin` is flagged for its missing `height`, while `atlas-trail` passes. I would remove lazy loading from the hero and provide the cabin dimensions, then verify the rendered page because the helper does not inspect CSS."
      }
    },
    {
      "id": "wp-layout-l3-s1-q10",
      "topicId": "wp-layout",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Newsroom carousel trace: scores are fixed observations, not measured here.\nconst pressShifts = [\n  { at: 100, score: 0.04, recentInput: false },\n  { at: 700, score: 0.06, recentInput: false },\n  { at: 1200, score: 0.40, recentInput: true },\n  { at: 1600, score: 0.03, recentInput: false },\n  { at: 2700, score: 0.08, recentInput: false },\n  { at: 3100, score: 0.02, recentInput: false }\n];\n// Sorted layout-shift entries with browser-provided recent-input flags.\n// Session gaps <1s, windows <5s; no viewport geometry or input detection.\nfunction pressCLS(entries) {\n  let first = 0, previous = 0, sum = 0, largest = 0;\n  for (const entry of entries.filter(e => !e.recentInput)) {\n    if (sum && entry.at - previous < 1000 && entry.at - first < 5000) {\n      sum += entry.score;\n    } else {\n      first = entry.at;\n      sum = entry.score;\n    }\n    previous = entry.at;\n    largest = Math.max(largest, sum);\n  }\n  return largest.toFixed(2);\n}\nconsole.log(pressCLS(pressShifts));",
      "partA": {
        "ask": "The newsroom release report uses `pressCLS` to summarize this trace. What does it print? Give a decimal with two digits after the point.",
        "accepted": [
          "0.13"
        ]
      },
      "partB": {
        "ask": "The carousel also animates a decorative badge. Which property choice best reduces layout work during that animation?",
        "options": [
          "Animate the badge margin so the layout engine can reuse the original flow positions.",
          "Animate the badge width so the layout engine can skip recalculating neighboring boxes.",
          "Animate the badge padding so visual movement can bypass layout of surrounding content.",
          "Animate the badge transform so visual movement can avoid changing its flow geometry."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-lists-l3-s1-q11",
      "topicId": "wp-lists",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Auction desk lists immutable numeric lot IDs in descending order.\nconst gavelRows = [90, 80, 70, 60, 50, 40];\nconst gavelSize = 3;\n// Array slices model live offset reads; no database snapshot or deleted IDs.\nfunction gavelOffset(rows, page) {\n  return rows.slice((page - 1) * gavelSize, page * gavelSize);\n}\n// Unique descending IDs form the entire cursor; no duplicate sort values.\nfunction gavelAfter(rows, last) {\n  return rows.filter(id => id < last).slice(0, gavelSize);\n}\nconst gavelFirst = gavelOffset(gavelRows, 1);\ngavelRows.unshift(100);\nconst gavelLast = gavelFirst.at(-1);\nconsole.log('offset=' + gavelOffset(gavelRows, 2).join(','));\nconsole.log('cursor=' + gavelAfter(gavelRows, gavelLast).join(','));",
      "partA": {
        "ask": "A new auction lot arrives between the first and second page requests. What do the two logs print? Give both lines in order.",
        "accepted": [
          "offset=70,60,50\ncursor=60,50,40"
        ]
      },
      "partB": {
        "ask": "On a large collection with the same unique descending ID sort, which database setup best supports fast cursor page reads?",
        "options": [
          "Use a larger offset on an unindexed ID sort so the database can seek near the cursor.",
          "Use a computed random sort key per request so the database can reuse the cursor position.",
          "Use an index matching the ID range and sort so the database can efficiently seek near the cursor.",
          "Use a full collection count before the ID range so the database can skip the range scan."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-server-l3-s1-q12",
      "topicId": "wp-server",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\nimport { Buffer } from 'node:buffer';\n// Repair-shop API: details intended for the edit screen leaked into list rows.\nconst wrenchRows = [\n  { id: 1, name: 'Ada', notes: 'x'.repeat(40), audit: 'y'.repeat(20) },\n  { id: 2, name: 'Bo', notes: 'x'.repeat(40), audit: 'y'.repeat(20) }\n];\nconst wrenchListFields = ['id', 'name'];\n// Compact JSON UTF-8 body bytes from fixed records; no headers or compression.\nfunction wrenchBytes(rows) {\n  return Buffer.byteLength(JSON.stringify(rows), 'utf8');\n}\nfunction wrenchProject(rows, fields) {\n  return rows.map(row => Object.fromEntries(fields.map(key => [key, row[key]])));\n}\nconst wrenchSlim = wrenchProject(wrenchRows, wrenchListFields);\nconsole.log(wrenchBytes(wrenchRows) + '->' + wrenchBytes(wrenchSlim));\nconsole.log('saved=' + (wrenchBytes(wrenchRows) - wrenchBytes(wrenchSlim)));",
      "partA": {
        "ask": "The repair-shop list page uses just the requested fields. What do the two logs print? Give both lines in order, counting compact JSON body bytes.",
        "accepted": [
          "208->44\nsaved=164"
        ]
      },
      "partB": {
        "ask": "What server-side change best addresses this overfetching before the records travel from the database to the application?",
        "options": [
          "Compress the HTTP response after reading full records and keep the database query unchanged.",
          "Project list fields in database queries and fetch detail fields for the edit view.",
          "Hide unused fields in the client view after receiving full records from the server.",
          "Increase the response cache lifetime after reading the full records from the application database."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `wrenchProject` changes the payload, what `wrenchBytes` measures, and where the production fix belongs.",
        "keyPoints": [
          "`wrenchProject` keeps `id` and `name` in `wrenchSlim`.",
          "`notes` and `audit` disappear from the list response.",
          "`wrenchBytes` counts compact JSON UTF-8 body bytes, not compressed network bytes.",
          "Database projection avoids fetching unnecessary fields before application-side serialization."
        ],
        "modelAnswer": "`wrenchProject` builds a new object for each record using `wrenchListFields`. That removes `notes` and `audit` from `wrenchSlim` while keeping the list fields. `wrenchBytes` serializes each array and counts its UTF-8 body bytes, so the difference is an uncompressed payload saving. In production I would apply projection in the database query and load detail fields when the edit screen needs them."
      }
    },
    {
      "id": "wp-rum-l3-s1-q13",
      "topicId": "wp-rum",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Ferry portal compares like-for-like mobile LCP samples in milliseconds.\nconst harborBefore = [1800, 2000, 2100, 2200, 2300, 2400, 2800, 4000];\nconst harborAfter = [1900, 2050, 2150, 2250, 2350, 2700, 2900, 4100];\nconst harborTolerance = 200;\n// Nearest-rank p75 for this release gate, not a production confidence estimator.\n// Tiny fixed cohorts illustrate arithmetic; same device/page mix is assumed.\nfunction harborP75(samples) {\n  const ordered = [...samples].sort((a, b) => a - b);\n  return ordered[Math.ceil(0.75 * ordered.length) - 1];\n}\nfunction harborGate(before, after, tolerance) {\n  const delta = harborP75(after) - harborP75(before);\n  return 'delta=' + delta + ';' + (delta > tolerance ? 'REGRESSION' : 'PASS');\n}\nconsole.log(harborGate(harborBefore, harborAfter, harborTolerance));",
      "partA": {
        "ask": "The ferry portal uses the stated nearest-rank release gate. What does `harborGate` print? Give one line.",
        "accepted": [
          "delta=300;REGRESSION"
        ]
      },
      "partB": {
        "ask": "For a public release decision, which evidence plan best addresses the limits of this tiny demonstration?",
        "options": [
          "Use the fastest new lab run and compare it with the previous release field cohort.",
          "Combine desktop and mobile visits into one average and compare it with a single lab run.",
          "Use the smallest reported field value per release and compare the two minimum values.",
          "Gather larger matched field cohorts and use lab traces to investigate observed build regressions."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-thirdparty-l3-s1-q14",
      "topicId": "wp-thirdparty",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Sports club removes a chat tag but its independently injected iframe remains.\nconst rallyResources = [\n  { name: 'rally-app', owner: 'club', kib: 95 },\n  { name: 'rally-chat-loader', owner: 'chat', kib: 18 },\n  { name: 'rally-chat-frame', owner: 'chat', kib: 72 },\n  { name: 'rally-chat-icons', owner: 'chat', kib: 10 },\n  { name: 'rally-stats', owner: 'stats', kib: 25 }\n];\n// Distinct fixed transfer entries; no shared-resource attribution or cache hits.\nfunction rallyWeight(resources) {\n  return resources.reduce((total, resource) => total + resource.kib, 0);\n}\nconst rallyTagOnly = rallyResources.filter(r => r.name !== 'rally-chat-loader');\nconst rallyNoChat = rallyResources.filter(r => r.owner !== 'chat');\nconsole.log('tag-only=' + rallyWeight(rallyTagOnly) + 'KiB');\nconsole.log('no-chat=' + rallyWeight(rallyNoChat) + 'KiB');",
      "partA": {
        "ask": "The sports club compares removing the loader tag with disabling the chat integration completely. What do the two logs print? Give both lines in order.",
        "accepted": [
          "tag-only=202KiB\nno-chat=120KiB"
        ]
      },
      "partB": {
        "ask": "Which review would best explain why removing the visible tag failed to eliminate the chat integration?",
        "options": [
          "Inspect request initiators and integration settings to find other paths that inject the frame.",
          "Inspect the document cache lifetime and assume the remaining frame belongs to the app bundle.",
          "Inspect the script minification ratio and assume the remaining frame is a compressed loader copy.",
          "Inspect the image display dimensions and assume the remaining frame is a resized icon request."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-fonts-l3-s1-q15",
      "topicId": "wp-fonts",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport console from \"node:console\";\n// Theatre checkout preloads same-origin fonts; one declaration has wrong metadata.\nconst stageLinks = [\n  { href: '/stage-body.woff2', rel: 'preload', as: 'font', crossOrigin: 'anonymous' },\n  { href: '/stage-title.woff2', rel: 'preload', as: 'fetch', crossOrigin: 'anonymous' },\n  { href: '/stage-icons.woff2', rel: 'preload', as: 'font' }\n];\n// Audits intended font preload metadata for anonymous font fetches.\n// No fetch, CSS matching, MIME checking, CSP, or browser font-display timing.\nfunction stageAudit(links) {\n  return links.filter(link => link.rel === 'preload').map(link => {\n    const issues = [];\n    if (link.as !== 'font') issues.push('as');\n    if (!['', 'anonymous'].includes(link.crossOrigin)) issues.push('cors');\n    return link.href + ':' + (issues.join('+') || 'ok');\n  }).join('|');\n}\nconsole.log(stageAudit(stageLinks));",
      "partA": {
        "ask": "The theatre template uses `crossOrigin` as parsed attribute metadata: an empty string means a present, empty `crossorigin` attribute. What does `stageAudit` print? Give one line.",
        "accepted": [
          "/stage-body.woff2:ok|/stage-title.woff2:as|/stage-icons.woff2:cors"
        ]
      },
      "partB": {
        "ask": "The theatre wants body text readable promptly and the downloaded font to replace it even after a slow download. Which `font-display` policy best matches that preference?",
        "options": [
          "Use `block` so fallback text appears after the longer block period and can later be replaced.",
          "Use `swap` so fallback text appears after a very short block period and can later be replaced.",
          "Use `optional` so fallback text appears after a very short block period with no swap period.",
          "Use `fallback` so fallback text appears after a very short block period with a short swap period."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `stageAudit` classifies the three declarations and what must match for useful font preloading.",
        "keyPoints": [
          "`stage-body.woff2` has `as: font` and anonymous CORS metadata.",
          "`stage-title.woff2` fails the intended destination check because its `as` is `fetch`.",
          "`stage-icons.woff2` has missing `crossOrigin`, unlike an explicitly empty attribute.",
          "Use a matching font URL, destination, and anonymous CORS mode; same-origin fonts also need `crossorigin`."
        ],
        "modelAnswer": "`stageAudit` evaluates the preload entries in order and collects destination and CORS metadata issues. `stage-body.woff2` passes, while `stage-title.woff2` has the wrong `as` value for the intended font preload. `stage-icons.woff2` lacks `crossOrigin`; an explicit empty value would pass this check. I would correct those declarations and verify that the preload URL and request mode match the font actually used by CSS, including on the same origin."
      }
    },
    {
      "id": "wp-vitals-l3-s2-q01",
      "topicId": "wp-vitals",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Bakery checkout RUM export; durations are milliseconds.\nconst crumbVisits = [\n  { lcp: 1800, inp: 120, cls: 0.04 },\n  { lcp: 2500, inp: 200, cls: 0.10 },\n  { lcp: 2600, inp: 180, cls: 0.12 },\n  { lcp: 4100, inp: 510, cls: 0.08 }\n];\n// Counts good samples per metric; not a percentile estimator or RUM SDK.\nfunction crumbCoverage(crumbSamples) {\n  const crumbLimits = { lcp: 2500, inp: 200, cls: 0.1 };\n  return Object.entries(crumbLimits).map(([crumbMetric, crumbLimit]) => {\n    const crumbGood = crumbSamples.filter(crumbVisit =>\n      crumbVisit[crumbMetric] <= crumbLimit).length;\n    return crumbMetric + '=' + (100 * crumbGood / crumbSamples.length) + '%';\n  }).join(' ');\n}\nconsole.log(crumbCoverage(crumbVisits));",
      "partA": {
        "ask": "A bakery reviews `crumbVisits` after a checkout release. What does this print? Give the single line exactly.",
        "accepted": [
          "lcp=50% inp=75% cls=75%"
        ]
      },
      "partB": {
        "ask": "The bakery also has a lab report. Which practice best supports a production Core Web Vitals assessment?",
        "options": [
          "Use the median Lighthouse run as the production assessment for mobile visitors.",
          "Use the fastest synthetic run as the production assessment for desktop visitors.",
          "Use the 75th percentile of field measurements, separating mobile and desktop visitors.",
          "Use the average server response as the production assessment for returning visitors."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-crp-l3-s2-q02",
      "topicId": "wp-crp",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Cinema landing-page head after a CSS-loading change.\nconst reelLinks = [\n  { href: '/reel-base.css', rel: 'stylesheet', media: 'all' },\n  { href: '/reel-wide.css', rel: 'stylesheet', media: '(min-width: 900px)' },\n  { href: '/reel-poster.css', rel: 'stylesheet', media: 'print' },\n  { href: '/reel-theme.css', rel: 'preload', media: 'all' }\n];\nconst reelScreens = [800, 1200];\n// Enabled head links only; supports these three media values, no script mutations.\nfunction reelBlocking(reelWidth) {\n  return reelLinks.filter(reelLink => reelLink.rel === 'stylesheet' &&\n    (reelLink.media === 'all' ||\n     (reelLink.media === '(min-width: 900px)' && reelWidth >= 900)))\n    .map(reelLink => reelLink.href).join(',');\n}\nfor (const reelWidth of reelScreens) {\n  console.log(reelWidth + ':' + reelBlocking(reelWidth));\n}",
      "partA": {
        "ask": "A cinema changes head links to reduce blocking CSS. What does this print for the two viewport widths? Give both lines in order.",
        "accepted": [
          "800:/reel-base.css\n1200:/reel-base.css,/reel-wide.css"
        ]
      },
      "partB": {
        "ask": "The cinema also nests a critical CSS import inside `/reel-base.css`. Which review finding identifies its discovery cost?",
        "options": [
          "Imports delay discovery until parent CSS parsing; head links expose URLs directly during HTML parsing.",
          "The imported sheet is parsed on a worker after downloading; inline CSS can restore main-thread parsing.",
          "The imported sheet uses its parent connection exclusively; a head link can enable a second CSS connection.",
          "The imported sheet is fetched after fonts finish loading; a font preload can advance its discovery."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-network-l3-s2-q03",
      "topicId": "wp-network",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Ferry timetable: fixed navigation trace, milliseconds from navigation start.\nconst harborTrace = {\n  startTime: 0, requestStart: 90, responseStart: 420, responseEnd: 780\n};\nconst harborTrial = { ...harborTrace, responseEnd: 600 };\n// Navigation TTFB and response interval; no redirects, decoding or rendering model.\nfunction harborSplit(harborTiming) {\n  const harborFirstByte = harborTiming.responseStart - harborTiming.startTime;\n  const harborResponse = harborTiming.responseEnd - harborTiming.responseStart;\n  const harborWait = harborTiming.responseStart - harborTiming.requestStart;\n  return 'ttfb=' + harborFirstByte + ' wait=' + harborWait +\n    ' response=' + harborResponse;\n}\nconsole.log(harborSplit(harborTrace));\nconsole.log(harborSplit(harborTrial));",
      "partA": {
        "ask": "A ferry team records an uncompressed trace and a fixed compression trial in `harborTrial`. What does this print? Give two lines; durations are milliseconds.",
        "accepted": [
          "ttfb=420 wait=330 response=360\nttfb=420 wait=330 response=180"
        ]
      },
      "partB": {
        "ask": "The ferry API negotiates compressed variants through a shared cache. Which header design supports correct variant reuse?",
        "options": [
          "Set Content-Encoding to Accept-Encoding, and use Vary to name the response compression format.",
          "Set Content-Length to the original size, and use Vary to name the response content type.",
          "Set Accept-Encoding on the response, and use Vary to name the selected compression format.",
          "Set Content-Encoding to the applied coding, and include Accept-Encoding in the Vary header."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `harborSplit` processes both traces and what the trial establishes.",
        "keyPoints": [
          "`harborSplit` subtracts `startTime` from `responseStart` for navigation TTFB.",
          "Subtracting `requestStart` gives a different interval from navigation TTFB.",
          "`harborTrial` changes `responseEnd`, reducing the response interval by 180 ms.",
          "The fixed trial does not establish that compression reduces server waiting time."
        ],
        "modelAnswer": "`harborSplit` calculates navigation TTFB from `startTime`, giving 420 ms in both traces. Its request-to-first-byte interval is 330 ms because `requestStart` is 90 ms. The response interval falls from 360 ms to 180 ms when `harborTrial` changes `responseEnd`. This fixed trial shows a shorter response interval without a change in the first-byte timing."
      }
    },
    {
      "id": "wp-hints-l3-s2-q04",
      "topicId": "wp-hints",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Museum build manifest accidentally keeps an old exhibition image hint.\nconst galleryHints = [\n  { href: '/gallery-winter.avif', as: 'image' },\n  { href: '/gallery-display.woff2', as: 'font' },\n  { href: '/gallery-shell.css', as: 'style' }\n];\nconst galleryUses = [\n  { href: '/gallery-summer.avif', as: 'image' },\n  { href: '/gallery-display.woff2', as: 'font' },\n  { href: '/gallery-shell.css', as: 'style' }\n];\n// Exact URL/destination audit; matching credentials assumed, no responsive candidates.\nfunction galleryUnused(galleryPreloads, galleryConsumers) {\n  return galleryPreloads.filter(galleryHint => !galleryConsumers.some(galleryUse =>\n    galleryUse.href === galleryHint.href && galleryUse.as === galleryHint.as))\n    .map(galleryHint => galleryHint.href).join(',');\n}\nconsole.log('unused=' + galleryUnused(galleryHints, galleryUses));",
      "partA": {
        "ask": "The museum shipped `galleryHints` beside the current consumers in `galleryUses`. What does its build audit print? Give one line.",
        "accepted": [
          "unused=/gallery-winter.avif"
        ]
      },
      "partB": {
        "ask": "A separate museum font hint lacks `crossorigin`. Which change addresses that font preload defect?",
        "options": [
          "Change the font preload to a style destination so the CSS font loader can reuse it.",
          "Add anonymous CORS to the font preload so its mode matches the font request.",
          "Give the font preload a script destination so font parsing can start during download.",
          "Mark the font preload as print media so its response becomes eligible for reuse."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-caching-l3-s2-q05",
      "topicId": "wp-caching",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Orchard stock widget; cache ages are supplied by a recorded request trace.\nconst grovePolicy = { maxAge: 60, staleWhileRevalidate: 30 };\nconst groveRequests = [59, 60, 89, 91];\n// Independent GET ages in seconds; SWR permitted, no validators or failed refreshes modeled.\nfunction groveAction(groveAge) {\n  if (groveAge < grovePolicy.maxAge) return 'cache:no-fetch';\n  if (groveAge < grovePolicy.maxAge + grovePolicy.staleWhileRevalidate) {\n    return 'stale:background-fetch';\n  }\n  return 'network:foreground-fetch';\n}\nfor (const groveAge of groveRequests) {\n  console.log(groveAge + ':' + groveAction(groveAge));\n}",
      "partA": {
        "ask": "Treat `groveRequests` as independent cache snapshots, with no completed refresh carried between them. What does the orchard widget print? Give four lines.",
        "accepted": [
          "59:cache:no-fetch\n60:stale:background-fetch\n89:stale:background-fetch\n91:network:foreground-fetch"
        ]
      },
      "partB": {
        "ask": "The orchard also deploys hashed JavaScript and changeable HTML. Which policy supports fast assets and discoverable releases?",
        "options": [
          "Give HTML a year of immutable caching, and give hashed JavaScript shorter freshness.",
          "Give HTML private caching without validators, and give hashed JavaScript no-store response caching.",
          "Give hashed JavaScript long immutable caching, and make HTML revalidate before reuse.",
          "Give hashed JavaScript no-cache revalidation, and give HTML a year of freshness without validation."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-bundle-l3-s2-q06",
      "topicId": "wp-bundle",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Observatory production stats: transferred KiB, already deduplicated by module ID.\nconst orbitBefore = [\n  { id: 'orbit-shell', kib: 32 }, { id: 'orbit-chart', kib: 80 },\n  { id: 'orbit-dates-heavy', kib: 68 }\n];\nconst orbitAfter = [\n  { id: 'orbit-shell', kib: 32 }, { id: 'orbit-chart', kib: 80 },\n  { id: 'orbit-dates-heavy', kib: 68 }, { id: 'orbit-dates-light', kib: 9 }\n];\n// Totals fixed report entries; no bundler execution or compression prediction.\nfunction orbitDelta(orbitOld, orbitNew) {\n  const orbitSum = orbitItems => orbitItems.reduce((orbitN, orbitItem) =>\n    orbitN + orbitItem.kib, 0);\n  return 'before=' + orbitSum(orbitOld) + ' after=' + orbitSum(orbitNew) +\n    ' saved=' + (orbitSum(orbitOld) - orbitSum(orbitNew));\n}\nconsole.log(orbitDelta(orbitBefore, orbitAfter));",
      "partA": {
        "ask": "The observatory expected a smaller bundle after replacing its date utility, but a chart still imports the old package. What does `orbitDelta` print? Give one line; sizes are KiB.",
        "accepted": [
          "before=180 after=189 saved=-9"
        ]
      },
      "partB": {
        "ask": "During the bundle review, which change best supports tree shaking of an unused utility export?",
        "options": [
          "Convert the package interface to dynamic require calls and mark side effects as present.",
          "Preserve static ES module exports and accurately declare which files have side effects.",
          "Place the exports on a mutable global object and minify the property names during builds.",
          "Wrap the exports in runtime conditionals and concatenate the package before dependency analysis."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `orbitDelta` contradicts the expected saving and how you would investigate it.",
        "keyPoints": [
          "`orbitBefore` totals 180 KiB and `orbitAfter` totals 189 KiB.",
          "`orbit-dates-heavy` remains in `orbitAfter` alongside `orbit-dates-light`.",
          "`orbitDelta` subtracts the new total from the old, yielding negative savings.",
          "Inspect import paths and transitive dependencies before claiming the replacement saved bytes."
        ],
        "modelAnswer": "`orbitDelta` sums the fixed module sizes and gets 180 KiB before and 189 KiB after. The new report contains `orbit-dates-light`, but it still contains `orbit-dates-heavy`. Subtracting the new total from the old therefore gives -9 KiB. I would trace the chart dependency and remove or replace that remaining import before measuring another build."
      }
    },
    {
      "id": "wp-split-l3-s2-q07",
      "topicId": "wp-split",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Clinic dashboard: a returning tab requests a chunk deleted during deployment.\nconst wardAssets = new Map([['/ward-chart.b2.js', 'chart-ready']]);\nconst wardLog = [];\n// Explicit app retry policy, not an import-cache model; network is a fixed asset map.\nasync function wardFetch(wardUrl) {\n  wardLog.push(wardUrl);\n  if (!wardAssets.has(wardUrl)) throw new Error('missing-chunk');\n  return wardAssets.get(wardUrl);\n}\nasync function wardLoad(wardUrl) {\n  for (let wardAttempt = 0; wardAttempt < 2; wardAttempt++) {\n    try { return await wardFetch(wardUrl); }\n    catch (wardFailure) {\n      if (wardAttempt === 1) return wardFailure.message;\n    }\n  }\n}\nconsole.log('result=' + await wardLoad('/ward-chart.a1.js'));\nconsole.log('attempts=' + wardLog.length);",
      "partA": {
        "ask": "A clinic adds one retry to a chunk loader after a deployment. What does this print for its returning tab? Give both lines in order.",
        "accepted": [
          "result=missing-chunk\nattempts=2"
        ]
      },
      "partB": {
        "ask": "For a future deployment, which review finding addresses the clinic’s returning-tab failure mode?",
        "options": [
          "Disable compression for chunk responses so an older runtime can interpret newer module names.",
          "Increase chunk priority during download so an older runtime can discover renamed module paths.",
          "Merge route chunks into larger groups so an older runtime can translate obsolete chunk addresses.",
          "Retain previous hashed chunks during a deployment rollout so older tabs can finish loading their dependencies."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-mainthread-l3-s2-q08",
      "topicId": "wp-mainthread",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport { Worker } from 'node:worker_threads';\nimport { once } from 'node:events';\n// Radio editor sends fixed PCM samples to a background computation.\nconst radioBytes = new ArrayBuffer(8);\nnew Uint8Array(radioBytes).set([1, 2, 3, 4, 5, 6, 7, 8]);\n// Node worker transfer models ownership; no browser DOM or scheduling times.\nasync function radioOffload(radioPayload) {\n  const radioWorker = new Worker(`\n    const { parentPort } = require('node:worker_threads');\n    parentPort.once('message', radioInput => {\n      const radioTotal = new Uint8Array(radioInput).reduce((a, b) => a + b, 0);\n      parentPort.postMessage(radioTotal);\n      parentPort.close();\n    });\n  `, { eval: true });\n  const radioReply = once(radioWorker, 'message');\n  console.log('before=' + radioPayload.byteLength);\n  radioWorker.postMessage(radioPayload, [radioPayload]);\n  console.log('after=' + radioPayload.byteLength);\n  const [radioSum] = await radioReply;\n  console.log('sum=' + radioSum);\n  await radioWorker.terminate();\n}\nawait radioOffload(radioBytes);",
      "partA": {
        "ask": "The radio editor uses a worker for its sample calculation. What does this print? Give the three lines in order.",
        "accepted": [
          "before=8\nafter=0\nsum=36"
        ]
      },
      "partB": {
        "ask": "The radio editor must also update hundreds of DOM meters while keeping input responsive. Which approach suits that separate task?",
        "options": [
          "Split DOM updates into small main-thread batches, yielding between batches for input.",
          "Move DOM updates into a worker, querying document there before posting completion messages.",
          "Keep DOM updates inside a Promise chain, treating microtasks as opportunities for painting.",
          "Debounce the entire redraw, treating the final large synchronous update as responsive work."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-images-l3-s2-q09",
      "topicId": "wp-images",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Aquarium hero picture; a mobile visitor supports AVIF but not WebP.\nconst reefSources = [\n  { type: 'image/webp', minWidth: 0, src: '/reef-mobile.webp' },\n  { type: 'image/avif', minWidth: 1000, src: '/reef-wide.avif' },\n  { type: 'image/jpeg', minWidth: 0, src: '/reef-fallback.jpg' },\n  { type: 'image/avif', minWidth: 0, src: '/reef-mobile.avif' }\n];\nconst reefClient = { width: 700, types: new Set(['image/avif', 'image/jpeg']) };\n// Ordered picture sources with one URL each; no srcset density selection or fetch errors.\nfunction reefPick(reefEntries, reefBrowser) {\n  const reefChosen = reefEntries.find(reefEntry =>\n    reefBrowser.types.has(reefEntry.type) && reefBrowser.width >= reefEntry.minWidth);\n  return reefChosen?.src ?? '/reef-img.jpg';\n}\nconsole.log('hero=' + reefPick(reefSources, reefClient));",
      "partA": {
        "ask": "The aquarium expected its mobile AVIF hero to be chosen from `reefSources`. What does this source-selection audit print? Give one line.",
        "accepted": [
          "hero=/reef-fallback.jpg"
        ]
      },
      "partB": {
        "ask": "The aquarium’s hero is its likely LCP element. Which loading change addresses a separate slow-hero defect?",
        "options": [
          "Keep lazy loading and add decoding=async so discovering the hero becomes an earlier task.",
          "Remove lazy loading and consider high fetch priority so the hero can start its request earlier.",
          "Keep lazy loading and preload a thumbnail so its completed request can satisfy the hero.",
          "Remove width and height attributes so layout can discover the hero after its bytes arrive."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `reefPick` returns this file and how to make the mobile AVIF eligible to win.",
        "keyPoints": [
          "`reef-mobile.webp` is skipped because its type is unsupported.",
          "`reef-wide.avif` is skipped because 700 is below its minimum width of 1000.",
          "`reef-fallback.jpg` is the first eligible source and ends the search.",
          "Place `reef-mobile.avif` before the JPEG source to prefer it for this client."
        ],
        "modelAnswer": "`reefPick` checks `reefSources` in their listed order. It skips the WebP entry because `reefClient` lacks support, then skips the wide AVIF because the viewport is too narrow. The JPEG entry passes both tests, so the later mobile AVIF is not reached. Moving `reef-mobile.avif` before `reef-fallback.jpg` would make it win for this client."
      }
    },
    {
      "id": "wp-layout-l3-s2-q10",
      "topicId": "wp-layout",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Library page: sorted LayoutShift-like entries after reserving a banner slot.\nconst folioShifts = [\n  { at: 0.2, value: 0.06, hadRecentInput: false },\n  { at: 0.9, value: 0.03, hadRecentInput: false },\n  { at: 1.3, value: 0.40, hadRecentInput: true },\n  { at: 2.1, value: 0.08, hadRecentInput: false },\n  { at: 2.8, value: 0.07, hadRecentInput: false },\n  { at: 8.0, value: 0.04, hadRecentInput: false }\n];\n// One page lifecycle, seconds, sorted input; excludes recent input, no iframe aggregation.\nfunction folioCLS(folioEntries) {\n  let folioStart = 0, folioLast = 0, folioSum = 0, folioMax = 0;\n  for (const folioEntry of folioEntries) {\n    if (folioEntry.hadRecentInput) continue;\n    if (folioSum === 0 || folioEntry.at - folioLast >= 1 ||\n        folioEntry.at - folioStart >= 5) {\n      folioStart = folioEntry.at;\n      folioSum = 0;\n    }\n    folioSum += folioEntry.value;\n    folioLast = folioEntry.at;\n    folioMax = Math.max(folioMax, folioSum);\n  }\n  return folioMax;\n}\nconst folioScore = folioCLS(folioShifts);\nconst folioGrade = folioScore <= 0.1 ? 'good' :\n  folioScore > 0.25 ? 'poor' : 'needs-improvement';\nconsole.log(folioScore.toFixed(2) + ':' + folioGrade);",
      "partA": {
        "ask": "A library reviews `folioShifts` after a banner fix. What does this print? Give the single score-and-rating line.",
        "accepted": [
          "0.15:needs-improvement"
        ]
      },
      "partB": {
        "ask": "The library wants to prevent another shift when a late cover image appears. Which layout practice addresses that cause?",
        "options": [
          "Move the cover request to a worker so its decoding completes outside the document layout.",
          "Set the cover opacity to zero so surrounding text can use the image’s eventual height.",
          "Add a preconnect for the cover host so layout can infer the image’s eventual dimensions.",
          "Reserve the cover’s aspect ratio so its arrival does not displace the surrounding text."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-lists-l3-s2-q11",
      "topicId": "wp-lists",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Parcel operations table: fixed-height rows, current scroll position near the end.\nconst depotTable = { total: 10000, rowHeight: 40, viewport: 200, overscan: 3 };\nconst depotScrollTop = 399800;\n// Visible interval plus overscan on both sides, clamped at dataset edges; no DOM API.\nfunction depotWindow(depotConfig, depotOffset) {\n  const depotFirst = Math.floor(depotOffset / depotConfig.rowHeight);\n  const depotEnd = Math.min(depotConfig.total,\n    Math.ceil((depotOffset + depotConfig.viewport) / depotConfig.rowHeight));\n  const depotFrom = Math.max(0, depotFirst - depotConfig.overscan);\n  const depotTo = Math.min(depotConfig.total, depotEnd + depotConfig.overscan);\n  return 'full=' + depotConfig.total + ' window=' + (depotTo - depotFrom) +\n    ' range=' + depotFrom + '..' + (depotTo - 1);\n}\nconsole.log(depotWindow(depotTable, depotScrollTop));",
      "partA": {
        "ask": "The parcel UI accidentally renders its full table. Its comparison helper models a virtual window at the bottom of the dataset. What does it print? Give one line; row indices are zero-based.",
        "accepted": [
          "full=10000 window=8 range=9992..9999"
        ]
      },
      "partB": {
        "ask": "The parcel team also sees duplicate records when new records arrive between offset pages. Which change addresses that separate list bug?",
        "options": [
          "Use a stable sort and cursor pagination so inserts ahead do not shift the next page boundary.",
          "Use a larger offset page size so incoming records are less likely to cross a visible boundary.",
          "Use random row keys so the browser can distinguish repeated records received in separate page results.",
          "Use longer response freshness so stale page boundaries can reconcile new records received in separate requests."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-server-l3-s2-q12",
      "topicId": "wp-server",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\nimport { Buffer } from 'node:buffer';\n// Florist API: an internal note accidentally travels with public catalog rows.\nconst petalRecords = [\n  { id: 1, name: 'Rose', note: 'supplier memo' },\n  { id: 2, name: 'Lily', note: 'fragile stems' }\n];\n// Counts serialized UTF-8 body bytes; no HTTP headers or compression model.\nfunction petalPayload(petalInput) {\n  const petalPublic = petalInput.map(({ id, name }) => ({ id, name }));\n  const petalOriginal = Buffer.byteLength(JSON.stringify(petalInput), 'utf8');\n  const petalSelected = Buffer.byteLength(JSON.stringify(petalPublic), 'utf8');\n  return 'before=' + petalOriginal + ' after=' + petalSelected +\n    ' saved=' + (petalOriginal - petalSelected);\n}\nconsole.log(petalPayload(petalRecords));",
      "partA": {
        "ask": "A florist projects the public fields before serializing a catalog response. What does `petalPayload` print? Give one line; counts are uncompressed UTF-8 body bytes.",
        "accepted": [
          "before=93 after=47 saved=46"
        ]
      },
      "partB": {
        "ask": "The florist also awaits two independent database reads sequentially. Which server change addresses that latency source?",
        "options": [
          "Add an HTTP cache header to the sequential reads so the database starts them concurrently.",
          "Increase JSON compression for the sequential reads so the database overlaps their execution.",
          "Start the independent reads together with bounded concurrency, then await their combined results.",
          "Wrap the sequential reads in one transaction so the database overlaps their execution."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `petalPayload` computes its result and what performance claim the result supports.",
        "keyPoints": [
          "`petalPublic` retains `id` and `name` and omits `note` from both records.",
          "Both arrays are serialized with `JSON.stringify` and counted as UTF-8 bytes.",
          "The saving is the original body size minus the selected body size.",
          "Body-byte reduction alone does not measure query latency or compressed transfer time."
        ],
        "modelAnswer": "`petalPayload` creates `petalPublic` with `id` and `name` from both records. It serializes the original and projected arrays and counts their UTF-8 bytes. The original body is 93 bytes and the projected body is 47 bytes, so the saving is 46 bytes. That demonstrates a smaller uncompressed body without establishing faster database execution or a particular network duration."
      }
    },
    {
      "id": "wp-thirdparty-l3-s2-q13",
      "topicId": "wp-thirdparty",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Festival page: fixed transfer report in KiB; app policy budgets each external origin.\nconst stageHome = 'https://tickets.stage.test';\nconst stageBudget = 100;\nconst stageRequests = [\n  { url: 'https://tickets.stage.test/app.js', kib: 200 },\n  { url: 'https://tags.stage.example/base.js', kib: 65 },\n  { url: 'https://tags.stage.example/extra.js', kib: 45 },\n  { url: 'https://video.stage.example/player.js', kib: 95 },\n  { url: 'https://video.stage.example/skin.css', kib: 15 },\n  { url: 'https://map.stage.example/pin.js', kib: 30 }\n];\n// Application origin-based budget, not registrable-domain attribution or CPU profiling.\nfunction stageOverages(stageEntries) {\n  const stageTotals = new Map();\n  for (const stageEntry of stageEntries) {\n    const stageOrigin = new URL(stageEntry.url).origin;\n    if (stageOrigin === stageHome) continue;\n    stageTotals.set(stageOrigin, (stageTotals.get(stageOrigin) ?? 0) + stageEntry.kib);\n  }\n  return [...stageTotals].filter(([, stageKib]) => stageKib > stageBudget)\n    .map(([stageOrigin, stageKib]) => stageOrigin + '=' + stageKib).join('\\n');\n}\nconsole.log(stageOverages(stageRequests));",
      "partA": {
        "ask": "A festival’s review checks scripts separately and misses aggregate vendor cost. What does `stageOverages` report? Give both lines in insertion order.",
        "accepted": [
          "https://tags.stage.example=110\nhttps://video.stage.example=110"
        ]
      },
      "partB": {
        "ask": "The festival proposes adding `async` to vendor scripts as its responsiveness fix. Which review finding is accurate?",
        "options": [
          "Async scripts move evaluation off the main thread, while download contention remains possible.",
          "Async scripts can avoid parser blocking, while their evaluation can still occupy the main thread.",
          "Async scripts serialize downloads behind stylesheets, while evaluation waits for the load event.",
          "Async scripts preserve document execution order, while evaluation waits for parsing to complete."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-fonts-l3-s2-q14",
      "topicId": "wp-fonts",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Tailor storefront: ordered remote sources from one @font-face rule.\nconst stitchSources = [\n  { format: 'woff2', file: '/stitch-brand.woff2' },\n  { format: 'woff', file: '/stitch-brand.woff' },\n  { format: 'truetype', file: '/stitch-brand.ttf' }\n];\nconst stitchClients = [\n  { label: 'modern', supports: new Set(['woff2', 'woff', 'truetype']) },\n  { label: 'legacy', supports: new Set(['woff', 'truetype']) }\n];\n// Successful remote sources, valid format hints; no local fonts, tech hints or failures.\nfunction stitchPick(stitchClient) {\n  return stitchSources.find(stitchSource =>\n    stitchClient.supports.has(stitchSource.format))?.file ?? 'fallback';\n}\nfor (const stitchClient of stitchClients) {\n  console.log(stitchClient.label + ':' + stitchPick(stitchClient));\n}",
      "partA": {
        "ask": "A tailor serves one ordered font source list to two recorded browser profiles. What does this print? Give two lines in order.",
        "accepted": [
          "modern:/stitch-brand.woff2\nlegacy:/stitch-brand.woff"
        ]
      },
      "partB": {
        "ask": "For body text, the tailor accepts fallback text and wants to avoid a late font swap on slow connections. Which choice fits that need?",
        "options": [
          "Use font-display: optional; fallback can remain when the font misses its brief browser-selected block period.",
          "Use font-display: swap; its extended swap period prevents font replacement on slow connections.",
          "Use font-display: block; its invisible text period keeps fallback visible while fonts are pending.",
          "Use font-display: auto; browser-selected periods guarantee visually stable fallback text on slow connections."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-sw-l3-s2-q15",
      "topicId": "wp-sw",
      "set": 2,
      "environment": "node",
      "code": "// Run as .mjs with Node 22 or later.\n// Trail guide: service-worker route policy tested during a fully offline visit.\nconst summitCache = new Map([\n  ['/summit-shell.html', 'shell-v3'], ['/summit-map.json', 'map-v2']\n]);\nconst summitRoutes = [\n  { url: '/summit-shell.html', strategy: 'network-only' },\n  { url: '/summit-map.json', strategy: 'network-first' },\n  { url: '/summit-photo.avif', strategy: 'cache-first' }\n];\n// GET-only, fully offline; network failures are caught, no install or HTTP cache model.\nfunction summitResolve(summitRoute) {\n  const summitStored = summitCache.get(summitRoute.url);\n  if (summitRoute.strategy === 'cache-first' && summitStored !== undefined) {\n    return summitStored;\n  }\n  const summitNetwork = undefined;\n  if (summitNetwork !== undefined) return summitNetwork;\n  if (summitRoute.strategy !== 'network-only' && summitStored !== undefined) {\n    return summitStored;\n  }\n  return 'offline-error';\n}\nfor (const summitRoute of summitRoutes) {\n  console.log(summitRoute.url + ':' + summitResolve(summitRoute));\n}",
      "partA": {
        "ask": "The trail guide claims cached files guarantee an offline visit, but its navigation route is misconfigured. What does its offline policy test print? Give all three lines in order.",
        "accepted": [
          "/summit-shell.html:offline-error\n/summit-map.json:map-v2\n/summit-photo.avif:offline-error"
        ]
      },
      "partB": {
        "ask": "The trail guide also caches account-specific itineraries. Which logout design addresses the risk of showing another user’s cached records?",
        "options": [
          "Rename the static shell cache on logout so account-specific responses expire with the next build.",
          "Rely on HTTP max-age on logout so existing Cache Storage entries disappear after their age limit.",
          "Separate account caches and delete their entries on logout so later sessions cannot reuse them.",
          "Refresh static route manifests on logout so private responses become inaccessible through old URLs."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `summitResolve` handles the three routes and what must change for reliable offline navigation.",
        "keyPoints": [
          "`summit-shell.html` has cached data but its network-only route does not use it.",
          "`summit-map.json` falls back to `map-v2` after the simulated network failure.",
          "`summit-photo.avif` has no cached response and cannot use the offline network.",
          "Offline navigation needs a suitable cached fallback route and its required assets."
        ],
        "modelAnswer": "`summitResolve` simulates a network failure for the three requests. The shell returns an error because its network-only route does not fall back to the stored shell. The map uses its cached response, while the uncached photo has no usable response. Reliable offline navigation needs a route that serves a cached shell or fallback and a cache containing the assets that experience requires."
      }
    },
    {
      "id": "wp-vitals-l3-s3-q01",
      "topicId": "wp-vitals",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Orchard bakery's release dashboard; LCP values are milliseconds.\nimport { format } from 'node:util';\nconst orchardLoads = [1800, 2400, 2500, 2500, 4100];\nconst orchardRelease = { minimumGoodShare: 80, reportedGoodShare: 100 };\n// Classifies individual LCP samples; does not assess a full CWV pass.\nfunction orchardAudit(samples, release) {\n  const bands = samples.map(ms => ms <= 2500 ? 'good' :\n    ms <= 4000 ? 'needs improvement' : 'poor');\n  const share = 100 * bands.filter(band => band === 'good').length / bands.length;\n  return format('good=%s%% release=%s reportMatches=%s', share,\n    share >= release.minimumGoodShare ? 'pass' : 'fail',\n    share === release.reportedGoodShare);\n}\nconsole.log(orchardAudit(orchardLoads, orchardRelease));",
      "partA": {
        "ask": "Orchard's dashboard claims every sampled load was good. What does `orchardAudit` print? Give the single line exactly.",
        "accepted": [
          "good=80% release=pass reportMatches=false"
        ]
      },
      "partB": {
        "ask": "The bakery wants a complete Core Web Vitals gate after correcting `reportedGoodShare`. Which change addresses the missing coverage?",
        "options": [
          "Add synthetic LCP runs to replace field interactions and shifts when evaluating the full user experience.",
          "Use response byte budgets as the remaining user experience signals because smaller payloads imply stable pages.",
          "Measure interaction latency and layout stability alongside loading performance across the sampled real user visits.",
          "Replace real user measurements with server logs that combine request duration and response status per visit."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-lab-tools-l3-s3-q02",
      "topicId": "wp-lab-tools",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Lantern ticket desk CI imports two fixed Lighthouse reports.\nimport { format } from 'node:util';\nconst lanternReports = [\n  { profile: 'desktop', performance: 0.94 },\n  { profile: 'mobile', performance: 0.48 }\n];\nconst lanternGateProfile = 'desktop';\n// Maps integer Lighthouse scores to bands; does not calculate metric weights.\nfunction lanternReview(reports, selected) {\n  const band = score => score >= 90 ? 'good' :\n    score >= 50 ? 'needs improvement' : 'poor';\n  return reports.map(report => {\n    const score = Math.round(report.performance * 100);\n    return format('%s=%s gate=%s', report.profile, band(score),\n      report.profile === selected ? 'included' : 'skipped');\n  }).join('\\n');\n}\nconsole.log(lanternReview(lanternReports, lanternGateProfile));",
      "partA": {
        "ask": "Lantern's mobile checkout is slow despite a green CI badge. What does `lanternReview` print? Give both lines in order.",
        "accepted": [
          "desktop=good gate=included\nmobile=poor gate=skipped"
        ]
      },
      "partB": {
        "ask": "Which review finding explains why the chosen `lanternGateProfile` gives incomplete release evidence?",
        "options": [
          "The selected desktop profile leaves mobile conditions outside the release gate despite the mobile audience.",
          "The selected desktop profile supplies the same device constraints as the mobile profile during audits.",
          "The selected desktop profile proves mobile responsiveness through simulated desktop loading measurements used in audits.",
          "The selected desktop profile includes unrecorded field visits when calculating the release gate performance score."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-crp-l3-s3-q03",
      "topicId": "wp-crp",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Harbor museum reviews the head of its exhibit landing page.\nimport { format } from 'node:util';\nconst harborHead = [\n  { file: 'gallery.css', rel: 'stylesheet', matches: true },\n  { file: 'brochure.css', rel: 'stylesheet', matches: false },\n  { file: 'sculpture.css', rel: 'preload', matches: true },\n  { file: 'labels.css', rel: 'stylesheet', matches: true }\n];\n// Counts enabled head CSS links matching the medium; no imports or JS.\nfunction harborPaintLinks(links) {\n  const blocking = links.filter(link => link.rel === 'stylesheet' && link.matches);\n  return format('blocking=%s files=%s', blocking.length,\n    blocking.map(link => link.file).join(','));\n}\nconsole.log(harborPaintLinks(harborHead));",
      "partA": {
        "ask": "The museum keeps small stylesheets in the document head. What does `harborPaintLinks` print for `harborHead`? Give one line.",
        "accepted": [
          "blocking=2 files=gallery.css,labels.css"
        ]
      },
      "partB": {
        "ask": "Harbor also needs an external classic gallery script after parsing, with dependencies in document order. Which loading approach fits?",
        "options": [
          "Use an asynchronous classic script and coordinate dependencies through its position within the document head.",
          "Use a preloaded classic script and depend on preload completion to execute the gallery initialization.",
          "Use a parser blocking classic script and place its dependency tags after the gallery initialization.",
          "Use deferred classic scripts and place their dependency tags before the gallery initialization script tag."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `harborPaintLinks` evaluates `harborHead` and why its count is limited.",
        "keyPoints": [
          "`gallery.css` and `labels.css` are matching stylesheets.",
          "`brochure.css` does not match the current medium.",
          "`sculpture.css` is a preload rather than an applied stylesheet.",
          "`harborPaintLinks` omits imported CSS and JavaScript effects."
        ],
        "modelAnswer": "`harborPaintLinks` filters the link records by relationship and media match. `gallery.css` and `labels.css` survive, giving a count of two. `brochure.css` does not match, while `sculpture.css` merely preloads a resource. The helper then joins the surviving names and does not model imported CSS or JavaScript."
      }
    },
    {
      "id": "wp-network-l3-s3-q04",
      "topicId": "wp-network",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Kestrel courier's trace uses milliseconds relative to navigation.\nimport { format } from 'node:util';\nconst kestrelTrace = { startTime: 0, requestStart: 120,\n  responseStart: 720, responseEnd: 900 };\nconst kestrelTicket = { expectedSaving: 600, proposedFix: 'compress JSON' };\n// No redirects or interim responses; separates TTFB from body transfer.\nfunction kestrelSplit(timing, ticket) {\n  const ttfb = timing.responseStart - timing.startTime;\n  const body = timing.responseEnd - timing.responseStart;\n  const requestWait = timing.responseStart - timing.requestStart;\n  return format('ttfb=%s body=%s requestWait=%s targetExceedsBody=%s',\n    ttfb, body, requestWait, ticket.expectedSaving > body);\n}\nconsole.log(kestrelSplit(kestrelTrace, kestrelTicket));",
      "partA": {
        "ask": "The courier ticket promises `expectedSaving` from `proposedFix` alone. What does `kestrelSplit` print? Give the single line, with durations in milliseconds as printed.",
        "accepted": [
          "ttfb=720 body=180 requestWait=600 targetExceedsBody=true"
        ]
      },
      "partB": {
        "ask": "Which revision to `kestrelTicket` addresses its assumption about response compression?",
        "options": [
          "Budget compression savings against body transfer, and investigate backend work separately for first byte delays.",
          "Budget compression savings against database execution, and investigate payload formatting separately for first byte delays.",
          "Budget compression savings against DNS resolution, and investigate connection reuse separately for first byte delays.",
          "Budget compression savings against TLS negotiation, and investigate certificate rotation separately for first byte delays."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-caching-l3-s3-q05",
      "topicId": "wp-caching",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Fern nursery models max-age=10, stale-while-revalidate=20 seconds.\nimport { format } from 'node:util';\nlet fernCache = { body: 'fern-a', stored: 0 };\nlet fernPending;\n// Successful full responses; background completion is an explicit step.\n// Omits Age headers, request latency, validators, and cache eviction.\nfunction fernRead(now, nextBody) {\n  const age = now - fernCache.stored;\n  if (age < 10) return format('fresh:%s bg=no', fernCache.body);\n  if (age < 30) {\n    fernPending = { body: nextBody, stored: now };\n    return format('stale:%s bg=yes', fernCache.body);\n  }\n  fernCache = { body: nextBody, stored: now };\n  return format('network:%s bg=no', fernCache.body);\n}\nconsole.log(fernRead(4, 'fern-b'));\nconsole.log(fernRead(12, 'fern-b'));\nfernCache = fernPending;\nconsole.log(fernRead(13, 'fern-c'));\nconsole.log(fernRead(43, 'fern-c'));",
      "partA": {
        "ask": "What does `fernRead` print across these requests and the explicit background completion? Give all four lines in order.",
        "accepted": [
          "fresh:fern-a bg=no\nstale:fern-a bg=yes\nfresh:fern-b bg=no\nnetwork:fern-c bg=no"
        ]
      },
      "partB": {
        "ask": "Fern wants unchanged responses to revalidate without resending the body. Which HTTP exchange supports that need?",
        "options": [
          "Send a content length with the request and interpret a partial response as successful cache validation.",
          "Send an origin header with the request and interpret a redirect response as successful cache validation.",
          "Send an entity tag with the response and use conditional validation requests that can receive a 304 response.",
          "Send a content type with the response and use range requests that can receive a 206 response."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-bundle-l3-s3-q06",
      "topicId": "wp-bundle",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Atlas archive gates entry bytes but loads these four assets eagerly.\nimport { format } from 'node:util';\nconst atlasStats = [\n  { file: 'archive-entry.js', kib: 40, entry: true },\n  { file: 'folio-charts.js', kib: 180, entry: false },\n  { file: 'catalog-search.js', kib: 120, entry: false },\n  { file: 'manuscript-ui.js', kib: 60, entry: false }\n];\n// Adds distinct uncompressed emitted assets; no gzip or shared-byte overlap.\nfunction atlasSummary(assets) {\n  const total = assets.reduce((sum, asset) => sum + asset.kib, 0);\n  const entry = assets.filter(asset => asset.entry).reduce((sum, asset) => sum + asset.kib, 0);\n  const top = [...assets].sort((a, b) => b.kib - a.kib).slice(0, 3);\n  return [format('entryGate=%s eagerKiB=%s', entry <= 80 ? 'pass' : 'fail', total),\n    ...top.map(asset => format('%s=%s%%', asset.file, 100 * asset.kib / total))].join('\\n');\n}\nconsole.log(atlasSummary(atlasStats));",
      "partA": {
        "ask": "Atlas's 80 KiB entry gate stays green after adding eager dependencies. What does `atlasSummary` print? Give all four lines.",
        "accepted": [
          "entryGate=pass eagerKiB=400\nfolio-charts.js=45%\ncatalog-search.js=30%\nmanuscript-ui.js=15%"
        ]
      },
      "partB": {
        "ask": "Atlas plans to remove unused library exports before revisiting the gate. Which build practice supports tree shaking?",
        "options": [
          "Combine library sources into a global object before analysis so property access identifies unused exported functions.",
          "Preserve static ES module imports until production bundle analysis so unused exports can be identified and removed.",
          "Convert library imports into dynamic property lookups before analysis so runtime access identifies unused exported functions.",
          "Replace library exports with side effect registration before analysis so initialization order identifies unused exported functions."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `atlasSummary` builds its output and why Atlas's gate misses the regression.",
        "keyPoints": [
          "`atlasStats` totals 400 KiB of eager assets.",
          "The entry gate sees 40 KiB and passes its 80 KiB limit.",
          "The three largest shares are 45%, 30%, and 15%.",
          "The entry gate excludes eagerly loaded dependency assets."
        ],
        "modelAnswer": "`atlasSummary` sums the four distinct eager assets to 400 KiB. The gate counts just the entry asset's 40 KiB, so it passes. Sorting by size selects `folio-charts.js`, `catalog-search.js`, and `manuscript-ui.js`, whose shares are 45%, 30%, and 15%. Atlas needs a budget that includes the eager dependency assets to catch this regression."
      }
    },
    {
      "id": "wp-split-l3-s3-q07",
      "topicId": "wp-split",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Quartz observatory loads report compression support on demand.\nimport { format } from 'node:util';\nconst quartzSpecifier = 'node:zlib';\n// Native import promises and module reuse; no browser chunks or compression timing.\nasync function quartzPanel() {\n  console.log('panel requested');\n  const first = import(quartzSpecifier);\n  console.log(format('promise=%s', first instanceof Promise));\n  const panel = await first;\n  console.log(format('level=%s', panel.constants.Z_BEST_COMPRESSION));\n  const repeated = await import(quartzSpecifier);\n  console.log(format('same=%s', panel === repeated));\n}\nawait quartzPanel();",
      "partA": {
        "ask": "What does `quartzPanel` print when the report is requested? Give all four lines in order.",
        "accepted": [
          "panel requested\npromise=true\nlevel=9\nsame=true"
        ]
      },
      "partB": {
        "ask": "Quartz wants to verify that its production build defers report code until the panel opens. Which evidence is useful?",
        "options": [
          "Inspect the source indentation and confirm that report helpers appear beneath the panel event handler definition.",
          "Inspect the package description and confirm that report dependencies advertise support for asynchronous JavaScript loading patterns.",
          "Inspect the server connection count and confirm that report navigation shares connections with the landing page.",
          "Inspect the emitted production chunk graph and confirm that report code remains outside the initial dependency graph."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-mainthread-l3-s3-q08",
      "topicId": "wp-mainthread",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Ember repair desk measures a click during invoice recalculation.\nimport { format } from 'node:util';\nconst emberTask = { start: 0, duration: 180, work: 'pure invoice math' };\nconst emberClick = { arrival: 120, handler: 20 };\nconst emberReview = { handlerBudget: 50 };\n// One running task then one input handler; no other tasks or rendering.\nfunction emberDelay(task, click, review) {\n  const taskEnd = task.start + task.duration;\n  const start = Math.max(taskEnd, click.arrival);\n  return format('delay=%s finish=%s handlerGate=%s', start - click.arrival,\n    start + click.handler, click.handler <= review.handlerBudget ? 'pass' : 'fail');\n}\nconsole.log(emberDelay(emberTask, emberClick, emberReview));",
      "partA": {
        "ask": "Ember's review checks handler duration but users report delayed clicks. What does `emberDelay` print? Give one line with millisecond values as printed.",
        "accepted": [
          "delay=60 finish=200 handlerGate=pass"
        ]
      },
      "partB": {
        "ask": "For `emberTask`'s expensive pure computation, which review recommendation addresses responsiveness while respecting browser worker constraints?",
        "options": [
          "Move expensive computation into a worker and return results for the main thread to apply to elements.",
          "Move computation into a worker and let that worker update the visible invoice elements through selectors.",
          "Wrap computation in a resolved promise and perform the same synchronous work within its continuation callback.",
          "Mark computation as an async function and perform the same synchronous work before its first await."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-images-l3-s3-q09",
      "topicId": "wp-images",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Saffron restaurant models its menu hero picture at 700 CSS pixels.\nimport { format } from 'node:util';\nconst saffronSources = [\n  { file: 'platter-wide.avif', type: 'image/avif', minWidth: 900 },\n  { file: 'platter-small.webp', type: 'image/webp', minWidth: 0 },\n  { file: 'platter-small.avif', type: 'image/avif', minWidth: 0 }\n];\nconst saffronBrowser = { width: 700, types: new Set(['image/avif', 'image/jpeg']) };\n// One URL per source; min-width media and MIME support; no srcset ranking.\nfunction saffronPicture(sources, browser, fallback) {\n  const match = sources.find(source => browser.width >= source.minWidth &&\n    browser.types.has(source.type));\n  return format('hero=%s', match ? match.file : fallback);\n}\nconsole.log(saffronPicture(saffronSources, saffronBrowser, 'platter-fallback.jpg'));",
      "partA": {
        "ask": "What does `saffronPicture` print for the menu hero? Give the single line exactly.",
        "accepted": [
          "hero=platter-small.avif"
        ]
      },
      "partB": {
        "ask": "The menu hero is the likely LCP image. Which delivery choice best fits prompt discovery and stable layout?",
        "options": [
          "Use lazy loading for the hero and reserve its dimensions while delaying discovery until intersection occurs.",
          "Use eager loading for the hero and reserve its dimensions while exposing its URL in initial HTML.",
          "Use a script created hero and reserve its dimensions while fetching its URL after the application hydrates.",
          "Use a CSS background hero and reserve its dimensions while exposing its URL through a late stylesheet."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `saffronPicture` chooses an image and what this model leaves out.",
        "keyPoints": [
          "`platter-wide.avif` fails the width condition.",
          "`platter-small.webp` has an unsupported MIME type.",
          "`platter-small.avif` satisfies the two conditions.",
          "`saffronPicture` does not choose among density or width candidates."
        ],
        "modelAnswer": "`saffronPicture` checks the sources in their listed order. `platter-wide.avif` needs a wider viewport, and `platter-small.webp` uses a format absent from `saffronBrowser`. The next source, `platter-small.avif`, matches the width and supported type, so the fallback is unused. This model uses one URL per source and omits density and width candidate selection."
      }
    },
    {
      "id": "wp-layout-l3-s3-q10",
      "topicId": "wp-layout",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Cedar library's cover placeholder reserves insufficient height.\nimport { format } from 'node:util';\nconst cedarShift = { impact: 0.6, distance: 0.25 };\nconst cedarAfter = { impact: 0.3, distance: 0.25 };\nconst cedarPatch = { reservesWidth: true, reservesHeight: false };\n// Scores one unexpected frame from supplied fractions; not session-window CLS.\nfunction cedarScore(before, after, patch) {\n  const score = frame => frame.impact * frame.distance;\n  return format('before=%s after=%s spaceComplete=%s',\n    score(before).toFixed(3), score(after).toFixed(3),\n    patch.reservesWidth && patch.reservesHeight);\n}\nconsole.log(cedarScore(cedarShift, cedarAfter, cedarPatch));",
      "partA": {
        "ask": "Cedar's placeholder patch reduces a shift but covers still move on decode. What does `cedarScore` print? Give one line.",
        "accepted": [
          "before=0.150 after=0.075 spaceComplete=false"
        ]
      },
      "partB": {
        "ask": "Which correction addresses the missing layout reservation in `cedarPatch`?",
        "options": [
          "Preload covers at higher priority so faster image transfer supplies the space missing from initial layout.",
          "Delay cover loading until intersection so images outside the viewport cannot disturb the visible content.",
          "Reserve the cover aspect ratio before loading so surrounding content has sufficient space from initial layout.",
          "Decode covers asynchronously so image decoding schedules supply the missing space before the browser paints."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-lists-l3-s3-q11",
      "topicId": "wp-lists",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Mica warehouse renders fixed-height stock rows with symmetric overscan.\nimport { format } from 'node:util';\nconst micaList = { total: 10000, rowHeight: 30, viewport: 120, overscan: 2 };\nconst micaPositions = [75, 299940];\n// Half-open viewport; clips overscan to list bounds; no variable row sizes.\nfunction micaWindow(scrollTop, list) {\n  const first = Math.floor(scrollTop / list.rowHeight);\n  const after = Math.ceil((scrollTop + list.viewport) / list.rowHeight);\n  const start = Math.max(0, first - list.overscan);\n  const end = Math.min(list.total, after + list.overscan);\n  return format('scroll=%s rows=%s..%s count=%s', scrollTop,\n    start, end - 1, end - start);\n}\nfor (const offset of micaPositions) console.log(micaWindow(offset, micaList));",
      "partA": {
        "ask": "What does `micaWindow` print at the two offsets? Give both lines in order; row indices are zero based and the printed end is inclusive.",
        "accepted": [
          "scroll=75 rows=0..8 count=9\nscroll=299940 rows=9996..9999 count=4"
        ]
      },
      "partB": {
        "ask": "Mica also needs to reduce the inventory bytes fetched from its API. Which companion design addresses that separate cost?",
        "options": [
          "Increase overscan around the visible rows and reuse the complete inventory response for later scroll positions.",
          "Memoize visible row components and reuse the complete inventory response for subsequent stock filtering operations.",
          "Replace stock rows with lighter elements and reuse the complete inventory response for later scroll positions.",
          "Fetch inventory through server pagination and request additional records as the user approaches the loaded boundary."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-server-l3-s3-q12",
      "topicId": "wp-server",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Willow travel portal compares two schedules for an itinerary request.\nimport { format } from 'node:util';\nconst willowCalls = [\n  { name: 'fares', ms: 140, pool: 'provider' },\n  { name: 'seats', ms: 90, pool: 'provider' },\n  { name: 'weather', ms: 60, pool: 'independent' }\n];\nconst willowPool = { providerSlots: 1 };\n// Independent fixed I/O durations; ideal parallel assumes unlimited capacity.\n// Constrained case queues provider work; no CPU, retries, or startup costs.\nfunction willowSchedules(calls, pool) {\n  const sequential = calls.reduce((sum, call) => sum + call.ms, 0);\n  const ideal = Math.max(...calls.map(call => call.ms));\n  const provider = calls.filter(call => call.pool === 'provider');\n  const providerTime = pool.providerSlots === 1 ?\n    provider.reduce((sum, call) => sum + call.ms, 0) : Math.max(...provider.map(call => call.ms));\n  const independent = calls.filter(call => call.pool === 'independent');\n  const constrained = Math.max(providerTime, ...independent.map(call => call.ms));\n  return format('sequential=%s ideal=%s constrained=%s', sequential, ideal, constrained);\n}\nconsole.log(willowSchedules(willowCalls, willowPool));",
      "partA": {
        "ask": "Willow's proposal promises the ideal duration even though `willowPool` has one provider slot. What does `willowSchedules` print? Give one line with millisecond values as printed.",
        "accepted": [
          "sequential=290 ideal=140 constrained=230"
        ]
      },
      "partB": {
        "ask": "Which review action addresses the production flaw in Willow's concurrency proposal?",
        "options": [
          "Increase response compression and treat the resulting byte reduction as sufficient evidence for backend concurrency capacity.",
          "Check external dependency capacity and bound request concurrency to avoid shifting delay into an overloaded provider queue.",
          "Cache successful weather responses and treat their hit rate as sufficient evidence for provider concurrency capacity.",
          "Increase client request timeouts and treat the resulting completion rate as sufficient evidence for backend concurrency capacity."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `willowSchedules` derives its three durations and why the ideal is optimistic.",
        "keyPoints": [
          "Sequential calls total 290 ms.",
          "Unlimited parallel capacity gives a 140 ms maximum.",
          "The provider slot serializes `fares` and `seats` for 230 ms.",
          "The independent `weather` call overlaps the provider queue."
        ],
        "modelAnswer": "`willowSchedules` adds the durations to obtain 290 ms for sequential calls. Its ideal parallel estimate is the longest call, 140 ms. With one provider slot, `fares` and `seats` occupy that slot for 230 ms in total, while `weather` overlaps them. The constrained duration is therefore 230 ms, so starting concurrent work does not guarantee the ideal estimate."
      }
    },
    {
      "id": "wp-fonts-l3-s3-q13",
      "topicId": "wp-fonts",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Opal theater compares two font-face src lists before deployment.\nimport { format } from 'node:util';\nconst opalFontSources = [\n  { file: 'marquee-legacy.woff', format: 'woff' },\n  { file: 'marquee-modern.woff2', format: 'woff2' }\n];\nconst opalSupport = new Set(['woff', 'woff2']);\n// Picks first supported valid downloadable font; no local fonts or failures.\nfunction opalFace(sources, supported) {\n  const face = sources.find(source => supported.has(source.format));\n  return face ? face.file : 'fallback';\n}\nconsole.log(format('current=%s', opalFace(opalFontSources, opalSupport)));\nconsole.log(format('reordered=%s', opalFace([...opalFontSources].reverse(), opalSupport)));",
      "partA": {
        "ask": "Both font resources are valid and downloadable. What do the two calls to `opalFace` print? Give both lines in order.",
        "accepted": [
          "current=marquee-legacy.woff\nreordered=marquee-modern.woff2"
        ]
      },
      "partB": {
        "ask": "Opal's critical font is discovered late through CSS. Which preload setup best supports reuse by the subsequent font request?",
        "options": [
          "Preload the matching font URL using a font destination, its supported MIME type, and anonymous CORS mode.",
          "Preload the matching font URL using a script destination, its supported MIME type, and anonymous CORS mode.",
          "Preload the matching font URL using a style destination, its supported MIME type, and anonymous CORS mode.",
          "Prefetch the matching font URL using a document destination, its supported MIME type, and anonymous CORS mode."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-sw-l3-s3-q14",
      "topicId": "wp-sw",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Drift ferry deploys a new timetable behind the existing asset URL.\nimport { format } from 'node:util';\nconst driftCache = new Map([['/sailing.js', 'sailing-v1']]);\nconst driftOrigin = new Map([['/sailing.js', 'sailing-v2'],\n  ['/sailing.v2.js', 'sailing-v2']]);\n// Successful cache-first GETs with exact URL keys; no HTTP cache or lifecycle.\nfunction driftAsset(url) {\n  if (driftCache.has(url)) return format('cache:%s', driftCache.get(url));\n  const body = driftOrigin.get(url);\n  if (!body) throw new Error('missing fixture');\n  driftCache.set(url, body);\n  return format('network:%s', body);\n}\nconsole.log(driftAsset('/sailing.js'));\nconsole.log(driftAsset('/sailing.js'));\nconsole.log(driftAsset('/sailing.v2.js'));\nconsole.log(driftAsset('/sailing.v2.js'));",
      "partA": {
        "ask": "The origin already has the new timetable, but returning users see old code. What does `driftAsset` print for these four requests? Give all four lines.",
        "accepted": [
          "cache:sailing-v1\ncache:sailing-v1\nnetwork:sailing-v2\ncache:sailing-v2"
        ]
      },
      "partB": {
        "ask": "Which deployment correction addresses stale releases while keeping fast asset reuse for Drift's returning users?",
        "options": [
          "Compress deployed scripts to reduce transfer costs and rely on the existing release process for content freshness.",
          "Use preload hints to increase script priority and depend on their discovery to replace previously stored asset bodies.",
          "Extend asset freshness lifetimes to reduce validation traffic and rely on stable script paths across future releases.",
          "Publish changed scripts under versioned URLs and refresh the HTML asset references as part of the release transition."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-rum-l3-s3-q15",
      "topicId": "wp-rum",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Bramble garden shop aggregates fixed sampled LCP beacons in ms.\nimport { format } from 'node:util';\nconst brambleBeacons = {\n  mobile: [5200, 2400, 3600, 1800, 4800, 3000, 3400, 2600],\n  desktop: [2000, 900, 1500, 1200]\n};\n// Uses nearest-rank p75 for nonempty samples; no weighting or interpolation.\nfunction brambleP75(values) {\n  const sorted = [...values].sort((left, right) => left - right);\n  return sorted[Math.ceil(0.75 * sorted.length) - 1];\n}\nfunction brambleReport(groups) {\n  for (const [device, samples] of Object.entries(groups)) {\n    console.log(format('%s p75=%s', device, brambleP75(samples)));\n  }\n  console.log(format('pooled p75=%s', brambleP75(Object.values(groups).flat())));\n}\nbrambleReport(brambleBeacons);",
      "partA": {
        "ask": "What does `brambleReport` print? Give all three lines in order, with the p75 values in milliseconds as printed.",
        "accepted": [
          "mobile p75=3600\ndesktop p75=1500\npooled p75=3400"
        ]
      },
      "partB": {
        "ask": "Bramble sends beacons after checkout completion, excluding visits that leave earlier. Which concern should accompany this report?",
        "options": [
          "Percentile aggregation reconstructs abandoned visits from successful checkout traces, making separate collection on earlier pages less useful.",
          "Successful payments produce representative visit samples because completed checkouts balance device and network differences within the audience.",
          "The completed checkout sample may exclude frustrated visitors, biasing the reported experience toward successful paying customers.",
          "Repeated purchases expand coverage of visitors, making checkout completion a reliable substitute for broader visit sampling."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `brambleReport` obtains its percentiles and why the pooled result needs care.",
        "keyPoints": [
          "`brambleP75` sorts numerically without mutating the input.",
          "Mobile uses rank six of eight; desktop uses rank three of four.",
          "Pooling uses rank nine of twelve, yielding 3400 ms.",
          "The pooled value hides the device difference and reflects the sampled device mix."
        ],
        "modelAnswer": "`brambleP75` copies and sorts the values, then selects the nearest rank at 75%. For mobile it selects rank six, 3600 ms, while desktop selects rank three, 1500 ms. Pooling the twelve values selects rank nine, 3400 ms. That pooled result reflects the sampled device mix and obscures the difference between the two groups."
      }
    }
  ],
};
