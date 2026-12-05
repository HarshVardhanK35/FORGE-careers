// Web performance, level 1 (basics): 3 sets of 21 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const WEB_PERFORMANCE_LEVEL_1: QuestionBank = {
  skillId: "web-performance",
  level: 1,
  questions: [
    {
      "id": "wp-vitals-l1-s1-q01",
      "topicId": "wp-vitals",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst bakerySamples = [['LCP', 2500], ['INP', 500], ['CLS', 0.26]];\n// Rates individual samples (LCP/INP in ms); not a field p75 assessment.\nfunction bakeryBand(metric, value) {\n  const [good, limit] = { LCP: [2500, 4000], INP: [200, 500], CLS: [0.1, 0.25] }[metric];\n  return value <= good ? 'good' : value <= limit ? 'needs improvement' : 'poor';\n}\nfor (const [metric, value] of bakerySamples) console.log(metric + ': ' + bakeryBand(metric, value));",
      "partA": {
        "ask": "The bakery inspects three metric samples. What does this print? Give the three lines in order, including labels.",
        "accepted": [
          "LCP: good\nINP: needs improvement\nCLS: poor"
        ]
      },
      "partB": {
        "ask": "Which user experience does INP describe?",
        "options": [
          "The amount of page content shifted during loading and later updates.",
          "The elapsed time until the largest visible content finishes painting.",
          "The latency of user interactions through the next visual update.",
          "The total number of resources downloaded before a page becomes usable."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `bakerySamples` becomes three ratings and why the boundaries matter.",
        "keyPoints": [
          "`bakeryBand` selects metric-specific thresholds.",
          "LCP and INP use milliseconds; CLS is unitless.",
          "Equality stays in the lower severity band.",
          "Individual samples do not establish a field assessment."
        ],
        "modelAnswer": "`bakerySamples` supplies one value for each metric. `bakeryBand` selects the matching pair of thresholds. A value at the good threshold stays good, and a value at the upper threshold still needs improvement. The resulting labels describe these samples rather than a population of page loads."
      }
    },
    {
      "id": "wp-lab-tools-l1-s1-q02",
      "topicId": "wp-lab-tools",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst ticketScores = [49, 50, 89, 90];\n// Integer Lighthouse scores from 0 to 100; no metric weighting model.\nfunction ticketBand(score) {\n  return score >= 90 ? 'good' : score >= 50 ? 'needs improvement' : 'poor';\n}\nconsole.log(ticketScores.map(ticketBand).join(' | '));",
      "partA": {
        "ask": "A ticket desk compares lab reports. What does this print? Give one line with the separators shown.",
        "accepted": [
          "poor | needs improvement | needs improvement | good"
        ]
      },
      "partB": {
        "ask": "What does a Lighthouse performance run primarily provide?",
        "options": [
          "A controlled laboratory snapshot that helps diagnose page loading performance.",
          "A production census that records the experience of visiting users.",
          "A server inventory that lists the cost of hosting application data.",
          "A security review that checks the strength of account credentials."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-rum-l1-s1-q03",
      "topicId": "wp-rum",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst libraryVisits = [\n  ['mobile', 3200], ['desktop', 1400], ['mobile', 1800], ['desktop', 900],\n  ['mobile', 2600], ['desktop', 1100], ['mobile', 2200], ['desktop', 1800]\n];\n// Nearest-rank p75 on nonempty device groups; no interpolation or sampling weights.\nfunction libraryP75(device) {\n  const values = libraryVisits.filter(row => row[0] === device).map(row => row[1]).sort((a, b) => a - b);\n  return values[Math.ceil(values.length * 0.75) - 1];\n}\nfor (const device of ['mobile', 'desktop']) console.log(device + ': ' + libraryP75(device));",
      "partA": {
        "ask": "A library groups real-user LCP samples in milliseconds. What does this print? Give both labeled lines.",
        "accepted": [
          "mobile: 2600\ndesktop: 1400"
        ]
      },
      "partB": {
        "ask": "Why collect real-user monitoring alongside laboratory reports?",
        "options": [
          "It replaces device differences with one standard synthetic environment.",
          "It estimates performance from source file sizes before users visit.",
          "It derives visitor experience from the server hardware specification.",
          "It captures production experience across actual devices and networks."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-crp-l1-s1-q04",
      "topicId": "wp-crp",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst museumScripts = [\n  { name: 'guide', mode: 'none', ready: 20 },\n  { name: 'map', mode: 'defer', ready: 90 },\n  { name: 'audio', mode: 'defer', ready: 40 },\n  { name: 'counter', mode: 'async', ready: 50 }\n];\n// Downloads are absolute ready times; parsing ends at 70, execution takes 0 ms.\n// The blocking script finishes before later tags; ties retain document order; no CSS.\nfunction museumOrder(scripts) {\n  let deferredAt = 70;\n  return scripts.map(script => {\n    const at = script.mode === 'defer' ? (deferredAt = Math.max(deferredAt, script.ready)) : script.ready;\n    return { ...script, at };\n  }).sort((a, b) => a.at - b.at).map(script => script.name).join(' > ');\n}\nconsole.log(museumOrder(museumScripts));",
      "partA": {
        "ask": "A museum models external classic scripts in document order. What does this print? Give one line of names joined by ` > `.",
        "accepted": [
          "guide > counter > map > audio"
        ]
      },
      "partB": {
        "ask": "What is the critical rendering path?",
        "options": [
          "The sequence of requests used to refresh cached analytics reports.",
          "The work needed to turn page resources into visible screen content.",
          "The sequence of deployments used to publish a new application build.",
          "The work needed to copy server databases into a recovery location."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-network-l1-s1-q05",
      "topicId": "wp-network",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst floristHeader = 'gzip, br, identity;q=0';\nconst floristSupported = ['br', 'gzip'];\n// Present lowercase header, unique tokens; no wildcard, only q=0 or default q=1.\n// Server preference breaks equal weights; identity is explicitly forbidden here.\nfunction floristEncoding(header, supported) {\n  const allowed = header.split(',').map(item => item.trim()).filter(item => !item.endsWith(';q=0'));\n  return supported.find(encoding => allowed.includes(encoding)) ?? 'not acceptable';\n}\nconsole.log(floristEncoding(floristHeader, floristSupported));",
      "partA": {
        "ask": "A florist negotiates a response encoding using a stated server preference. What does this print? Give one encoding name.",
        "accepted": [
          "br"
        ]
      },
      "partB": {
        "ask": "Why should a cache distinguish responses selected by `Accept-Encoding`?",
        "options": [
          "The same request URL may require different page layout dimensions.",
          "The same request URL may require different user account permissions.",
          "The same request URL may require different database transaction rules.",
          "The same request URL may require different encoded representations."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-hints-l1-s1-q06",
      "topicId": "wp-hints",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst planetariumHead = '<head><link rel=\"preload\" href=\"/stars.css\">' +\n  '<link rel=\"preload\" href=\"/orbit.woff2\" as=\"font\">' +\n  '<link rel=\"preload\" href=\"/moon.woff2\" as=\"font\" crossorigin></head>';\n// Fixed lowercase, double-quoted link markup; not a general HTML parser.\nfunction planetariumAudit(html) {\n  const issues = [];\n  for (const tag of html.match(/<link\\b[^>]*>/g) ?? []) {\n    if (!tag.includes('rel=\"preload\"')) continue;\n    const href = tag.match(/href=\"([^\"]+)\"/)[1];\n    if (!/\\bas=\"[^\"]+\"/.test(tag)) issues.push(href + ': missing as');\n    if (/\\bas=\"font\"/.test(tag) && !/\\bcrossorigin(?:[\\s=>])/.test(tag)) issues.push(href + ': missing crossorigin');\n  }\n  return issues.join('\\n');\n}\nconsole.log(planetariumAudit(planetariumHead));",
      "partA": {
        "ask": "A planetarium audits preload hints. What does this print? Give the issue lines in document order.",
        "accepted": [
          "/stars.css: missing as\n/orbit.woff2: missing crossorigin"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a preload hint?",
        "options": [
          "It requests a needed resource earlier than normal discovery would.",
          "It stores a rendered snapshot for a later navigation to reuse.",
          "It assigns a lower priority to work queued after document parsing.",
          "It delays a resource download until its element enters the viewport."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `planetariumAudit` finds problems in `planetariumHead`.",
        "keyPoints": [
          "Inspect preload links in document order.",
          "`as` identifies the resource destination.",
          "Font preloads require `crossorigin`, including self-hosted fonts.",
          "The final font link satisfies these two checks."
        ],
        "modelAnswer": "`planetariumAudit` visits the link tags and keeps the preload hints. The stylesheet hint lacks `as`, so it produces the first issue. The first font hint has `as` but lacks `crossorigin`, so it produces the second issue. The last font hint has the attributes needed by this limited audit."
      }
    },
    {
      "id": "wp-caching-l1-s1-q07",
      "topicId": "wp-caching",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nimport { createHash } from 'node:crypto';\nconst tailorTexts = ['hello', 'hello!'];\n// UTF-8 content fingerprint, first 8 SHA-256 hex digits; collisions are possible.\nfunction tailorFilename(text) {\n  const digest = createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 8);\n  return 'pattern.' + digest + '.js';\n}\nfor (const text of tailorTexts) console.log(tailorFilename(text));",
      "partA": {
        "ask": "A tailor fingerprints two asset contents. What does this print? Give both complete file names in order.",
        "accepted": [
          "pattern.2cf24dba.js\npattern.ce06092f.js"
        ]
      },
      "partB": {
        "ask": "Why can content-hashed assets use a long cache lifetime?",
        "options": [
          "Their file names let browsers rebuild source maps without a request.",
          "Their file names let proxies convert scripts into smaller bytecode.",
          "Their new content uses new URLs, allowing previous versions to remain cached.",
          "Their file names let clients combine stylesheets during page parsing."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-bundle-l1-s1-q08",
      "topicId": "wp-bundle",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst arcadeStats = [\n  { name: 'levels', bytes: 400 }, { name: 'engine', bytes: 900 },\n  { name: 'sound', bytes: 500 }, { name: 'menu', bytes: 200 }\n];\n// Disjoint uncompressed module bytes; excludes compression and shared chunks.\nfunction arcadeLargest(rows) {\n  const total = rows.reduce((sum, row) => sum + row.bytes, 0);\n  return [...rows].sort((a, b) => b.bytes - a.bytes).slice(0, 3)\n    .map(row => row.name + ': ' + (100 * row.bytes / total).toFixed(1) + '%').join('\\n');\n}\nconsole.log(arcadeLargest(arcadeStats));",
      "partA": {
        "ask": "An arcade examines a fixed bundle report. What does this print? Give three lines with percentages to one decimal place.",
        "accepted": [
          "engine: 45.0%\nsound: 25.0%\nlevels: 20.0%"
        ]
      },
      "partB": {
        "ask": "What does tree shaking aim to remove from a production bundle?",
        "options": [
          "Source code comments that describe functions and their input types.",
          "Unused exports identified through static analysis of ES modules.",
          "Repeated network headers that appear across multiple resource responses.",
          "Image metadata that describes camera settings and color profiles."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-split-l1-s1-q09",
      "topicId": "wp-split",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst aquariumModule = 'data:text/javascript,export const fishCount = 7;';\n// Local data URL import; demonstrates promise ordering, not network chunk timing.\nfunction aquariumLoad(url) {\n  console.log('request');\n  const pending = import(url);\n  console.log('queued');\n  return pending;\n}\nconst aquariumPending = aquariumLoad(aquariumModule);\nconsole.log('continue');\nconst aquariumExports = await aquariumPending;\nconsole.log('fish: ' + aquariumExports.fishCount);",
      "partA": {
        "ask": "An aquarium loads a tiny local module. What does this print? Give the four lines in order.",
        "accepted": [
          "request\nqueued\ncontinue\nfish: 7"
        ]
      },
      "partB": {
        "ask": "What is the loading benefit of route-based code splitting?",
        "options": [
          "It reduces initial work by deferring code for routes not yet visited.",
          "It reduces response time by embedding database results in route names.",
          "It reduces layout work by replacing route content with cached images.",
          "It reduces file size by translating route labels into numeric indexes."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-mainthread-l1-s1-q10",
      "topicId": "wp-mainthread",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst clinicTask = { start: 20, duration: 90 };\nconst clinicClick = { at: 55, handler: 12 };\n// One non-preemptive task and one handler; excludes rendering and other work.\nfunction clinicTiming(task, click) {\n  const start = Math.max(click.at, task.start + task.duration);\n  return 'delay=' + (start - click.at) + 'ms finish=' + (start + click.handler) + 'ms';\n}\nconsole.log(clinicTiming(clinicTask, clinicClick));",
      "partA": {
        "ask": "A clinic click arrives during the modeled task. What does this print? Give one line; finish is handler completion time since time zero.",
        "accepted": [
          "delay=55ms finish=122ms"
        ]
      },
      "partB": {
        "ask": "Why can splitting a long task improve responsiveness?",
        "options": [
          "It moves page elements into another layout tree for event handling.",
          "It compresses event data before the browser records user interactions.",
          "It makes downloaded scripts require less storage in the browser cache.",
          "It gives the browser opportunities to handle queued input between tasks."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `clinicTiming` computes the click delay and handler finish.",
        "keyPoints": [
          "`clinicTask` ends at 110 ms.",
          "`clinicClick` arrives at 55 ms and waits 55 ms.",
          "The handler runs for 12 ms and finishes at 122 ms.",
          "Paint time is absent, so this is not a full INP calculation."
        ],
        "modelAnswer": "`clinicTask` starts at 20 ms and occupies the main thread for 90 ms, ending at 110 ms. `clinicClick` arrives at 55 ms and waits until the task ends. `clinicTiming` subtracts the arrival time from the handler start to get a 55 ms delay. Adding the 12 ms handler gives a finish at 122 ms, without modeling the next paint."
      }
    },
    {
      "id": "wp-thirdparty-l1-s1-q11",
      "topicId": "wp-thirdparty",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst orchardOrigin = 'https://orchard.test';\nconst orchardRequests = [\n  ['https://orchard.test/app.js', 800, 30],\n  ['https://metrics.example/pixel', 200, 15],\n  ['https://orchard.test/theme.css', 400, 20],\n  ['https://metrics.example/widget.js', 600, 25]\n];\n// Exact-origin grouping, not registrable-domain ownership; durations are summed work.\nfunction orchardTotals(requests) {\n  const groups = { first: [0, 0], third: [0, 0] };\n  for (const [url, bytes, duration] of requests) {\n    const bucket = groups[new URL(url).origin === orchardOrigin ? 'first' : 'third'];\n    bucket[0] += bytes; bucket[1] += duration;\n  }\n  return Object.entries(groups).map(([kind, [bytes, duration]]) => kind + ': ' + bytes + 'B ' + duration + 'ms').join('\\n');\n}\nconsole.log(orchardTotals(orchardRequests));",
      "partA": {
        "ask": "An orchard groups requests by the stated origin policy. What does this print? Give both labeled lines; times are summed durations, not elapsed page time.",
        "accepted": [
          "first: 1200B 50ms\nthird: 800B 40ms"
        ]
      },
      "partB": {
        "ask": "Why review a third-party widget when investigating responsiveness?",
        "options": [
          "Its hostname determines the pixel density used for displaying images.",
          "Its JavaScript can occupy main-thread time and delay users’ input responses.",
          "Its response headers determine the syntax used for local ES modules.",
          "Its cache entries can change the dimensions of the browser viewport."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-images-l1-s1-q12",
      "topicId": "wp-images",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst potterySrcset = 'vase-320.jpg 320w, vase-640.jpg 640w, vase-960.jpg 960w';\n// Ideal width-only selection; ignores cache, bandwidth and browser discretion.\nfunction potteryPick(srcset, layoutWidth, density) {\n  const choices = srcset.split(',').map(item => {\n    const [file, width] = item.trim().split(/\\s+/);\n    return { file, width: parseInt(width, 10) };\n  }).sort((a, b) => a.width - b.width);\n  return (choices.find(choice => choice.width >= layoutWidth * density) ?? choices.at(-1)).file;\n}\nconsole.log(potteryPick(potterySrcset, 300, 2));",
      "partA": {
        "ask": "A pottery catalog uses the stated ideal selection model. What does this print? Give the selected file name.",
        "accepted": [
          "vase-640.jpg"
        ]
      },
      "partB": {
        "ask": "What does the `sizes` attribute describe with width-based `srcset`?",
        "options": [
          "The compressed transfer budget assigned to an image by its server.",
          "The source bitmap dimensions stored in the downloaded image metadata.",
          "The expected image layout width under the specified viewport conditions.",
          "The browser cache lifetime assigned to an image after download."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-layout-l1-s1-q13",
      "topicId": "wp-layout",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst cinemaShift = { impact: 0.6, distance: 0.15 };\n// One already-derived shift; no session windows or recent-input filtering.\nfunction cinemaScore(shift) {\n  return (shift.impact * shift.distance).toFixed(3);\n}\nconsole.log(cinemaScore(cinemaShift));",
      "partA": {
        "ask": "A cinema banner causes one shift. What does this print? Give a unitless number with three decimal places.",
        "accepted": [
          "0.090"
        ]
      },
      "partB": {
        "ask": "What does a low CLS value indicate about a page?",
        "options": [
          "Its server responds quickly while handling requests for the document.",
          "Its largest visible image appears early during the initial page load.",
          "Its event handlers finish quickly after the user interacts with controls.",
          "Its visible page content remains stable with little unexpected movement."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-fonts-l1-s1-q14",
      "topicId": "wp-fonts",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst journalPeriods = {\n  auto: [3000, Infinity], block: [3000, Infinity], swap: [0, Infinity],\n  fallback: [100, 3000], optional: [100, 0]\n};\nconst journalLoadAt = 3500;\n// Assumed browser periods [block, swap] in ms; auto chosen as block here.\n// Time starts at first font use; fixed download, no real browser timing claim.\nfunction journalText(mode, at) {\n  const [block, swap] = journalPeriods[mode];\n  if (journalLoadAt <= at && journalLoadAt < block + swap) return 'webfont';\n  return at < block ? 'invisible' : 'fallback';\n}\nfor (const mode of Object.keys(journalPeriods)) {\n  console.log(mode + ': ' + [50, 200, 4000].map(at => journalText(mode, at)).join(' '));\n}",
      "partA": {
        "ask": "A journal models all five `font-display` values using the stated periods. What does this print? Give five labeled lines, with states at 50, 200 and 4000 ms.",
        "accepted": [
          "auto: invisible invisible webfont\nblock: invisible invisible webfont\nswap: fallback fallback webfont\nfallback: invisible fallback fallback\noptional: invisible fallback fallback"
        ]
      },
      "partB": {
        "ask": "Why can a web-font swap cause a layout shift?",
        "options": [
          "The replacement font can have different glyph widths and line metrics.",
          "The font download can change the cache lifetime of the containing HTML.",
          "The font request can change the device pixel density of the display.",
          "The replacement font can alter the execution order of deferred scripts."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-lists-l1-s1-q15",
      "topicId": "wp-lists",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst depotList = { count: 100, scrollTop: 95, rowHeight: 30, viewport: 90, overscan: 2 };\n// Fixed-height rows; positive viewport, valid scroll position, inclusive indexes.\nfunction depotRange(list) {\n  const first = Math.floor(list.scrollTop / list.rowHeight);\n  const last = Math.ceil((list.scrollTop + list.viewport) / list.rowHeight) - 1;\n  const start = Math.max(0, first - list.overscan);\n  const end = Math.min(list.count - 1, last + list.overscan);\n  return first + '-' + last + ' visible; ' + start + '-' + end + ' rendered';\n}\nconsole.log(depotRange(depotList));",
      "partA": {
        "ask": "A depot virtualizes inventory rows. What does this print? Give one line of inclusive, zero-based ranges.",
        "accepted": [
          "3-6 visible; 1-8 rendered"
        ]
      },
      "partB": {
        "ask": "What tradeoff does a larger overscan setting make?",
        "options": [
          "It trades lower transfer volume for greater compression work on images.",
          "It trades earlier font discovery for more font files retained in caches.",
          "It trades extra nearby rows for less chance of blank edges on scroll.",
          "It trades shorter script files for more resource requests during navigation."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-server-l1-s1-q16",
      "topicId": "wp-server",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst hotelCalls = [80, 120, 50];\n// Independent calls start together in parallel; no limits, overhead or contention.\nfunction hotelTimes(durations) {\n  const sequential = durations.reduce((sum, ms) => sum + ms, 0);\n  const parallel = Math.max(...durations);\n  return 'sequential=' + sequential + 'ms parallel=' + parallel + 'ms';\n}\nconsole.log(hotelTimes(hotelCalls));",
      "partA": {
        "ask": "A hotel models three independent server calls. What does this print? Give one line with both labeled durations.",
        "accepted": [
          "sequential=250ms parallel=120ms"
        ]
      },
      "partB": {
        "ask": "What makes two server calls safe to start concurrently?",
        "options": [
          "They update a shared record using results from the preceding request.",
          "They can perform their work without depending on one another’s results.",
          "They reuse a transaction that requires a defined order of operations.",
          "They generate credentials needed before the following request can start."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-sw-l1-s1-q17",
      "topicId": "wp-sw",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst ferryRequests = [true, true, false];\n// One URL, separate initially empty caches; booleans mean network success.\n// Successful fetches populate cache; SWR refresh completes before next request.\n// HTTP caching, expiry and retries are not modeled.\nfunction ferrySources(strategy) {\n  let cached = false;\n  return ferryRequests.map(online => {\n    let source;\n    if (strategy === 'network-first') source = online ? 'network' : cached ? 'cache' : 'error';\n    else source = cached ? 'cache' : online ? 'network' : 'error';\n    if (online && (source === 'network' || strategy === 'stale-while-revalidate')) cached = true;\n    return source;\n  }).join(' ');\n}\nfor (const strategy of ['cache-first', 'network-first', 'stale-while-revalidate']) {\n  console.log(strategy + ': ' + ferrySources(strategy));\n}",
      "partA": {
        "ask": "A ferry timetable compares cache strategies for three requests. What does this print? Give the three labeled lines of response sources.",
        "accepted": [
          "cache-first: network cache cache\nnetwork-first: network network cache\nstale-while-revalidate: network cache cache"
        ]
      },
      "partB": {
        "ask": "How does a service worker cache differ from the HTTP cache?",
        "options": [
          "It exposes application-managed response storage through the Cache API.",
          "It stores database rows through the server connection pooling system.",
          "It stores rendered pixels through the browser graphics command queue.",
          "It exposes operating-system file storage through downloaded script tags."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-vitals-l1-s1-q18",
      "topicId": "wp-vitals",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst galleryShift = { impact: 0.75, distance: 0.2 };\n// A single shift with supplied fractions; not a complete CLS session calculation.\nfunction galleryContribution(entry) {\n  return (entry.impact * entry.distance).toFixed(2);\n}\nconsole.log(galleryContribution(galleryShift));",
      "partA": {
        "ask": "A gallery records one layout shift. What does this print? Give the unitless contribution with two decimal places.",
        "accepted": [
          "0.15"
        ]
      },
      "partB": {
        "ask": "What does the impact fraction of a layout shift describe?",
        "options": [
          "The final visible area of a shifted element relative to viewport area.",
          "The distance moved by the furthest element relative to the viewport length.",
          "The share of visible elements that moved between two successive frames.",
          "The union of old and new visible areas relative to viewport area."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-crp-l1-s1-q19",
      "topicId": "wp-crp",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst theaterPage = { targetAt: 60, parsedAt: 100 };\nconst theaterTags = [{ mode: 'async', ready: 40 }, { mode: 'defer', ready: 40 }];\n// External classic scripts, zero execution time; target appears at a fixed time.\n// Tests a DOM lookup, not a browser; no other parser-blocking work.\nfunction theaterLookup(tag, page) {\n  const runAt = tag.mode === 'defer' ? Math.max(tag.ready, page.parsedAt) : tag.ready;\n  return tag.mode + ': ' + (runAt >= page.targetAt ? 'found' : 'missing');\n}\nfor (const tag of theaterTags) console.log(theaterLookup(tag, theaterPage));",
      "partA": {
        "ask": "A theater models a script calling `document.getElementById` for a later element. What does this print? Give both labeled lines.",
        "accepted": [
          "async: missing\ndefer: found"
        ]
      },
      "partB": {
        "ask": "What is the default scheduling behavior of an HTML module script?",
        "options": [
          "It blocks HTML parsing until its download and evaluation complete.",
          "It waits for a user interaction before its evaluation becomes eligible.",
          "It behaves as deferred, waiting for parsing before normal evaluation.",
          "It runs after page loading finishes when its stylesheet requests finish."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-caching-l1-s1-q20",
      "topicId": "wp-caching",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst kioskResponses = ['HIT', 'MISS', 'HIT', 'HIT', 'MISS', 'HIT', 'HIT', 'HIT'];\n// Request-count ratio for a nonempty HIT/MISS list; not a byte-weighted ratio.\nfunction kioskRatio(responses) {\n  const hits = responses.filter(status => status === 'HIT').length;\n  return (100 * hits / responses.length).toFixed(1) + '%';\n}\nconsole.log(kioskRatio(kioskResponses));",
      "partA": {
        "ask": "A souvenir kiosk checks CDN outcomes. What does this print? Give the percentage with one decimal place.",
        "accepted": [
          "75.0%"
        ]
      },
      "partB": {
        "ask": "What does a CDN cache hit usually mean for a requested asset?",
        "options": [
          "An edge server serves cached files without contacting the origin server.",
          "An application server rebuilds the response using fresh database results.",
          "A browser renders a local snapshot without contacting the edge server.",
          "A DNS resolver returns a cached address without transferring the asset."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-images-l1-s1-q21",
      "topicId": "wp-images",
      "set": 1,
      "environment": "node",
      "code": "// ES module; run with Node.js 22+.\nimport console from \"node:console\";\nconst gardenHtml = '<img id=\"heroFern\" src=\"fern.jpg\" width=\"800\" height=\"600\" loading=\"lazy\">' +\n  '<img id=\"seedCard\" src=\"seed.jpg\" width=\"200\">' +\n  '<img id=\"leafCard\" src=\"leaf.jpg\" width=\"200\" height=\"150\">';\n// Fixed lowercase, double-quoted markup and known LCP id; not full HTML/CSS analysis.\nfunction gardenAudit(html, lcpId) {\n  const problems = [];\n  for (const tag of html.match(/<img\\b[^>]*>/g) ?? []) {\n    const id = tag.match(/id=\"([^\"]+)\"/)[1];\n    if (!/\\bwidth=\"\\d+\"/.test(tag) || !/\\bheight=\"\\d+\"/.test(tag)) problems.push(id + ': missing dimensions');\n    if (id === lcpId && /\\bloading=\"lazy\"/.test(tag)) problems.push(id + ': lazy LCP');\n  }\n  return problems.join('\\n');\n}\nconsole.log(gardenAudit(gardenHtml, 'heroFern'));",
      "partA": {
        "ask": "A garden catalog audits image markup. What does this print? Give the issue lines in document order.",
        "accepted": [
          "heroFern: lazy LCP\nseedCard: missing dimensions"
        ]
      },
      "partB": {
        "ask": "What is the main purpose of lazy-loading offscreen images?",
        "options": [
          "It changes bitmap dimensions to match the available page layout space.",
          "It postpones their downloads until they approach the visible viewport.",
          "It combines their encoded bytes into the main document response body.",
          "It replaces their original image formats with smaller server-generated files."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-vitals-l1-s2-q01",
      "topicId": "wp-vitals",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst bakeryLcp = [3100, 1800, 2400, 4200, 2100, 2700, 1900, 3500];\n// Supports nonempty numeric samples, nearest-rank p75; not a live RUM collector.\nfunction bakeryPercentile(samples) {\n  const ordered = [...samples].sort((left, right) => left - right);\n  const rank = Math.ceil(0.75 * ordered.length);\n  return ordered[rank - 1];\n}\nconsole.log(bakeryPercentile(bakeryLcp));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "3100"
        ]
      },
      "partB": {
        "ask": "What aspect of the bakery page does LCP describe?",
        "options": [
          "The delay between a user interaction and the next visible page update.",
          "The amount that visible page content moves unexpectedly during a visit.",
          "The time until the largest visible content element is rendered.",
          "The time until the server begins sending its response to the browser."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `bakeryPercentile` turns `bakeryLcp` into the printed value.",
        "keyPoints": [
          "`ordered` is a numerically sorted copy of `bakeryLcp`.",
          "`rank` is the ceiling of 75 percent of eight samples.",
          "A one-based `rank` becomes index `rank - 1`.",
          "The sixth sample in `ordered` is 3100 milliseconds."
        ],
        "modelAnswer": "`bakeryPercentile` first copies and numerically sorts `bakeryLcp`. The sorted values are 1800, 1900, 2100, 2400, 2700, 3100, 3500, and 4200. The nearest-rank calculation makes `rank` equal to six. The function reads index five of `ordered`, so it prints 3100 milliseconds."
      }
    },
    {
      "id": "wp-lab-tools-l1-s2-q02",
      "topicId": "wp-lab-tools",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst observatoryScores = [\n  { metric: 'LCP', score: 80, weight: 3 },\n  { metric: 'TBT', score: 60, weight: 5 },\n  { metric: 'CLS', score: 100, weight: 2 }\n];\n// Example weights, not Lighthouse's actual weights; scores are already normalized.\nfunction observatoryGrade(rows) {\n  const points = rows.reduce((sum, row) => sum + row.score * row.weight, 0);\n  const weights = rows.reduce((sum, row) => sum + row.weight, 0);\n  return points / weights;\n}\nconsole.log(observatoryGrade(observatoryScores));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "74"
        ]
      },
      "partB": {
        "ask": "What distinguishes a lab performance test from real-user monitoring?",
        "options": [
          "A lab test uses controlled conditions to make comparisons repeatable.",
          "A lab test aggregates visits from customers using their own devices.",
          "A lab test derives user experience from server response logs alone.",
          "A lab test predicts browser rendering from a source-code line count."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-rum-l1-s2-q03",
      "topicId": "wp-rum",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst libraryLimits = { script: 100, image: 180, font: 50 };\nconst libraryResources = [\n  { file: 'catalog.js', type: 'script', kb: 115 },\n  { file: 'shelves.webp', type: 'image', kb: 180 },\n  { file: 'reading.woff2', type: 'font', kb: 64 },\n  { file: 'search.js', type: 'script', kb: 75 }\n];\n// Per-resource size limits by type; does not aggregate a type's total size.\nfunction libraryOverages(resources, limits) {\n  return resources.filter(resource => resource.kb > limits[resource.type])\n    .map(resource => resource.file).join(',');\n}\nconsole.log(libraryOverages(libraryResources, libraryLimits));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "catalog.js,reading.woff2"
        ]
      },
      "partB": {
        "ask": "What is real-user monitoring useful for on the library website?",
        "options": [
          "Collecting a repeatable lab score from one controlled browser configuration.",
          "Estimating customer experience from the size of the source repository.",
          "Comparing the database response times without observing browser activity.",
          "Observing visitor experiences across varied devices and network connections."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-crp-l1-s2-q04",
      "topicId": "wp-crp",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst theaterHead = [\n  { tag: 'link', rel: 'stylesheet', url: 'stage.css' },\n  { tag: 'script', url: 'seats.js' },\n  { tag: 'script', defer: true, url: 'booking.js' },\n  { tag: 'script', async: true, url: 'reviews.js' },\n  { tag: 'script', type: 'module', url: 'curtain.js' },\n  { tag: 'link', rel: 'preload', url: 'poster.avif' }\n];\n// Parser-inserted head resources; matching enabled CSS, no explicit blocking attribute.\nfunction theaterBlockers(tags) {\n  return tags.filter(tag =>\n    (tag.tag === 'link' && tag.rel === 'stylesheet') ||\n    (tag.tag === 'script' && !tag.defer && !tag.async && tag.type !== 'module')\n  ).map(tag => tag.url).join(',');\n}\nconsole.log(theaterBlockers(theaterHead));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "stage.css,seats.js"
        ]
      },
      "partB": {
        "ask": "What does the browser compute during the layout stage?",
        "options": [
          "The final network priority assigned to pending resource downloads.",
          "The sizes and positions of elements within the page presentation.",
          "The response headers used to validate cached document resources.",
          "The compressed bytes used to transfer the application stylesheet."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-network-l1-s2-q05",
      "topicId": "wp-network",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst floristRequests = 17;\n// Equal small requests: 6 non-pipelined HTTP/1.1 slots; HTTP/2 streams unlimited here.\n// No bandwidth, stream limits, loss, handshake, or priority costs are modeled.\nfunction floristRounds(count) {\n  return [Math.ceil(count / 6), count > 0 ? 1 : 0].join(' ');\n}\nconsole.log(floristRounds(floristRequests));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "3 1"
        ]
      },
      "partB": {
        "ask": "What does HTTP/2 multiplexing allow a connection to carry?",
        "options": [
          "A larger response body produced by merging several resource files.",
          "A sequence of responses restricted to the order requests arrived.",
          "A compressed resource body shared by unrelated browser sessions.",
          "Several request and response streams whose frames can interleave."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-hints-l1-s2-q06",
      "topicId": "wp-hints",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst aquariumPlans = [\n  ['reef-next.html', 'next-page'], ['tidal.woff2', 'css-font'],\n  ['https://water-api.test', 'third-party-api'], ['whale.avif', 'hero-image']\n];\n// Known next navigation; critical font/late-discovered hero; API needs a connection.\n// Emits recommendations, not requests; no prediction of browser scheduling.\nfunction aquariumHints(plans) {\n  const choices = {\n    'next-page': 'prefetch', 'css-font': 'preload as=font crossorigin',\n    'third-party-api': 'preconnect', 'hero-image': 'preload as=image'\n  };\n  return plans.map(([target, scenario]) => target + ' -> ' + choices[scenario]).join('\\n');\n}\nconsole.log(aquariumHints(aquariumPlans));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "reef-next.html -> prefetch\ntidal.woff2 -> preload as=font crossorigin\nhttps://water-api.test -> preconnect\nwhale.avif -> preload as=image"
        ]
      },
      "partB": {
        "ask": "What does the `dns-prefetch` resource hint prepare?",
        "options": [
          "It retrieves a resource body before the parser discovers its element.",
          "It negotiates a secure connection before a resource request is made.",
          "It resolves an origin hostname ahead of a likely resource request.",
          "It saves a rendered page snapshot before the next navigation begins."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `aquariumHints` chooses a recommendation for the four entries in `aquariumPlans` and why the choices fit.",
        "keyPoints": [
          "`next-page` selects `prefetch` for a future navigation.",
          "`css-font` selects `preload as=font crossorigin` for a needed font.",
          "`third-party-api` selects `preconnect` to prepare its connection.",
          "`hero-image` selects `preload as=image` for the late-discovered critical image."
        ],
        "modelAnswer": "`aquariumHints` reads the scenario from a row and looks it up in `choices`. It maps `next-page` to `prefetch` because that document belongs to a likely future navigation. It maps `css-font` to `preload as=font crossorigin` so the critical font can be discovered early with the right request mode. It chooses `preconnect` for `third-party-api` to prepare a connection without fetching an API response. It chooses `preload as=image` for `hero-image` because the critical image would otherwise be discovered late."
      }
    },
    {
      "id": "wp-caching-l1-s2-q07",
      "topicId": "wp-caching",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst orchardFiles = [\n  { path: 'harvest.a91c.js', kind: 'hashed' },\n  { path: 'index.html', kind: 'html' },\n  { path: '/api/private-orders', kind: 'sensitive-api' }\n];\n// Deployment policy: immutable hashed files, revalidated HTML, unstored private API.\n// File kinds are supplied; does not infer privacy or hashes from arbitrary URLs.\nfunction orchardPolicies(files) {\n  const policies = {\n    hashed: 'public, max-age=31536000, immutable',\n    html: 'no-cache', 'sensitive-api': 'no-store'\n  };\n  return files.map(file => file.path + ': ' + policies[file.kind]).join('\\n');\n}\nconsole.log(orchardPolicies(orchardFiles));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "harvest.a91c.js: public, max-age=31536000, immutable\nindex.html: no-cache\n/api/private-orders: no-store"
        ]
      },
      "partB": {
        "ask": "What role can an `ETag` play when a cached resource is revalidated?",
        "options": [
          "It provides a version validator for a conditional resource request.",
          "It selects an encoding algorithm for compressing a response body.",
          "It identifies an origin permitted to read a cross-origin response.",
          "It specifies a priority level for downloading a resource in advance."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-bundle-l1-s2-q08",
      "topicId": "wp-bundle",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst potteryGraph = {\n  'mugView': ['glazeMix'], 'glazeMix': [],\n  'vaseView': ['kilnTune'], 'kilnTune': []\n};\nconst potteryImports = ['mugView'];\n// Export dependency graph for side-effect-free ESM; no dynamic property access.\nfunction potteryIncluded(roots, graph) {\n  const kept = new Set();\n  function potteryVisit(name) {\n    if (kept.has(name)) return;\n    kept.add(name);\n    for (const dependency of graph[name]) potteryVisit(dependency);\n  }\n  roots.forEach(potteryVisit);\n  return [...kept].sort().join(',');\n}\nconsole.log(potteryIncluded(potteryImports, potteryGraph));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "glazeMix,mugView"
        ]
      },
      "partB": {
        "ask": "How does minification differ from tree shaking?",
        "options": [
          "Minification moves route code into chunks fetched on navigation.",
          "Minification shortens source code while preserving program behavior.",
          "Minification converts response text into compressed bytes for transfer.",
          "Minification delays script execution until users open a feature."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-split-l1-s2-q09",
      "topicId": "wp-split",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst railwayRoutes = {\n  timetable: ['rail-shell.js', 'departures.js'],\n  passes: ['rail-shell.js', 'fare-picker.js']\n};\nconst railwayVisits = ['timetable', 'passes', 'timetable'];\n// Successful route loads in one session; no eviction, prefetch, or chunk updates.\nfunction railwayLoaded(visits, routes) {\n  const loaded = new Set();\n  for (const visit of visits) {\n    for (const chunk of routes[visit]) loaded.add(chunk);\n  }\n  return [...loaded].join(',');\n}\nconsole.log(railwayLoaded(railwayVisits, railwayRoutes));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "rail-shell.js,departures.js,fare-picker.js"
        ]
      },
      "partB": {
        "ask": "Why might a railway app load a route chunk through dynamic `import()`?",
        "options": [
          "To embed a route module inside the initial HTML response body.",
          "To remove a route module after its first successful evaluation.",
          "To defer fetching route code until the application needs that route.",
          "To combine route code with image assets into one browser resource."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-mainthread-l1-s2-q10",
      "topicId": "wp-mainthread",
      "set": 2,
      "environment": "node",
      "code": "import { setImmediate as canningPause } from 'node:timers/promises';\nconst canningItems = Array.from({ length: 1000 }, (_, index) => index + 1);\n// Fixed batches; real Node task yields between batches, no browser timing model.\nasync function canningChunks(items, size) {\n  let processed = 0, batches = 0, yields = 0;\n  for (let start = 0; start < items.length; start += size) {\n    const batch = items.slice(start, start + size);\n    processed += batch.length;\n    batches++;\n    if (start + size < items.length) {\n      yields++;\n      await canningPause();\n    }\n  }\n  return [processed, batches, yields].join(' ');\n}\nconsole.log(await canningChunks(canningItems, 100));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "1000 10 9"
        ]
      },
      "partB": {
        "ask": "How can splitting browser work into separate tasks help responsiveness?",
        "options": [
          "It compresses the JavaScript source before the browser parses it.",
          "It moves DOM updates into a worker that renders the document tree.",
          "It reduces the number of data records that the application handles.",
          "It gives the browser chances to handle input between work batches."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `canningChunks` processes `canningItems` and counts `batches` and `yields`.",
        "keyPoints": [
          "`canningItems` contains 1000 items and the batch size is 100.",
          "`processed` counts items while `batches` counts ten slices.",
          "`canningPause` is awaited when another batch remains.",
          "`yields` is nine because the final batch needs no continuation."
        ],
        "modelAnswer": "`canningChunks` slices `canningItems` into groups of 100 and adds a group length to `processed`. It increments `batches` for a group, producing ten batches. When more items remain, it increments `yields` and awaits `canningPause` before continuing in another Node task. The final group finishes without that pause, so the printed counts are 1000, 10, and 9."
      }
    },
    {
      "id": "wp-thirdparty-l1-s2-q11",
      "topicId": "wp-thirdparty",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst ticketTasks = [\n  { origin: 'https://ads-gate.test', ms: 120 },\n  { origin: 'https://ticket-desk.test', ms: 45 },\n  { origin: 'https://ads-gate.test', ms: 80 },\n  { origin: 'https://chat-booth.test', ms: 90 }\n];\n// Tasks in one post-FCP trace interval, pre-attributed to a single origin.\n// Sums blocking portions; does not infer script ownership or a full page TBT.\nfunction ticketBlocking(tasks) {\n  const totals = new Map();\n  for (const task of tasks) {\n    if (task.ms > 50) totals.set(task.origin,\n      (totals.get(task.origin) || 0) + task.ms - 50);\n  }\n  return [...totals].map(([origin, ms]) => origin + ' ' + ms).join('\\n');\n}\nconsole.log(ticketBlocking(ticketTasks));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "https://ads-gate.test 100\nhttps://chat-booth.test 40"
        ]
      },
      "partB": {
        "ask": "Which example describes third-party JavaScript on a ticket website?",
        "options": [
          "A seating layout component maintained within the ticket application.",
          "A customer support widget supplied by an external service provider.",
          "A locally maintained helper calculating the ticket booking price.",
          "A route handler deployed and maintained by the application team."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-images-l1-s2-q12",
      "topicId": "wp-images",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst safariPhotos = [\n  { file: 'zebra.jpg', bytes: 120000 },\n  { file: 'lion.jpg', bytes: 80000 },\n  { file: 'giraffe.jpg', bytes: 200000 }\n];\n// Supplied example output/original ratios, not universal codec savings.\n// No image encoding, quality comparison, or real file measurements.\nfunction safariSavings(photos, ratio) {\n  const original = photos.reduce((sum, photo) => sum + photo.bytes, 0);\n  return original - photos.reduce((sum, photo) => sum + photo.bytes * ratio, 0);\n}\nconsole.log('WebP ' + safariSavings(safariPhotos, 0.7));\nconsole.log('AVIF ' + safariSavings(safariPhotos, 0.5));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "WebP 120000\nAVIF 200000"
        ]
      },
      "partB": {
        "ask": "Why should an important above-the-fold LCP image use eager loading?",
        "options": [
          "Delaying its request can postpone the main visible content appearing.",
          "Delaying its request can make its intrinsic pixel dimensions larger.",
          "Delaying its request can alter the compression format of the image.",
          "Delaying its request can replace its alternative text in the markup."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-layout-l1-s2-q13",
      "topicId": "wp-layout",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst museumShifts = [\n  [0, 0.02, false], [800, 0.02, false], [1600, 0.02, false],\n  [2400, 0.02, false], [3200, 0.02, false], [4000, 0.02, false],\n  [4800, 0.02, false], [5400, 0.03, false], [5600, 0.8, true],\n  [6800, 0.08, false], [7300, 0.09, false]\n];\n// Sorted [ms, score, hadRecentInput]; recent-input flags supplied by browser model.\n// CLS sessions: gaps <1000ms, spans <5000ms; excludes recent discrete input.\nfunction museumCls(shifts) {\n  let first = 0, previous = 0, sum = 0, maximum = 0;\n  for (const [time, score, recent] of shifts) {\n    if (recent) continue;\n    if (sum && time - previous < 1000 && time - first < 5000) {\n      sum += score;\n    } else {\n      first = time; sum = score;\n    }\n    previous = time;\n    maximum = Math.max(maximum, sum);\n  }\n  return maximum.toFixed(2);\n}\nconsole.log(museumCls(museumShifts));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "0.17"
        ]
      },
      "partB": {
        "ask": "Which two fractions determine the score of an individual layout shift?",
        "options": [
          "The cached resource fraction and the compressed response fraction.",
          "The downloaded image fraction and the unused stylesheet fraction.",
          "The completed parsing fraction and the pending execution fraction.",
          "The viewport impact fraction and the viewport movement fraction."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-fonts-l1-s2-q14",
      "topicId": "wp-fonts",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst atelierCss = String.raw`\n@font-face { font-family: \"Canvas Serif\"; src: url(\"canvas.woff2\") format(\"woff2\"); font-display: swap; }\n@font-face { font-family: \"Ink Sans\"; src: url(\"ink.woff\") format(\"woff\"); font-display: optional; }\n`;\n// Flat rules, double-quoted families, one explicit format and display per rule.\n// Not a general CSS parser; no comments, escapes, nested braces, or local sources.\nfunction atelierFaces(css) {\n  return [...css.matchAll(/@font-face\\s*\\{([^}]+)\\}/g)].map(match => {\n    const body = match[1];\n    const family = body.match(/font-family:\\s*\"([^\"]+)\"/)[1];\n    const format = body.match(/format\\(\"([^\"]+)\"\\)/)[1];\n    const display = body.match(/font-display:\\s*(\\w+)/)[1];\n    return [family, format, display].join(' | ');\n  }).join('\\n');\n}\nconsole.log(atelierFaces(atelierCss));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "Canvas Serif | woff2 | swap\nInk Sans | woff | optional"
        ]
      },
      "partB": {
        "ask": "What does font subsetting aim to reduce?",
        "options": [
          "The number of stylesheet selectors referencing a declared font family.",
          "The number of text elements that participate in document layout.",
          "The font file size by retaining glyphs needed for a chosen audience.",
          "The text content length by replacing phrases with shorter wording."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-lists-l1-s2-q15",
      "topicId": "wp-lists",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst seedCount = 53, seedPage = 3, seedPageSize = 12;\n// One-based pages for a positive fixed count and a valid requested page.\n// Arithmetic only: no database query or virtualized rendering.\nfunction seedPagination(count, page, size) {\n  const skip = (page - 1) * size;\n  const pages = Math.ceil(count / size);\n  const last = count - (pages - 1) * size;\n  return [skip, size, pages, last].join(' ');\n}\nconsole.log(seedPagination(seedCount, seedPage, seedPageSize));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "24 12 5 5"
        ]
      },
      "partB": {
        "ask": "How does list virtualization differ from ordinary pagination?",
        "options": [
          "It renders visible rows plus a small overscan region as users scroll.",
          "It divides records into separate result pages selected by the user.",
          "It renders the complete list while hiding rows outside the viewport.",
          "It transfers the complete list into an image displayed by the browser."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-server-l1-s2-q16",
      "topicId": "wp-server",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst clinicTimes = [0, 200, 900, 1000, 1400, 2100];\nconst clinicTtl = 1000;\n// Single-key cache; fixed ms clock; hits do not extend TTL, misses refresh it.\n// Valid before expiresAt, expired at equality; no concurrency or eviction.\nfunction clinicCache(times, ttl) {\n  let expiresAt = -1;\n  return times.map(time => {\n    if (time < expiresAt) return 'hit';\n    expiresAt = time + ttl;\n    return 'miss';\n  }).join(' ');\n}\nconsole.log(clinicCache(clinicTimes, clinicTtl));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "miss hit hit miss hit miss"
        ]
      },
      "partB": {
        "ask": "What tradeoff can a longer server cache TTL introduce?",
        "options": [
          "It can reduce the number of hits while keeping stored data fresher.",
          "It can replace database indexes while making stored records smaller.",
          "It can reduce repeated work while retaining outdated values longer.",
          "It can compress cached values while increasing their detail level."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-sw-l1-s2-q17",
      "topicId": "wp-sw",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst summitCaches = ['summit-v1', 'trail-map-v2', 'summit-v2', 'summit-v3'];\nconst summitCurrent = 'summit-v3';\n// Activate cleanup for this app prefix; other apps' caches remain untouched.\n// Returns deletion names; does not run a service worker or Cache Storage API.\nfunction summitOutdated(names, current) {\n  return names.filter(name => name.startsWith('summit-') && name !== current).join(',');\n}\nconsole.log(summitOutdated(summitCaches, summitCurrent));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "summit-v1,summit-v2"
        ]
      },
      "partB": {
        "ask": "What does `event.waitUntil()` do during service worker activation?",
        "options": [
          "It makes a worker control open pages before they can be reloaded.",
          "It extends the event lifetime while required asynchronous work settles.",
          "It stores pending response bodies in the browser HTTP response cache.",
          "It delays network requests until a visitor clicks the install prompt."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-network-l1-s2-q18",
      "topicId": "wp-network",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst cinemaHeaders = [\n  { 'Content-Encoding': 'br', Vary: 'Accept-Language' },\n  { 'Content-Encoding': 'gzip', Vary: 'Accept-Language, Accept-Encoding' },\n  { 'Content-Encoding': 'br', Vary: '*' }\n];\n// Cacheable negotiated variants of one URL; checks missing encoding separation.\n// Fixed header casing, br/gzip bodies; not a full HTTP cache or negotiation parser.\nfunction cinemaEncodingRisk(headers) {\n  const encoding = headers['Content-Encoding'].trim().toLowerCase();\n  const vary = headers.Vary.toLowerCase().split(',').map(token => token.trim());\n  const risk = !vary.includes('*') && !vary.includes('accept-encoding');\n  return encoding + ' ' + (risk ? 'risk' : 'separated');\n}\nconsole.log(cinemaHeaders.map(cinemaEncodingRisk).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "br risk\ngzip separated\nbr separated"
        ]
      },
      "partB": {
        "ask": "What is the role of the request header `Accept-Encoding`?",
        "options": [
          "It identifies the character set used to represent text in the body.",
          "It identifies the media type of the representation sent in response.",
          "It identifies the language variant preferred for the page content.",
          "It identifies the content codings the client is willing to receive."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-bundle-l1-s2-q19",
      "topicId": "wp-bundle",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst newsroomStats = [\n  { dependency: 'headline-core', kb: 30 },\n  { dependency: 'chronicle-heavy', kb: 96 },\n  { dependency: 'story-widgets', kb: 24 }\n];\n// Comparable fixed bundle contributions; swap one equivalent dependency.\n// No shared-code effects, compression changes, or functionality assessment.\nfunction newsroomSwap(stats, oldName, replacementKb) {\n  const before = stats.reduce((sum, row) => sum + row.kb, 0);\n  const oldKb = stats.find(row => row.dependency === oldName).kb;\n  const after = before - oldKb + replacementKb;\n  return [before, after, before - after].join(' ');\n}\nconsole.log(newsroomSwap(newsroomStats, 'chronicle-heavy', 18));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "150 72 78"
        ]
      },
      "partB": {
        "ask": "What can the Chrome DevTools Coverage panel help identify?",
        "options": [
          "JavaScript and CSS bytes unused during the recorded activity.",
          "Database query plans unused during the recorded browser activity.",
          "Image quality differences produced by changing an encoding format.",
          "Server memory allocations produced by requests from a browser tab."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-layout-l1-s2-q20",
      "topicId": "wp-layout",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst cafeChanges = [\n  { cause: 'banner-insertion', movesExisting: true, transformOnly: false },\n  { cause: 'reserved-photo', movesExisting: false, transformOnly: false },\n  { cause: 'badge-translation', movesExisting: false, transformOnly: true },\n  { cause: 'font-reflow', movesExisting: true, transformOnly: false }\n];\n// Existing visible elements, no recent input; movement effects supplied per case.\n// Does not measure rectangles; transforms alone do not create layout shifts.\nfunction cafeShiftKinds(changes) {\n  return changes.map(change => change.cause + ': ' +\n    (change.movesExisting && !change.transformOnly ? 'shift' : 'no-shift')).join('\\n');\n}\nconsole.log(cafeShiftKinds(cafeChanges));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "banner-insertion: shift\nreserved-photo: no-shift\nbadge-translation: no-shift\nfont-reflow: shift"
        ]
      },
      "partB": {
        "ask": "Why can image dimensions in HTML help visual stability?",
        "options": [
          "They let the browser decode a compressed image before receiving it.",
          "They let the browser reserve an aspect ratio before the image loads.",
          "They let the browser substitute a system font while images download.",
          "They let the browser reuse image bytes from a different origin cache."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-server-l1-s2-q21",
      "topicId": "wp-server",
      "set": 2,
      "environment": "node",
      "code": "import 'node:process';\nconst marinaRecord = { id: 7, name: 'Skiff', notes: 'Ready', internal: 'dock' };\nconst marinaFields = ['id', 'name'];\n// Plain ASCII JSON data: string length equals UTF-8 bytes here; no compression.\n// Explicit projection, not an authorization policy or a general byte counter.\nfunction marinaPayload(record, fields) {\n  const selected = Object.fromEntries(fields.map(field => [field, record[field]]));\n  return [JSON.stringify(record).length, JSON.stringify(selected).length].join(' ');\n}\nconsole.log(marinaPayload(marinaRecord, marinaFields));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line per printed line.",
        "accepted": [
          "57 23"
        ]
      },
      "partB": {
        "ask": "Why can selecting fewer response fields improve client performance?",
        "options": [
          "It raises image quality while leaving the response representation intact.",
          "It removes connection setup while keeping the returned data unchanged.",
          "It reduces transferred data and the amount of response data to parse.",
          "It replaces cache validation while retaining the full response payload."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-vitals-l1-s3-q01",
      "topicId": "wp-vitals",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst bakeryP75 = { lcp: 2450, inp: 200, cls: 0.12 };\n// Supplied p75 values for one device segment; no percentile calculation.\nfunction bakeryPass(p75) {\n  return p75.lcp <= 2500 && p75.inp <= 200 && p75.cls <= 0.1;\n}\nconsole.log(bakeryPass(bakeryP75) ? 'pass' : 'fail');",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "fail"
        ]
      },
      "partB": {
        "ask": "Which user experience does Largest Contentful Paint describe?",
        "options": [
          "The delay between a user interaction and its next visible paint.",
          "The amount of unexpected movement of content during page use.",
          "The time until the largest visible content element is rendered.",
          "The time spent completing the server work for a page response."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `bakeryPass` evaluates `bakeryP75` and why it prints this result.",
        "keyPoints": [
          "`bakeryP75` supplies already calculated 75th percentile values.",
          "`lcp` is in milliseconds and meets the 2500 ms limit.",
          "`inp` meets 200 ms, but `cls` exceeds 0.1.",
          "`bakeryPass` requires the three conditions together."
        ],
        "modelAnswer": "The program reads the supplied values in `bakeryP75`. The `lcp` and `inp` values meet their good thresholds. The `cls` value is above 0.1, so one condition fails. Because `bakeryPass` joins the conditions with logical AND, the program prints fail."
      }
    },
    {
      "id": "wp-lab-tools-l1-s3-q02",
      "topicId": "wp-lab-tools",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst museumFile = { bytes: 1000, used: [[0, 200], [500, 650]] };\n// Disjoint half-open byte ranges; no overlapping or nested ranges.\nfunction museumUnused(file) {\n  const used = file.used.reduce((sum, [start, end]) => sum + end - start, 0);\n  return 100 * (file.bytes - used) / file.bytes;\n}\nconsole.log(museumUnused(museumFile) + '%');",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "65%"
        ]
      },
      "partB": {
        "ask": "What does unused code in a Coverage recording mean?",
        "options": [
          "It was not executed or applied during the recorded activity.",
          "It failed the syntax checks performed while the page was loading.",
          "It was removed from the production bundle before the page loaded.",
          "It was fetched from a cache instead of being fetched from a server."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-rum-l1-s3-q03",
      "topicId": "wp-rum",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst ticketMetric = { name: 'INP', value: 187.6, id: 'ticket-demo' };\n// Builds an application-defined JSON body; no beacon or network call.\nfunction ticketPayload(metric) {\n  return JSON.stringify({ metric: metric.name, ms: Math.round(metric.value),\n    page: '/tickets', sample: metric.id });\n}\nconsole.log(ticketPayload(ticketMetric));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "{\"metric\":\"INP\",\"ms\":188,\"page\":\"/tickets\",\"sample\":\"ticket-demo\"}"
        ]
      },
      "partB": {
        "ask": "What does a successful browser beacon return value indicate?",
        "options": [
          "The server has finished storing the submitted analytics report.",
          "The response body has been decoded into an analytics report.",
          "The page has waited for the submitted data to reach the server.",
          "The browser has queued the submitted data for later transfer."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-crp-l1-s3-q04",
      "topicId": "wp-crp",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst gardenTags = [\n  { mode: 'parse', ms: 12 }, { mode: 'blocking', ms: 30 },\n  { mode: 'parse', ms: 8 }, { mode: 'defer', ms: 6 },\n  { mode: 'defer', ms: 4 }\n];\n// Scripts ready at encounter; no CSS, async, module dependencies or event overhead.\nfunction gardenTiming(tags) {\n  const parsed = tags.filter(t => t.mode !== 'defer').reduce((s, t) => s + t.ms, 0);\n  const deferred = tags.filter(t => t.mode === 'defer').reduce((s, t) => s + t.ms, 0);\n  return [parsed, parsed + deferred];\n}\nconst [gardenEnd, gardenDcl] = gardenTiming(gardenTags);\nconsole.log('parse=' + gardenEnd);\nconsole.log('DOMContentLoaded=' + gardenDcl);",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "parse=50\nDOMContentLoaded=60"
        ]
      },
      "partB": {
        "ask": "What does the critical rendering path describe?",
        "options": [
          "The work needed to store fetched resource responses in a browser cache.",
          "The work required to turn document resources into pixels on the display.",
          "The work needed to report aggregated user metrics to an analytics server.",
          "The work needed to compile source modules into a production build output."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-network-l1-s3-q05",
      "topicId": "wp-network",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nimport { gzipSync } from 'node:zlib';\nconst cafeText = Buffer.from('coffee menu and opening hours '.repeat(200));\nconst cafeNoise = Buffer.from('8f03d2a9716ce405b8f6290d3a7e51c4', 'hex');\n// Compares these fixed buffers; no claim about arbitrary binary files.\nfunction cafeShrinks(bytes) {\n  return gzipSync(bytes).length < bytes.length;\n}\nconsole.log(cafeShrinks(cafeText));\nconsole.log(cafeShrinks(cafeNoise));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "true\nfalse"
        ]
      },
      "partB": {
        "ask": "Which response header tells a browser that a body uses gzip?",
        "options": [
          "The Content-Type header identifies the gzip transfer coding.",
          "The Content-Encoding header identifies the gzip content coding.",
          "The Cache-Control header identifies the gzip transfer coding.",
          "The Accept-Ranges header identifies the gzip content coding."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-hints-l1-s3-q06",
      "topicId": "wp-hints",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst theaterImages = [\n  { src: 'curtain.webp', loading: 'eager', lcp: false },\n  { src: 'stage.webp', loading: 'lazy', lcp: true },\n  { src: 'foyer.webp', loading: 'lazy', lcp: false }\n];\n// Audits supplied LCP flags; does not discover the browser's actual LCP.\nfunction theaterConflict(images) {\n  return images.filter(image => image.lcp && image.loading === 'lazy')\n    .map(image => image.src).join(',');\n}\nconsole.log(theaterConflict(theaterImages));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "stage.webp"
        ]
      },
      "partB": {
        "ask": "What does an image fetch priority hint express to the browser?",
        "options": [
          "It supplies the display dimensions used to lay out that image resource.",
          "It selects the compression format used for transferring that image file.",
          "It sets the freshness lifetime used for caching that image response.",
          "It suggests the relative importance of fetching the image resource."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `theaterConflict` checks `theaterImages` and why the result matters.",
        "keyPoints": [
          "`theaterImages` contains supplied candidate flags.",
          "`theaterConflict` requires `lcp` and lazy `loading` together.",
          "`stage.webp` matches and its `src` is printed.",
          "Lazy loading an LCP image can delay its discovery or fetch."
        ],
        "modelAnswer": "The program checks the entries in `theaterImages`. The filter in `theaterConflict` keeps an image when `lcp` is true and `loading` is lazy. That leaves `stage.webp`, whose `src` is printed. Lazy loading this important image can delay its fetch and worsen LCP."
      }
    },
    {
      "id": "wp-caching-l1-s3-q07",
      "topicId": "wp-caching",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst orchardRequests = [0, 4, 9, 10, 13, 21];\n// Seconds; instant fresh 200 responses, max-age=10, no validators or eviction.\nfunction orchardCache(times) {\n  let stored = -Infinity;\n  return times.map(time => {\n    if (time - stored < 10) return 'hit';\n    stored = time;\n    return 'network';\n  });\n}\nconsole.log(orchardCache(orchardRequests).join(','));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "network,hit,hit,network,hit,network"
        ]
      },
      "partB": {
        "ask": "What is the purpose of an ETag during cache revalidation?",
        "options": [
          "It identifies a resource version for a conditional HTTP request.",
          "It expresses the preferred encoding for a compressed response body.",
          "It expresses the server duration for building a response body.",
          "It marks the relative priority for downloading a response body."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-bundle-l1-s3-q08",
      "topicId": "wp-bundle",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst harborImports = [\n  \"import { bell } from 'harbor-es';\",\n  \"import harborAll from 'harbor-cjs';\",\n  \"import bell from 'harbor-es/bell';\"\n];\n// Fixture: harbor-cjs is an opaque CommonJS bundle; no general import-size inference.\nfunction harborWhole(lines) {\n  return lines.filter(line => line.includes(\"from 'harbor-cjs'\"));\n}\nconsole.log(harborWhole(harborImports).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "import harborAll from 'harbor-cjs';"
        ]
      },
      "partB": {
        "ask": "What is the purpose of tree shaking in a production build?",
        "options": [
          "It moves expensive JavaScript work onto another execution thread.",
          "It delays route code downloads until a user requests another page.",
          "It removes unused exports through static analysis of ES modules.",
          "It compresses JavaScript response bytes for transfer over a network."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-split-l1-s3-q09",
      "topicId": "wp-split",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst clinicModules = [\n  { name: 'shell', kb: 24, route: 'shared' },\n  { name: 'appointments', kb: 16, route: 'home' },\n  { name: 'scanViewer', kb: 60, route: 'scans' }\n];\n// Independent modules, no chunk overhead, prefetching or shared dependencies.\nfunction clinicInitial(modules, split) {\n  return modules.filter(m => !split || m.route === 'shared' || m.route === 'home')\n    .reduce((sum, m) => sum + m.kb, 0);\n}\nconsole.log('unsplit=' + clinicInitial(clinicModules, false));\nconsole.log('split=' + clinicInitial(clinicModules, true));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "unsplit=100\nsplit=40"
        ]
      },
      "partB": {
        "ask": "What is a tradeoff when loading a route chunk on demand?",
        "options": [
          "The first visit to that route may skip the server cache validation.",
          "The first visit to that route may raise the image display resolution.",
          "The first visit to that route may change the document character set.",
          "The first visit to that route may wait for an extra code download."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-mainthread-l1-s3-q10",
      "topicId": "wp-mainthread",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst aquariumTasks = [\n  { name: 'labels', ms: 35 }, { name: 'map', ms: 80 },\n  { name: 'legend', ms: 50 }, { name: 'filter', ms: 125 }\n];\n// Complete main-thread tasks inside the FCP-to-TTI window; no boundary crossings.\nfunction aquariumBlocking(tasks) {\n  const long = tasks.filter(task => task.ms > 50);\n  return [long.map(task => task.name).join(','),\n    long.reduce((sum, task) => sum + task.ms - 50, 0)];\n}\nconst [aquariumNames, aquariumTbt] = aquariumBlocking(aquariumTasks);\nconsole.log(aquariumNames);\nconsole.log('TBT=' + aquariumTbt);",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "map,filter\nTBT=105"
        ]
      },
      "partB": {
        "ask": "Which kind of experience does Interaction to Next Paint measure?",
        "options": [
          "The responsiveness of a page to user interactions like clicks or typing.",
          "The speed of fetching a page document after a browser navigation.",
          "The stability of content positions while a page loads more images.",
          "The speed of painting a prominent image during the initial page load."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `aquariumBlocking` computes its two results from `aquariumTasks`.",
        "keyPoints": [
          "`map` and `filter` exceed 50 ms.",
          "`legend` at 50 ms is not a long task.",
          "Blocking portions are 30 ms and 75 ms.",
          "`aquariumTbt` is 105 ms within the supplied measurement window."
        ],
        "modelAnswer": "The helper selects tasks in `aquariumTasks` that last longer than 50 ms. This keeps `map` and `filter`, while `legend` is excluded at exactly 50 ms. It subtracts 50 ms from the two selected durations, giving 30 ms and 75 ms. Their sum becomes `aquariumTbt`, so the second line reports 105 ms."
      }
    },
    {
      "id": "wp-thirdparty-l1-s3-q11",
      "topicId": "wp-thirdparty",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst galleryScripts = [\n  { name: 'oldCounter', purpose: 'unused' },\n  { name: 'visitorStats', purpose: 'afterParse' },\n  { name: 'helpChat', purpose: 'onClick' },\n  { name: 'filmEmbed', purpose: 'preview' }\n];\n// Explicit product requirements; recommendations, not automatic browser decisions.\nfunction galleryPlan(scripts) {\n  const choices = { unused: 'remove', afterParse: 'defer',\n    onClick: 'after interaction', preview: 'facade' };\n  return scripts.map(script => script.name + ':' + choices[script.purpose]);\n}\nconsole.log(galleryPlan(galleryScripts).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "oldCounter:remove\nvisitorStats:defer\nhelpChat:after interaction\nfilmEmbed:facade"
        ]
      },
      "partB": {
        "ask": "What is a facade for an expensive third-party embed?",
        "options": [
          "A duplicate embed instance used to warm the remote third-party cache.",
          "A server timing entry used to track the third-party response.",
          "A lightweight placeholder that loads the embed on interaction.",
          "A hidden iframe used to execute the third-party page scripts."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-images-l1-s3-q12",
      "topicId": "wp-images",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst vineyardImages = [\n  { name: 'estate', top: 0, lcp: true },\n  { name: 'bottle', top: 400, lcp: false },\n  { name: 'cellar', top: 1200, lcp: false },\n  { name: 'featured', top: 1500, lcp: true }\n];\n// Recommendation for fixed positions and a 700px viewport; no native fetch-distance model.\nfunction vineyardLazy(images) {\n  return images.filter(image => image.top >= 700 && !image.lcp)\n    .map(image => image.name).join(',');\n}\nconsole.log(vineyardLazy(vineyardImages));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "cellar"
        ]
      },
      "partB": {
        "ask": "What does a responsive image source set let a browser do?",
        "options": [
          "Set a cache lifetime suited to available disk space and bandwidth.",
          "Select an image candidate suited to display size and pixel density.",
          "Choose a script order suited to available CPU time and task length.",
          "Reserve a font weight suited to the chosen fallback and text length."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-layout-l1-s3-q13",
      "topicId": "wp-layout",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst potteryFrame = { width: 360, ratioWidth: 4, ratioHeight: 3 };\n// Unconstrained content box; no padding, borders, min/max sizes or rounding.\nfunction potteryHeight(frame) {\n  return frame.width * frame.ratioHeight / frame.ratioWidth;\n}\nconsole.log(potteryHeight(potteryFrame) + 'px');",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "270px"
        ]
      },
      "partB": {
        "ask": "Why can reserving image space improve visual stability?",
        "options": [
          "It gives surrounding content a stable layout before the image loads.",
          "It reduces the encoded byte size of the image data before transmission.",
          "It increases the download priority of the image before parsing ends.",
          "It moves image decoding to a service worker before painting begins."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-fonts-l1-s3-q14",
      "topicId": "wp-fonts",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst atelierFonts = [\n  { weight: 300, bytes: 18000 }, { weight: 400, bytes: 21000 },\n  { weight: 600, bytes: 22000 }, { weight: 700, bytes: 24000 }\n];\n// Separate static font files, each requested once; no variable fonts or cache hits.\nfunction atelierBytes(fonts, keep) {\n  return fonts.filter(font => keep.includes(font.weight))\n    .reduce((sum, font) => sum + font.bytes, 0);\n}\nconsole.log('before=' + atelierBytes(atelierFonts, [300, 400, 600, 700]));\nconsole.log('after=' + atelierBytes(atelierFonts, [400, 700]));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "before=85000\nafter=45000"
        ]
      },
      "partB": {
        "ask": "What is font subsetting intended to reduce?",
        "options": [
          "The number of CSS rules used to arrange surrounding page content.",
          "The number of fallback families used to display surrounding text.",
          "The number of layout passes used to position surrounding images.",
          "The glyph coverage and file size needed for the supported text."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-lists-l1-s3-q15",
      "topicId": "wp-lists",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst floristTyping = [\n  { at: 0, text: 'r' }, { at: 80, text: 'ro' },\n  { at: 170, text: 'ros' }, { at: 500, text: 'rose' }\n];\n// Trailing debounce, 200ms wait; ordered events, no deadline ties, final timer flushed.\nfunction floristRequests(events) {\n  return events.filter((event, index) =>\n    !events[index + 1] || events[index + 1].at - event.at > 200)\n    .map(event => event.text + '@' + (event.at + 200));\n}\nconsole.log(floristRequests(floristTyping).join(','));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "ros@370,rose@700"
        ]
      },
      "partB": {
        "ask": "How does throttling differ from trailing debouncing?",
        "options": [
          "Throttling waits for a quiet period; debouncing uses a worker thread.",
          "Throttling limits call frequency; debouncing waits for a quiet period.",
          "Throttling caches prior responses; debouncing limits response sizes.",
          "Throttling batches DOM changes; debouncing compresses request data."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-server-l1-s3-q16",
      "topicId": "wp-server",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst planetariumSteps = [{ name: 'catalog', ms: 12 }, { name: 'render', ms: 8 }];\n// Restricted Server-Timing subset: token names, numeric dur, no desc or quotes.\nfunction planetariumHeader(steps) {\n  return steps.map(step => step.name + ';dur=' + step.ms).join(', ');\n}\nfunction planetariumParse(header) {\n  return header.split(', ').map(entry => {\n    const [name, duration] = entry.split(';dur=');\n    return { name, ms: Number(duration) };\n  });\n}\nconst planetariumValue = planetariumHeader(planetariumSteps);\nconsole.log(planetariumValue);\nconsole.log(JSON.stringify(planetariumParse(planetariumValue)));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "catalog;dur=12, render;dur=8\n[{\"name\":\"catalog\",\"ms\":12},{\"name\":\"render\",\"ms\":8}]"
        ]
      },
      "partB": {
        "ask": "What does a Server-Timing duration usually describe?",
        "options": [
          "A browser-defined interaction delay recorded during client rendering.",
          "A network-defined cache lifetime recorded during response validation.",
          "A server-defined operation duration exposed through response metadata.",
          "A layout-defined movement score calculated during document rendering."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-sw-l1-s3-q17",
      "topicId": "wp-sw",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst marinaUpdate = { oldClientOpen: true };\n// Successful update of an existing active worker; no pending events or failures.\nfunction marinaStates(update, skip) {\n  const states = ['installing', 'installed'];\n  if (!update.oldClientOpen || skip) states.push('activating', 'activated');\n  return states.join('>');\n}\nconsole.log('normal=' + marinaStates(marinaUpdate, false));\nconsole.log('skip=' + marinaStates(marinaUpdate, true));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "normal=installing>installed\nskip=installing>installed>activating>activated"
        ]
      },
      "partB": {
        "ask": "What is the scope of a service worker registration?",
        "options": [
          "The cache size limit reserved for storing its network responses.",
          "The CPU time limit reserved for executing its background callbacks.",
          "The URL range whose pages the registration can potentially control.",
          "The hostname list whose servers the registration can potentially host."
        ],
        "correct": 2
      }
    },
    {
      "id": "wp-lab-tools-l1-s3-q18",
      "topicId": "wp-lab-tools",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst observatoryQuestions = ['unused bytes', 'load order', 'thread blocking'];\n// Maps these diagnostic goals to panels; no trace parsing or tool invocation.\nfunction observatoryTool(goals) {\n  const panels = { 'load order': 'Network', 'unused bytes': 'Coverage',\n    'thread blocking': 'Performance' };\n  return goals.map(goal => panels[goal]);\n}\nconsole.log(observatoryTool(observatoryQuestions).join('>'));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "Coverage>Network>Performance"
        ]
      },
      "partB": {
        "ask": "Why record the interaction that users report as slow?",
        "options": [
          "It captures runtime work that the first page-load recording might omit.",
          "It makes a field percentile available from a single local interaction.",
          "It makes a compressed file size available from a single local recording.",
          "It captures server memory that a page-load recording might not include."
        ],
        "correct": 0
      }
    },
    {
      "id": "wp-split-l1-s3-q19",
      "topicId": "wp-split",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst archiveModules = [\n  { name: 'reader', kb: 75, usage: 0.95 },\n  { name: 'exportPdf', kb: 90, usage: 0.05 },\n  { name: 'badge', kb: 8, usage: 0.02 },\n  { name: 'compare', kb: 45, usage: 0.1 }\n];\n// Site policy: noncritical independent modules >=40kB used by <20% of visits.\n// No dependency graph, network latency or runtime cost model.\nfunction archiveCandidates(modules) {\n  return modules.filter(module => module.kb >= 40 && module.usage < 0.2)\n    .map(module => module.name).join(',');\n}\nconsole.log(archiveCandidates(archiveModules));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "exportPdf,compare"
        ]
      },
      "partB": {
        "ask": "What does a dynamic import provide to application code?",
        "options": [
          "A synchronous namespace object read from the browser response cache.",
          "A promise for a module namespace after its loading and evaluation finish.",
          "A stylesheet object read after the document has finished its layout.",
          "A worker handle read after a background script has finished starting."
        ],
        "correct": 1
      }
    },
    {
      "id": "wp-mainthread-l1-s3-q20",
      "topicId": "wp-mainthread",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst kitchenSymptoms = ['repeated search events', 'CPU math without DOM',\n  'many required DOM updates', 'duplicate calculations'];\n// One matching fix per explicit symptom; no automatic performance diagnosis.\nfunction kitchenFix(symptoms) {\n  const fixes = { 'CPU math without DOM': 'worker',\n    'many required DOM updates': 'chunking',\n    'repeated search events': 'debounce', 'duplicate calculations': 'less work' };\n  return symptoms.map(symptom => fixes[symptom]);\n}\nconsole.log(kitchenFix(kitchenSymptoms).join(','));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "debounce,worker,chunking,less work"
        ]
      },
      "partB": {
        "ask": "Why can a long task make a page feel unresponsive?",
        "options": [
          "It expands image transfer sizes while pending responses must wait.",
          "It resets cache freshness while pending server validations must wait.",
          "It increases font glyph counts while pending text downloads must wait.",
          "It occupies the main thread while pending input handling must wait."
        ],
        "correct": 3
      }
    },
    {
      "id": "wp-lists-l1-s3-q21",
      "topicId": "wp-lists",
      "set": 3,
      "environment": "node",
      "code": "import 'node:assert/strict';\nconst warehouseList = { total: 10000, first: 300, visible: 12, overscan: 3 };\n// Fixed rows, full visible window, symmetric overscan; count row nodes, not wrappers.\nfunction warehouseRows(list) {\n  const start = Math.max(0, list.first - list.overscan);\n  const end = Math.min(list.total, list.first + list.visible + list.overscan);\n  return end - start;\n}\nconsole.log('full=' + warehouseList.total);\nconsole.log('virtual=' + warehouseRows(warehouseList));",
      "partA": {
        "ask": "What does this print? Give the exact output, preserving line order.",
        "accepted": [
          "full=10000\nvirtual=18"
        ]
      },
      "partB": {
        "ask": "What is a limitation to consider when virtualizing a long list?",
        "options": [
          "Browser find may miss text in rows that are absent from the current DOM.",
          "Browser zoom changes the total number of records in the source dataset.",
          "Keyboard navigation moves the data processing onto a separate thread.",
          "Screen readers fetch the missing records from the server response body cache."
        ],
        "correct": 0
      }
    }
  ],
};
