// Web security, level 3 (production level): 3 sets of 15 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const WEB_SECURITY_LEVEL_3: QuestionBank = {
  skillId: "web-security",
  level: 3,
  questions: [
    {
      "id": "ws-sop-cors-l3-s1-q01",
      "topicId": "ws-sop-cors",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst bakerySessionRoute = '/bread/account';\nconst trustedShop = 'https://counter.bakery.test';\nconst callers = [trustedShop, 'https://coupon.test', 'https://counter.bakery.test:8443'];\nfunction brokenHeaders(origin) {\n  return { 'Access-Control-Allow-Origin': origin,\n    'Access-Control-Allow-Credentials': 'true' };\n}\n// Final credentialed CORS response check; cookies already arrived; no preflight model.\nfunction readable(origin, headers) {\n  return headers['Access-Control-Allow-Origin'] === origin &&\n    headers['Access-Control-Allow-Credentials'] === 'true';\n}\nconst exposed = callers.filter(origin =>\n  origin !== trustedShop && readable(origin, brokenHeaders(origin)));\nconsole.log(bakerySessionRoute + ' leaks=' + exposed.join(','));",
      "partA": {
        "ask": "A bakery's session endpoint reflects the caller's origin. Assume credentials have arrived and the responses succeed. What does this print? Give the single complete line, including the route and the ordered comma-separated origins.",
        "accepted": [
          "/bread/account leaks=https://coupon.test,https://counter.bakery.test:8443"
        ]
      },
      "partB": {
        "ask": "The bakery will replace `brokenHeaders` with a reviewed origin allow-list. Why must the endpoint still authenticate and authorize callers?",
        "options": [
          "The browser origin allow-list serves as the user identity, so route authorization can rely on the requesting site.",
          "The response headers encrypt the session data, so route authorization can rely on confidentiality across approved requesting sites.",
          "The browser sharing policy governs response access; non-browser clients can contact the endpoint and still require authorization.",
          "The preflight response confirms the account owner, so route authorization can rely on that check for approved requesting sites."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-xss-l3-s1-q02",
      "topicId": "ws-xss",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst museumNote = { saved: '<script>alert(1)</script> & welcome' };\nconst museumViews = [\n  { name: 'label', mode: 'text', value: museumNote.saved },\n  { name: 'preview', mode: 'raw', value: museumNote.saved }\n];\n// HTML text-context encoding for this template; not an HTML sanitizer or DOM runtime.\nfunction renderMuseum(view) {\n  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;',\n    '\"': '&quot;', \"'\": '&#x27;' };\n  const body = view.mode === 'text'\n    ? view.value.replace(/[&<>\"']/g, character => entities[character])\n    : view.value;\n  return '<p>' + body + '</p>';\n}\nfor (const view of museumViews) {\n  console.log(view.name + '=' + renderMuseum(view));\n}",
      "partA": {
        "ask": "A museum reuses a saved visitor note in two server-rendered views. What does this print? Give both complete lines in order; preserve the HTML entities and punctuation exactly.",
        "accepted": [
          "label=<p>&lt;script&gt;alert(1)&lt;/script&gt; &amp; welcome</p>\npreview=<p><script>alert(1)</script> & welcome</p>"
        ]
      },
      "partB": {
        "ask": "The museum needs visitor-authored rich text in the `preview` view. Which approach addresses that requirement safely?",
        "options": [
          "Use a maintained HTML sanitizer with an approved element policy, and keep its dependency current as browser behavior evolves.",
          "Use an input filter that removes script tags from saved notes, and let the preview insert the remaining markup unchanged.",
          "Use a response header that disables JavaScript cookie access, and let the preview insert the submitted rich text markup unchanged.",
          "Use a password check before accepting visitor notes, and let the preview insert the authenticated visitor markup into its document."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-csp-l3-s1-q03",
      "topicId": "ws-csp",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst planetariumHeaders = {\n  'Content-Security-Policy': \"default-src 'self'\",\n  'Content-Security-Policy-Report-Only': \"script-src 'none'\"\n};\nconst planetariumOrigin = 'https://dome.test';\nconst chartScript = new URL('/chart.js', planetariumOrigin);\n// One external script, unique directives, self/none sources; no nonces, redirects or reports sent.\nfunction violates(policy, resource) {\n  const entries = policy.split(';').map(item => item.trim().split(/\\s+/));\n  const directives = Object.fromEntries(entries.map(([name, ...values]) => [name, values]));\n  const sources = directives['script-src-elem'] ?? directives['script-src'] ?? directives['default-src'];\n  if (!sources) return false;\n  return !sources.includes(\"'self'\") || resource.origin !== planetariumOrigin;\n}\nconst blocked = violates(planetariumHeaders['Content-Security-Policy'], chartScript);\nconst monitored = violates(planetariumHeaders['Content-Security-Policy-Report-Only'], chartScript);\nconsole.log('load=' + !blocked + ' reportOnlyViolation=' + monitored);",
      "partA": {
        "ask": "A planetarium calls its second policy a production lockdown. For the external `chartScript`, what does this print? Give the single complete line, with lowercase booleans. The helper detects a policy violation; it does not send a report.",
        "accepted": [
          "load=true reportOnlyViolation=true"
        ]
      },
      "partB": {
        "ask": "During a separate review of inline event handlers, which change would strengthen the planetarium's script execution policy?",
        "options": [
          "Keep the inline event handlers and add `'unsafe-inline'` to the script policy so the browser can distinguish reviewed handlers.",
          "Keep the inline event handlers and move their attributes into saved templates so the browser can distinguish trusted application code.",
          "Keep the inline event handlers and escape their attribute delimiters so the browser can distinguish trusted JavaScript from visitor data.",
          "Move the event handlers into permitted script files and register listeners there, reducing the need for inline script execution permissions."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `violates` evaluates `chartScript` under the two headers and why calling this a lockdown is misleading.",
        "keyPoints": [
          "`script-src-elem` and `script-src` are missing from the enforced policy, so `default-src` supplies the source list.",
          "`chartScript` has the same origin as `planetariumOrigin`, satisfying `'self'`.",
          "The report-only source list is `'none'`, so the helper detects a violation there.",
          "`Content-Security-Policy-Report-Only` does not block the script; this helper sends no reports."
        ],
        "modelAnswer": "First, `violates` parses the enforced policy and falls back to `default-src`. The origin of `chartScript` matches `planetariumOrigin`, so `'self'` permits it. The report-only policy instead supplies `script-src 'none'`, producing a violation flag. The script can still load because `Content-Security-Policy-Report-Only` monitors rather than enforces, and the helper does not transmit a report."
      }
    },
    {
      "id": "ws-csrf-l3-s1-q04",
      "topicId": "ws-csrf",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nimport { timingSafeEqual } from 'node:crypto';\nconst kayakSession = { csrf: 'csrf_test_aaaaaaaaaaaaaaaa' };\nconst kayakForms = [\n  { name: 'absent', csrf: '' },\n  { name: 'other', csrf: 'csrf_test_bbbbbbbbbbbbbbbb' },\n  { name: 'booking', csrf: 'csrf_test_aaaaaaaaaaaaaaaa' }\n];\n// Session-bound token comparison for strings; does not model session lookup or token generation.\nfunction acceptsBooking(form, session) {\n  if (typeof form.csrf !== 'string' || typeof session.csrf !== 'string') return false;\n  if (!form.csrf.length || !session.csrf.length) return false;\n  const given = Buffer.from(form.csrf);\n  const expected = Buffer.from(session.csrf);\n  return given.length === expected.length && timingSafeEqual(given, expected);\n}\nconsole.log(kayakForms.map(form => form.name + ':' + acceptsBooking(form, kayakSession)).join('|'));",
      "partA": {
        "ask": "A kayak desk protects a cookie-authenticated booking action with a session token. What does this print? Give the complete pipe-separated line with lowercase booleans.",
        "accepted": [
          "absent:false|other:false|booking:true"
        ]
      },
      "partB": {
        "ask": "The kayak desk adds transfers between sibling subdomains under one site. Which CSRF design best fits cookie-authenticated state changes?",
        "options": [
          "Use a strict cookie setting as the request proof, because sibling subdomains belong to separate browser sites for these state changes.",
          "Use session-bound CSRF tokens with origin checks, because a same-site sibling origin may still be untrusted for these state changes.",
          "Use a hidden transfer button as the request proof, because browser navigation normally begins from the interface for these state changes.",
          "Use a permissive cross-origin response policy with cookies, because allowing response access establishes user intent for these state changes."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-headers-l3-s1-q05",
      "topicId": "ws-headers",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst galleryResponse = {\n  'x-FrAmE-oPtIoNs': 'DENY',\n  'Content-Type': 'text/html'\n};\nfunction galleryDeployGate(headers) {\n  return headers['X-Frame-Options'] ? 'present' : 'missing';\n}\n// Single-valued ASCII header names; no duplicate-field combination or framing-policy evaluation.\nfunction lookupField(headers, wanted) {\n  const entry = Object.entries(headers).find(([name]) =>\n    name.toLowerCase() === wanted.toLowerCase());\n  return entry?.[1] ?? 'missing';\n}\nconsole.log('gate=' + galleryDeployGate(galleryResponse));\nconsole.log('wire=' + lookupField(galleryResponse, 'X-FRAME-OPTIONS'));",
      "partA": {
        "ask": "A gallery's deployment gate disagrees with a header audit. What does this print? Give both complete lines in order.",
        "accepted": [
          "gate=missing\nwire=DENY"
        ]
      },
      "partB": {
        "ask": "After repairing `galleryDeployGate`, the gallery needs to permit embedding by two partner origins. Which framing policy fits that requirement?",
        "options": [
          "Configure `Content-Security-Policy` with a `frame-ancestors` list of the two approved origins, and enforce that response policy.",
          "Configure `Access-Control-Allow-Origin` with a list of the two approved origins, and enforce that response policy during embedding.",
          "Configure `X-Content-Type-Options` with a list of the two approved origins, and enforce that response policy during embedding.",
          "Configure `Referrer-Policy` with a list of the two approved origins, and enforce that response policy during embedding requests."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-injection-l3-s1-q06",
      "topicId": "ws-injection",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst archiveSearch = { owner: \"' OR '1'='1\", sort: 'password' };\nconst archiveColumns = { newest: 'created_at', title: 'title' };\n// Builds a PostgreSQL query descriptor; no database, generic SQL parser or quoting emulator.\nfunction prepareArchive(input) {\n  const column = Object.hasOwn(archiveColumns, input.sort)\n    ? archiveColumns[input.sort] : archiveColumns.newest;\n  return {\n    text: 'SELECT id FROM manuscripts WHERE owner = $1 ORDER BY ' + column,\n    values: [input.owner]\n  };\n}\nconst archiveQuery = prepareArchive(archiveSearch);\nconsole.log(archiveQuery.text);\nconsole.log(JSON.stringify(archiveQuery.values));",
      "partA": {
        "ask": "An archive accepts an owner filter and a sort key from a request. What does `prepareArchive` print through the two logging calls? Give the SQL line followed by the compact JSON values list, preserving its quotes.",
        "accepted": [
          "SELECT id FROM manuscripts WHERE owner = $1 ORDER BY created_at\n[\"' OR '1'='1\"]"
        ]
      },
      "partB": {
        "ask": "A later archive search uses a bound value inside a `LIKE` expression. Users want percent and underscore treated as literal search text. What additional handling is needed?",
        "options": [
          "Apply HTML entity encoding to percent and underscore before binding, then use the database collation to recover literal search semantics.",
          "Apply a second round of parameter binding to the search text, then use the driver to remove wildcard behavior from bound values.",
          "Escape pattern metacharacters using the database escape convention and an explicit `ESCAPE` clause, while continuing to bind the value.",
          "Replace the bound value with a quoted SQL fragment after validation, then use the SQL lexer to remove wildcard behavior during parsing."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `prepareArchive` handles `archiveSearch`, and which separate defenses protect the value and the sort column.",
        "keyPoints": [
          "`archiveSearch.sort` is not an own key of `archiveColumns`, so the helper chooses `created_at`.",
          "`archiveQuery.text` contains `$1` instead of the hostile owner text.",
          "`archiveQuery.values` retains the owner string unchanged as a separate value.",
          "A real driver must bind `values`; approved identifier mapping protects the dynamic column."
        ],
        "modelAnswer": "First, `prepareArchive` checks whether `archiveSearch.sort` names an approved entry in `archiveColumns`. It does not, so the query uses `created_at`. The owner string goes into `archiveQuery.values`, while `$1` remains in `archiveQuery.text`. A real driver must bind that value, and the identifier mapping separately prevents the caller from supplying a SQL column fragment."
      }
    },
    {
      "id": "ws-access-l3-s1-q07",
      "topicId": "ws-access",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst libraryMember = { id: 'reader-17', role: 'member' };\nconst libraryRoutes = [\n  { path: '/catalogue', roles: ['member', 'admin'] },\n  { path: '/staff/loans', roles: ['admin'] },\n  { path: '/staff/export' }\n];\n// Audits this route table's explicit roles; no object ownership or tenant-policy model.\nfunction inspectLibrary(user, routes) {\n  return routes.map(route => {\n    const deployedAllows = !route.roles || route.roles.includes(user.role);\n    const intendedAllows = route.roles?.includes(user.role) ?? false;\n    return route.path + ':' + deployedAllows + '/' + intendedAllows;\n  });\n}\nconsole.log(inspectLibrary(libraryMember, libraryRoutes).join('|'));",
      "partA": {
        "ask": "A library's route guard treats absent role metadata as public access. Its intended policy requires an explicit role grant. What does this audit print? Give the complete pipe-separated line; each route shows deployed/intended booleans.",
        "accepted": [
          "/catalogue:true/true|/staff/loans:false/false|/staff/export:true/false"
        ]
      },
      "partB": {
        "ask": "The missing role metadata is fixed. Why would replacing sequential loan IDs with random IDs still leave an access-control concern?",
        "options": [
          "Random identifiers establish a record permission boundary, but their generation cost still needs review before replacing the existing sequential record scheme.",
          "Random identifiers reduce guessing, but a caller who learns a valid identifier still needs a server-side ownership check before reading that record.",
          "Random identifiers establish a caller identity boundary, but their encoding format still needs review before replacing the existing sequential record scheme.",
          "Random identifiers reduce identifier collisions, but a caller can gain access by demonstrating that the requested identifier uses the configured random format."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-ssrf-l3-s1-q08",
      "topicId": "ws-ssrf",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst floristPartners = new Set(['https://photos.florist.test']);\nconst floristRedirects = [\n  'https://photos.florist.test/bouquet',\n  '/large/bouquet',\n  'https://cache.florist.test/bouquet',\n  'https://photos.florist.test/final'\n];\n// Offline redirect-policy simulation; HTTPS plus exact origin, no DNS or IP classification.\nfunction inspectFlorist(chain) {\n  let previous;\n  for (const [index, location] of chain.entries()) {\n    const target = new URL(location, previous);\n    if (target.protocol !== 'https:' || !floristPartners.has(target.origin)) {\n      return 'refuse hop=' + (index + 1) + ' origin=' + target.origin;\n    }\n    previous = target.href;\n  }\n  return 'accepted';\n}\nconsole.log(inspectFlorist(floristRedirects));",
      "partA": {
        "ask": "A florist's image importer checks the initial URL and every proposed redirect before fetching. What does the offline helper print? Give the complete line with the one-based hop number and origin.",
        "accepted": [
          "refuse hop=3 origin=https://cache.florist.test"
        ]
      },
      "partB": {
        "ask": "The florist permits a small fixed set of partners. Which additional production control best addresses DNS rebinding during outbound fetching?",
        "options": [
          "Extend a hostname block-list with common private network labels, and let the client resolve the allowed hostname again when connecting.",
          "Require a secure HTTPS URL scheme for the partner address, and let the client resolve the allowed hostname again when connecting to it.",
          "Check the first resolved address against private network ranges, and let the client choose another resolved address when connecting to it.",
          "Validate resolved addresses against network policy and constrain the connection to a validated destination, accounting for the resolver and client behavior."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-uploads-l3-s1-q09",
      "topicId": "ws-uploads",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nimport { posix } from 'node:path';\nconst quiltStorage = '/srv/quilt/uploads';\nconst quiltUpload = { originalname: '../uploads-old/pattern.png', size: 900 };\n// POSIX lexical paths and a byte cap; no disk writes, symlinks or content-type validation.\nfunction auditQuilt(file) {\n  const destination = posix.resolve(quiltStorage, file.originalname);\n  const extensionOK = posix.extname(destination) === '.png';\n  const deployedAllows = file.size <= 1024 && extensionOK && destination.startsWith(quiltStorage);\n  const relative = posix.relative(quiltStorage, destination);\n  const contained = relative !== '' && relative !== '..' &&\n    !relative.startsWith('../') && !posix.isAbsolute(relative);\n  return { destination, deployedAllows, contained };\n}\nconsole.log(JSON.stringify(auditQuilt(quiltUpload)));",
      "partA": {
        "ask": "A quilt workshop stores PNG uploads using a client-supplied name and a prefix guard. What does `auditQuilt` print? Give the compact JSON object with its fields in printed order.",
        "accepted": [
          "{\"destination\":\"/srv/quilt/uploads-old/pattern.png\",\"deployedAllows\":true,\"contained\":false}"
        ]
      },
      "partB": {
        "ask": "The workshop repairs path containment. It also wants to prevent uploaded content from executing as application code. Which storage design helps?",
        "options": [
          "Store the uploads within the application templates directory and restrict their names to approved extensions before making them available to visitors.",
          "Store the uploads within the application code directory and require a successful account login before making their original paths available to visitors.",
          "Store the uploads outside the web root and deliver them through a controlled download handler, reducing direct execution exposure from uploaded content.",
          "Store the uploads within the application public directory and preserve their declared content types before making their original paths available to visitors."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `auditQuilt` evaluates `quiltUpload`, why the checks disagree, and how you would repair storage naming.",
        "keyPoints": [
          "`posix.resolve` normalizes the submitted name into a sibling directory, `uploads-old`.",
          "The size and `.png` extension checks pass, and `startsWith` accepts the shared string prefix.",
          "`posix.relative` produces a path beginning with `../`, so `contained` is false.",
          "Generate a storage name, allow-list the extension, enforce containment, and consider symlinks separately."
        ],
        "modelAnswer": "First, `posix.resolve` combines `quiltStorage` with the submitted name and reaches the sibling directory `uploads-old`. The size and `.png` checks pass, and `startsWith` also passes because that sibling shares the directory name prefix. The relative path begins with `../`, so `contained` correctly flags the lexical escape. I would generate a storage name with an approved extension, enforce containment, and handle filesystem symlinks separately."
      }
    },
    {
      "id": "ws-credentials-l3-s1-q10",
      "topicId": "ws-credentials",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst observatoryNow = Date.parse('2026-11-20T12:00:00Z');\nconst observatoryReset = new Map([\n  ['reset_test_aaaaaaaa', { expires: observatoryNow + 1, used: false }],\n  ['reset_test_bbbbbbbb', { expires: observatoryNow, used: false }],\n  ['reset_test_cccccccc', { expires: observatoryNow - 1, used: true }]\n]);\n// In-memory single-use state machine, expiry is exclusive; no concurrent database transactions.\nfunction consumeReset(token) {\n  const record = observatoryReset.get(token);\n  if (!record) return 'invalid';\n  if (record.used) return 'used';\n  if (record.expires <= observatoryNow) return 'expired';\n  record.used = true;\n  return 'valid';\n}\nconst resetAttempts = ['reset_test_aaaaaaaa', 'reset_test_aaaaaaaa',\n  'reset_test_bbbbbbbb', 'reset_test_cccccccc', 'reset_test_dddddddd'];\nconsole.log(resetAttempts.map(consumeReset).join('|'));",
      "partA": {
        "ask": "An observatory's reset flow consumes tokens at a fixed instant. What does this print? Give the complete pipe-separated status line in attempt order, accounting for changes to the stored records.",
        "accepted": [
          "valid|used|expired|used|invalid"
        ]
      },
      "partB": {
        "ask": "The observatory wants to reduce account enumeration when someone requests a reset email. Which response design best supports that goal?",
        "options": [
          "Return a generic message and comparable response timing for recognized and unrecognized accounts, while rate limiting reset requests.",
          "Return a detailed account lookup result with comparable timing for recognized and unrecognized accounts, while rate limiting reset requests.",
          "Return a generic message with a different status code for recognized and unrecognized accounts, while rate limiting reset requests.",
          "Return a generic message and a fixed delay for unrecognized accounts, while letting recognized account requests finish after their lookup."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-secrets-l3-s1-q11",
      "topicId": "ws-secrets",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst potteryKey = 'sk_test_aaaaaaaaaaaaaaaa';\nconst potteryHistory = [\n  { id: 'clay-1', files: { 'config.env': 'PAYMENT_KEY=' + potteryKey } },\n  { id: 'clay-2', files: { 'config.env': 'PAYMENT_KEY=use-secret-store' } },\n  { id: 'clay-3', files: { 'README.txt': 'Configuration moved.' } }\n];\n// Complete commit snapshots in this fixture; not a Git object walker or secret scanner.\nfunction commitsContaining(commits, value) {\n  return commits.filter(commit => Object.values(commit.files)\n    .some(content => content.includes(value))).map(commit => commit.id);\n}\nconst tip = potteryHistory.at(-1);\nconsole.log('tip=' + commitsContaining([tip], potteryKey).length);\nconsole.log('history=' + commitsContaining(potteryHistory, potteryKey).join(','));",
      "partA": {
        "ask": "A pottery shop removes a committed payment key in later snapshots and checks the latest files. What does the helper print? Give both complete lines in order. The key is an obviously fake teaching value.",
        "accepted": [
          "tip=0\nhistory=clay-1"
        ]
      },
      "partB": {
        "ask": "Treat `potteryKey` as an exposed credential in a real incident. Which response addresses its continued use after the repository cleanup?",
        "options": [
          "Add the configuration path to the ignore file and redeploy, then rely on the new repository state to protect the previously issued credential.",
          "Rewrite the affected repository commits and force-push, then rely on the updated commit graph to prevent use of the previously issued credential.",
          "Delete the local configuration and clear build caches, then rely on the new working directory state to protect the previously issued credential.",
          "Revoke the exposed credential and deploy a replacement through a secret store, then review usage evidence and coordinate the remaining repository cleanup."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-supply-l3-s1-q12",
      "topicId": "ws-supply",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst terrariumAdvisories = [\n  { package: 'moss-parser', score: 0.0, reachable: true },\n  { package: 'fern-pack', score: 3.9, reachable: true },\n  { package: 'seed-reader', score: 4.0, reachable: true },\n  { package: 'glass-template', score: 8.9, reachable: false },\n  { package: 'soil-unpack', score: 9.0, reachable: true }\n];\n// CVSS v3.1 qualitative bands for valid one-decimal scores; no vector calculation or reachability proof.\nfunction cvssBand(score) {\n  if (score === 0) return 'none';\n  if (score < 4) return 'low';\n  if (score < 7) return 'medium';\n  return score < 9 ? 'high' : 'critical';\n}\nconst terrariumGate = terrariumAdvisories.filter(item => item.reachable &&\n  ['high', 'critical'].includes(cvssBand(item.score)));\nconsole.log(terrariumGate.map(item => item.package + ':' + cvssBand(item.score)).join('|'));\nconsole.log('hidden=' + terrariumAdvisories.filter(item => !item.reachable).length);",
      "partA": {
        "ask": "A terrarium dashboard's release gate displays reachable high or critical advisories and hides the rest of that category when marked unreachable. What does this print? Give both complete lines in order.",
        "accepted": [
          "soil-unpack:critical\nhidden=1"
        ]
      },
      "partB": {
        "ask": "A reviewer questions permanently suppressing the finding marked `reachable: false`. Which concern is best founded?",
        "options": [
          "A matching lockfile digest establishes that the package content is approved, so its integrity check can replace review of the vulnerable execution path.",
          "The reachability label may become stale as application paths change, so suppression needs documented evidence, an owner, and a reason to revisit it.",
          "A transitive dependency belongs to the upstream maintainer, so the application team can defer evaluating exposure until its direct dependency is replaced.",
          "A severity rating estimates how frequently the vulnerable package code executes, so a low usage estimate can replace evidence about the application path."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `cvssBand` and `terrariumGate` select the visible package, what is hidden, and why that matters during review.",
        "keyPoints": [
          "`cvssBand` maps the boundary scores to `none`, `low`, `medium`, `high`, and `critical` respectively.",
          "`terrariumGate` requires a true `reachable` flag and a `high` or `critical` severity.",
          "`glass-template` is high but marked unreachable; `soil-unpack` is the visible critical finding.",
          "The hidden count measures false `reachable` labels, which require evidence and review as application usage changes."
        ],
        "modelAnswer": "First, `cvssBand` classifies the supplied scores using the CVSS severity boundaries. The filter in `terrariumGate` then requires a true `reachable` flag and either `high` or `critical` severity. That leaves `soil-unpack`, while the high-severity `glass-template` finding contributes to the hidden count. The helper trusts the supplied reachability labels, so a reviewer should require evidence and revisit suppressions as application paths change."
      }
    },
    {
      "id": "ws-links-l3-s1-q13",
      "topicId": "ws-links",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nimport { createHash } from 'node:crypto';\nconst ferryAsset = { src: 'https://assets.ferry.test/timetable.js',\n  expected: 'console.log(\"timetable-v1\");', received: 'console.log(\"timetable-v2\");' };\nfunction sha384(bytes) {\n  return createHash('sha384').update(bytes).digest('base64');\n}\nconst ferryTag = { integrity: 'sha384-' + sha384(ferryAsset.expected),\n  crossorigin: 'anonymous' };\n// One valid SHA-384 metadata entry; CORS already succeeds; no redirects or other fetch failures.\nfunction integrityDecision(bytes, tag) {\n  const actual = 'sha384-' + sha384(bytes);\n  return actual === tag.integrity ? 'eligible' : 'blocked';\n}\nconsole.log('script=' + integrityDecision(ferryAsset.received, ferryTag));\nconsole.log('expected=' + integrityDecision(ferryAsset.expected, ferryTag));",
      "partA": {
        "ask": "A ferry timetable page pins an external script with `integrity`. Assume its cross-origin response passes CORS. What does this print? Give both complete lines; `eligible` means this integrity check permits the bytes, not that other checks have succeeded.",
        "accepted": [
          "script=blocked\nexpected=eligible"
        ]
      },
      "partB": {
        "ask": "The ferry operator needs reproducible releases and reviewed changes to its third-party script. Which deployment design best supports that need?",
        "options": [
          "Pin a reviewed asset version with integrity metadata and update the version and metadata together through the release review process.",
          "Track a moving asset version and refresh its integrity metadata from that response at page-render time through the application delivery process.",
          "Pin a reviewed asset version without integrity metadata and accept replacement bytes from its address through the provider delivery process.",
          "Track a moving asset version without integrity metadata and depend on transport encryption for change approval through the provider delivery process."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-dos-l3-s1-q14",
      "topicId": "ws-dos",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst noodleLimit = { count: 2, windowMs: 1000 };\nconst noodleRequests = [\n  { at: 0, forwarded: 'client-a' }, { at: 100, forwarded: 'client-a' },\n  { at: 200, forwarded: 'client-a' }, { at: 300, forwarded: 'client-b' },\n  { at: 400, forwarded: 'client-b' }, { at: 1000, forwarded: 'client-a' }\n];\n// Sliding accepted-request window (now-window, now]; caller supplies an untrusted bucket key.\nfunction auditNoodle(requests) {\n  const buckets = new Map();\n  return requests.map(request => {\n    const key = request.forwarded;\n    const recent = (buckets.get(key) ?? []).filter(time => time > request.at - noodleLimit.windowMs);\n    const allowed = recent.length < noodleLimit.count;\n    if (allowed) recent.push(request.at);\n    buckets.set(key, recent);\n    return allowed ? 'pass' : 'limit';\n  });\n}\nconsole.log(auditNoodle(noodleRequests).join('|'));",
      "partA": {
        "ask": "A noodle shop's API uses an attacker-controlled forwarding field as its limiter key. The listed requests come from one connection. What does this print? Give the complete pipe-separated decision line, including the request exactly at the window boundary.",
        "accepted": [
          "pass|pass|limit|pass|pass|pass"
        ]
      },
      "partB": {
        "ask": "The shop repairs its client identity handling, then runs three workers. Which change prevents a client from multiplying its quota across those workers?",
        "options": [
          "Keep a process-local counter for the authenticated client in the first worker and periodically copy a snapshot into the remaining worker processes.",
          "Keep independent process-local counters with the same quota in the worker processes and route requests using a rotating worker selection policy.",
          "Keep independent process-local counters with a larger quota in the worker processes and route requests using the current connection arrival order.",
          "Use a shared store with atomic quota updates across the worker processes, so concurrent decisions account for requests handled by the other workers."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-logging-l3-s1-q15",
      "topicId": "ws-logging",
      "set": 1,
      "environment": "node",
      "code": "// Run as .mjs with Node.js 22+.\nconst aquariumEvents = [\n  { kind: 'login-failure', actor: 'keeper-5', password: 'password_test_aaaaaaaa' },\n  { kind: 'tank-read', actor: 'keeper-5', token: 'token_test_bbbbbbbb' },\n  { kind: 'role-change', actor: 'manager-2', target: 'keeper-5', role: 'curator' },\n  { kind: 'access-denied', actor: 'visitor-8', token: 'token_test_cccccccc' }\n];\nconst aquariumSecurityKinds = new Set(['login-failure', 'role-change', 'access-denied']);\n// Explicit security-event selection and field allow-list; not the full application logging policy.\nfunction securityRecords(events) {\n  return events.filter(event => aquariumSecurityKinds.has(event.kind)).map(event => {\n    const record = { event: event.kind, actor: event.actor };\n    if (event.kind === 'role-change') record.target = event.target;\n    return JSON.stringify(record);\n  });\n}\nconsole.log(securityRecords(aquariumEvents).join('\\n'));",
      "partA": {
        "ask": "An aquarium routes selected events to its security stream using a field allow-list. What does this print? Give the three compact JSON lines in order, preserving field order. The example credentials are fake.",
        "accepted": [
          "{\"event\":\"login-failure\",\"actor\":\"keeper-5\"}\n{\"event\":\"role-change\",\"actor\":\"manager-2\",\"target\":\"keeper-5\"}\n{\"event\":\"access-denied\",\"actor\":\"visitor-8\"}"
        ]
      },
      "partB": {
        "ask": "The aquarium needs useful incident evidence while limiting damage if its log store is read. Which operational design best supports that need?",
        "options": [
          "Log full request credentials with restricted access and document their retention, treating complete replay data as necessary evidence for incident investigators.",
          "Log request bodies with password fields removed and document their retention, treating the remaining bearer tokens as useful evidence for incident investigators.",
          "Log necessary security context with restricted access and defined retention, treating credentials and reusable tokens as sensitive values to exclude from records.",
          "Log success events with restricted access and defined retention, treating failed authentication and denied authorization as client errors outside the investigation record."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `securityRecords` selects and serializes the events, which fields survive, and how this protects the log stream.",
        "keyPoints": [
          "`aquariumSecurityKinds` selects `login-failure`, `role-change`, and `access-denied`; `tank-read` is outside this stream.",
          "The helper constructs fresh records containing `event` and `actor` instead of copying input objects.",
          "`target` is included for `role-change`; `role`, `password`, and `token` are not copied.",
          "`JSON.stringify` creates structured lines; credential exclusion reduces disclosure if the log store is read."
        ],
        "modelAnswer": "First, `securityRecords` filters the input using `aquariumSecurityKinds`, leaving three events in their original order. It constructs fresh objects with `event` and `actor`, adding `target` for `role-change`. The helper does not copy `password`, `token`, or `role` into those objects. Finally, `JSON.stringify` serializes the selected records as structured lines, limiting credential disclosure through this security stream."
      }
    },
    {
      "id": "ws-threats-l3-s2-q01",
      "topicId": "ws-threats",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Bakery refund route; fixed verified-session claims, no HTTP server.\nimport assert from 'node:assert/strict';\nconst refund = { amount: 800, owner: 'baker-a' };\nconst request = { user: 'baker-b', role: 'clerk', amount: 800 };\nconst layers = [\n  { name: 'form', place: 'browser', pass: r => r.amount <= 100 },\n  { name: 'role', place: 'server', pass: r => r.role === 'manager' },\n  { name: 'owner', place: 'server', pass: r => r.user === refund.owner },\n  { name: 'amount', place: 'server', pass: r => r.amount <= refund.amount }\n];\n// Models independent route checks; excludes session verification and transport.\nfunction stoppedBy(r, removed) {\n  return layers.filter(x => x.place === 'server' && x.name !== removed)\n    .filter(x => !x.pass(r)).map(x => x.name).join(',') || 'none';\n}\nassert.equal(layers.length, 4);\nconsole.log('direct=' + stoppedBy(request, null));\nconsole.log('without-role=' + stoppedBy(request, 'role'));",
      "partA": {
        "ask": "A bakery sends the fixed refund request directly to its server. What does this print? Give both lines in order.",
        "accepted": [
          "direct=role,owner\nwithout-role=owner"
        ]
      },
      "partB": {
        "ask": "When reviewing the refund service as a whole, which statement best describes defence in depth?",
        "options": [
          "Repeating a browser validation routine in several components provides independent protection against a compromised browser session.",
          "Installing a network firewall lets the team move resource ownership decisions into the client rendering layer.",
          "Combining independent controls reduces reliance on a single safeguard and limits damage when one control fails.",
          "Requiring a stronger password makes transaction authorization redundant after the service has established a user session."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-https-l3-s2-q02",
      "topicId": "ws-https",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Theatre deployment review; inspect header prerequisites, not enrollment.\nimport { URL } from 'node:url';\nconst deployment = {\n  url: 'https://curtain.test/tickets',\n  hsts: 'max-age=31535999; includeSubDomains; preload'\n};\n// Supports one valid max-age and flag directives; no TLS or subdomain probing.\nfunction headerReview(d) {\n  const parts = d.hsts.toLowerCase().split(';').map(x => x.trim());\n  const age = Number(parts.find(x => x.startsWith('max-age=')).split('=')[1]);\n  const secure = new URL(d.url).protocol === 'https:';\n  const flags = parts.includes('includesubdomains') && parts.includes('preload');\n  return { headerPrerequisites: secure && age >= 31536000 && flags,\n    secondsShort: Math.max(0, 31536000 - age) };\n}\nconsole.log(JSON.stringify(headerReview(deployment)));",
      "partA": {
        "ask": "The theatre reviews `deployment` before requesting HSTS preloading. What exact single-line JSON does this print?",
        "accepted": [
          "{\"headerPrerequisites\":false,\"secondsShort\":1}"
        ]
      },
      "partB": {
        "ask": "Separately from the header review, why can an HTTP-to-HTTPS redirect leave a first-visit exposure?",
        "options": [
          "The initial HTTP request can be intercepted before the browser receives the redirect to the secure site.",
          "The redirect authenticates the original HTTP connection through the certificate presented by the destination HTTPS server.",
          "The browser encrypts the original HTTP request after it follows the redirect and validates the destination certificate.",
          "The redirect protects the original HTTP response by carrying its signature inside the destination secure response headers."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-xss-l3-s2-q03",
      "topicId": "ws-xss",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Museum label renderer; serialize markup without running a browser.\nimport assert from 'node:assert/strict';\nconst exhibit = { label: '<script>alert(1)</script> & bronze' };\n// HTML text encoding for five special characters; not a URL or JS encoder.\nfunction htmlText(value) {\n  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;',\n    '\"': '&quot;', \"'\": '&#x27;' };\n  return value.replace(/[&<>\"']/g, ch => entities[ch]);\n}\nfunction renderLabel(value, mode) {\n  const content = mode === 'text' ? htmlText(value) : value;\n  return '<p>' + content + '</p>';\n}\nassert.equal(typeof exhibit.label, 'string');\nconsole.log('text=' + renderLabel(exhibit.label, 'text'));\nconsole.log('raw=' + renderLabel(exhibit.label, 'raw'));",
      "partA": {
        "ask": "The museum compares serialized label markup. What does this print? Give both lines exactly; do not describe browser execution.",
        "accepted": [
          "text=<p>&lt;script&gt;alert(1)&lt;/script&gt; &amp; bronze</p>\nraw=<p><script>alert(1)</script> & bronze</p>"
        ]
      },
      "partB": {
        "ask": "A new museum editor must support untrusted author-supplied bold text and links. Which design best meets that need?",
        "options": [
          "Remove script tag spellings with a regular expression, then retain remaining author markup to support rich formatting.",
          "Trust markup submitted through the authenticated editor, then use an HttpOnly session cookie to protect rendered pages.",
          "Apply URL encoding to the submitted document, then decode it inside the page before displaying rich author content.",
          "Sanitize rich content with a maintained HTML sanitizer and restrict permitted link schemes before rendering the author markup."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `htmlText` and `renderLabel` produce the two strings and why the rendering context matters.",
        "keyPoints": [
          "`htmlText` replaces special characters in the original string in a single pass.",
          "The text path encodes angle brackets and the ampersand inside the fixed paragraph wrapper.",
          "The raw path preserves author-supplied markup; serialization does not execute a script.",
          "HTML text encoding is not sufficient for JavaScript or URL contexts."
        ],
        "modelAnswer": "`htmlText` replaces special characters with HTML entities in one pass. `renderLabel` uses that result for the text path, so the script tag becomes text inside the paragraph. The raw path inserts the original markup, which would be unsafe to render as trusted HTML. The program prints serialized markup and does not execute it. Other contexts, such as JavaScript and URLs, need their own protections."
      }
    },
    {
      "id": "ws-csp-l3-s2-q04",
      "topicId": "ws-csp",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Observatory dashboard; no browser fetches or violation delivery.\nimport { URL } from 'node:url';\nconst page = new URL('https://meridian.test/dashboard');\nconst headers = {\n  'Content-Security-Policy-Report-Only': \"connect-src 'self'\"\n};\nconst target = 'https://collector.test/metrics';\n// Supports connect-src 'self' and 'none' at HTTPS origins; no other directives.\nfunction inspectConnection(h, address) {\n  const result = { blocked: false, wouldReport: false };\n  for (const [name, policy] of Object.entries(h)) {\n    const denied = policy === \"connect-src 'none'\" ||\n      (policy === \"connect-src 'self'\" && new URL(address).origin !== page.origin);\n    if (name === 'Content-Security-Policy') result.blocked ||= denied;\n    if (name === 'Content-Security-Policy-Report-Only') result.wouldReport ||= denied;\n  }\n  return result;\n}\nconsole.log(JSON.stringify(inspectConnection(headers, target)));",
      "partA": {
        "ask": "An observatory intended to block connections to unapproved collectors. What single-line JSON does `inspectConnection` print? `wouldReport` means a policy violation, not confirmed report delivery.",
        "accepted": [
          "{\"blocked\":false,\"wouldReport\":true}"
        ]
      },
      "partB": {
        "ask": "The dashboard also interpolates untrusted labels into HTML. Which remediation addresses that underlying injection flaw?",
        "options": [
          "Encode submitted labels before storage and let page templates decode stored labels when generating the final HTML output.",
          "Render labels with context-appropriate output encoding and sanitize content when the feature deliberately permits safe rich HTML markup.",
          "Mark the dashboard session cookie as HttpOnly and let page templates retain the submitted markup for convenient content formatting.",
          "Check labels for script tag spellings during form submission and let accepted labels flow into the page template without encoding."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-csrf-l3-s2-q05",
      "topicId": "ws-csrf",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Florist embedded checkout; fixed HTTPS response and cookie metadata.\nimport assert from 'node:assert/strict';\nconst session = { sameSite: 'None', secure: false, httpOnly: true };\nconst attempt = { origin: 'https://partner-bouquet.test', method: 'POST' };\nconst trusted = new Set(['https://partner-bouquet.test']);\n// Models the None/Secure acceptance prerequisite, not cookie scope or privacy policy.\nfunction checkout(c, r) {\n  const stored = c.sameSite !== 'None' || c.secure;\n  const originOK = trusted.has(r.origin);\n  const result = !stored ? 'no-session' : !originOK ? 'origin-denied' : 'eligible';\n  return { stored, originOK, result };\n}\nassert.equal(attempt.method, 'POST');\nconsole.log(JSON.stringify(checkout(session, attempt)));",
      "partA": {
        "ask": "The florist receives the shown cookie over HTTPS and evaluates a later checkout attempt. What exact single-line JSON does the helper print?",
        "accepted": [
          "{\"stored\":false,\"originOK\":true,\"result\":\"no-session\"}"
        ]
      },
      "partB": {
        "ask": "For the florist’s cookie-authenticated forms, what property should a synchronizer CSRF token have?",
        "options": [
          "It should be a reusable account identifier so the server can associate submitted forms with the signed-in customer.",
          "It should be a session cookie value copied into a hidden field so browser scripts can recover the authentication credential.",
          "It should be unpredictable and session-bound, with the server checking the submitted value before allowing a state change.",
          "It should be a timestamp derived in the browser so the server can recognize forms created during the current login period."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-injection-l3-s2-q06",
      "topicId": "ws-injection",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Archive catalogue query builder; no database connection or SQL execution.\nimport assert from 'node:assert/strict';\nconst search = { title: \"' OR '1'='1\", branch: 'east' };\n// Serializes the actual query configuration; does not parse or simulate SQL.\nfunction catalogueQuery(input) {\n  return {\n    text: \"SELECT id FROM archive_books WHERE branch = $1 AND title = '\" +\n      input.title + \"'\",\n    values: [input.branch]\n  };\n}\nconst prepared = catalogueQuery(search);\nassert.equal(prepared.values.length, 1);\nconsole.log(JSON.stringify(prepared));",
      "partA": {
        "ask": "An archive search mixes a bound branch value with an interpolated title. What exact single-line JSON does this print? Preserve the SQL text and values array.",
        "accepted": [
          "{\"text\":\"SELECT id FROM archive_books WHERE branch = $1 AND title = '' OR '1'='1'\",\"values\":[\"east\"]}"
        ]
      },
      "partB": {
        "ask": "After binding the title safely, the team adds a user-selected sort column. Which implementation prevents a new structural injection flaw?",
        "options": [
          "Append the submitted column after removing quote characters, and keep the existing bound parameters for the search data values.",
          "Pass the requested column as another bound data value, and use that placeholder as the dynamic SQL identifier for sorting.",
          "Validate the requested column in the browser dropdown, and forward the selected field unchanged to the server query construction.",
          "Map the requested field to an approved SQL identifier and reject unsupported choices before constructing the final query text."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `catalogueQuery` builds `text` and `values`, where the flaw lies, and how to fix it.",
        "keyPoints": [
          "`input.branch` becomes a separate element of `values` for the `$1` placeholder.",
          "`input.title` is concatenated directly into the SQL text, including its quotes.",
          "Binding one value does not protect other interpolated values in the same query.",
          "Use a second value placeholder for the title and append it to `values`."
        ],
        "modelAnswer": "`catalogueQuery` puts the branch in `values` and refers to it through `$1`. It inserts the hostile title directly into `text`, so that input can change SQL syntax. The existing parameter does not protect the title portion. Replace the title interpolation with `$2` and pass the title as the second element of `values`. The snippet prints a query configuration without executing SQL."
      }
    },
    {
      "id": "ws-access-l3-s2-q07",
      "topicId": "ws-access",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Boat club route authorization; identity is already authenticated.\nimport assert from 'node:assert/strict';\nconst member = { id: 'sailor-a', role: 'member' };\nconst rules = new Map([\n  ['GET /moorings', ['member', 'harbourmaster']],\n  ['POST /moorings', ['harbourmaster']]\n]);\n// Models this service's fail-open route table; not a recommended access policy.\nfunction authorize(method, route, actor) {\n  const allowed = rules.get(method + ' ' + route);\n  return allowed ? allowed.includes(actor.role) : true;\n}\nconst routes = [['POST', '/moorings'], ['DELETE', '/moorings/42']];\nassert.equal(member.role, 'member');\nfor (const [method, route] of routes) {\n  console.log(method + ' ' + route + '=' + authorize(method, route, member));\n}",
      "partA": {
        "ask": "A boat club adds a deletion endpoint without updating `rules`. What does this print? Give both route decisions in order.",
        "accepted": [
          "POST /moorings=false\nDELETE /moorings/42=true"
        ]
      },
      "partB": {
        "ask": "Beyond route coverage, the deletion endpoint must stop members deleting another member’s mooring. Which change addresses that flaw?",
        "options": [
          "Authorize access against the requested mooring and the verified current member before executing the deletion in the authenticated server handler.",
          "Replace sequential mooring identifiers with random identifiers and let authenticated members delete records they can successfully locate.",
          "Remove other members’ deletion controls from the page and let the server trust requests originating from that rendered interface.",
          "Require a recent login before deletion and treat the authenticated session as sufficient proof of permission for the requested mooring."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-ssrf-l3-s2-q08",
      "topicId": "ws-ssrf",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Ceramic studio partner preview gate; classification without networking.\nimport { URL } from 'node:url';\nconst destinations = [\n  'https://kiln-feed.test/items',\n  'https://kiln-feed.test.untrusted.test/items',\n  'http://kiln-feed.test/items',\n  'ftp://kiln-feed.test/items'\n];\nconst allowed = new Set(['https://kiln-feed.test']);\n// Exact configured HTTPS origins; does not model DNS, redirects, or egress rules.\nfunction previewAllowed(value) {\n  const u = new URL(value);\n  return u.protocol === 'https:' && !u.username && !u.password && allowed.has(u.origin);\n}\nfor (const value of destinations) {\n  console.log(new URL(value).protocol + ' ' + new URL(value).hostname + '=' + previewAllowed(value));\n}",
      "partA": {
        "ask": "A ceramic studio permits previews from a configured partner. What does the origin gate print? Give all four lines in order.",
        "accepted": [
          "https: kiln-feed.test=true\nhttps: kiln-feed.test.untrusted.test=false\nhttp: kiln-feed.test=false\nftp: kiln-feed.test=false"
        ]
      },
      "partB": {
        "ask": "The preview client next adds redirect support. Which design best preserves the studio’s restricted destination requirement?",
        "options": [
          "Validate the first destination before requesting it, then rely on HTTPS certificates to authorize the destinations of later redirects.",
          "Allow the redirect chain after limiting its length, then inspect the final response to determine whether sensitive data was returned.",
          "Disable redirects or validate destinations at every redirect hop, and constrain resolved addresses with network egress controls.",
          "Follow redirects inside the network firewall, then treat a successfully established connection as proof of an approved destination host."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-uploads-l3-s2-q09",
      "topicId": "ws-uploads",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Costume shop artwork intake; metadata filter, no file writes.\nimport path from 'node:path';\nconst uploads = [\n  { name: 'cape.PNG', bytes: 1024, type: 'image/png' },\n  { name: 'mask.png.php', bytes: 1024, type: 'image/png' },\n  { name: 'pattern.png.', bytes: 1024, type: 'image/png' },\n  { name: 'backdrop.png', bytes: 4097, type: 'image/png' }\n];\n// Models this flawed filename substring filter; does not inspect content or execute uploads.\nfunction intake(file) {\n  const permitted = file.bytes <= 4096 && file.name.toLowerCase().includes('.png');\n  return { name: file.name, extension: path.posix.extname(file.name),\n    decision: permitted ? 'accept' : 'reject' };\n}\nfor (const file of uploads) console.log(JSON.stringify(intake(file)));",
      "partA": {
        "ask": "The costume shop trusts this metadata filter for artwork. What does `intake` print? Give the four single-line JSON objects in order.",
        "accepted": [
          "{\"name\":\"cape.PNG\",\"extension\":\".PNG\",\"decision\":\"accept\"}\n{\"name\":\"mask.png.php\",\"extension\":\".php\",\"decision\":\"accept\"}\n{\"name\":\"pattern.png.\",\"extension\":\".\",\"decision\":\"accept\"}\n{\"name\":\"backdrop.png\",\"extension\":\".png\",\"decision\":\"reject\"}"
        ]
      },
      "partB": {
        "ask": "Once filename validation is repaired, what storage design reduces the damage from a malicious upload that passes validation?",
        "options": [
          "Keep uploaded files beside server templates and retain author filenames so the application can locate and serve the submitted content.",
          "Store uploads outside the webroot with generated names, authenticated controlled retrieval, and execution disabled for the stored content.",
          "Keep uploads inside the public directory and use their supplied MIME metadata to select the server handler for serving submitted content.",
          "Store uploads under author-selected paths and require authentication before allowing the server to load content from those chosen locations."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `intake` reaches its decisions, why the filename check is flawed, and how to strengthen the intake process.",
        "keyPoints": [
          "`includes` accepts a `.png` substring rather than checking the final extension.",
          "`mask.png.php` has final extension `.php`; `pattern.png.` has final extension `.`.",
          "The size cap rejects `backdrop.png`, while client-supplied `type` is unused and untrusted.",
          "Use a normalized extension allow-list, content validation, size limits, and safe storage."
        ],
        "modelAnswer": "`intake` lowercases the filename and checks for a `.png` substring together with the size cap. This admits the double extension and trailing dot even though their final extensions differ from the permitted image extension. The larger image fails the size check, and `type` does not influence the result. Check a normalized final extension against an allow-list and validate actual image content rather than trusting supplied metadata. Store accepted content with generated names in a location that cannot execute it."
      }
    },
    {
      "id": "ws-credentials-l3-s2-q10",
      "topicId": "ws-credentials",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Planetarium account enrollment; fake candidate passwords, no persistence.\nimport assert from 'node:assert/strict';\nconst policy = { minLength: 12 };\nconst leaked = new Set(['fake_password_aaaaaaaa']);\nconst candidates = [\n  'Aa1!fake', 'fake_password_aaaaaaaa', 'fake_passphrase_bbbbbbbbbbbb'\n];\n// Models this app's ASCII length and local breached-list checks; no hashing or MFA.\nfunction enrollment(value) {\n  const faults = [];\n  if (value.length < policy.minLength) faults.push('short');\n  if (leaked.has(value)) faults.push('breached');\n  return faults.join('+') || 'pass';\n}\nassert.equal(policy.minLength, 12);\nconsole.log(candidates.map(enrollment).join(','));",
      "partA": {
        "ask": "The planetarium applies its stated enrollment policy to the three fake passwords. What exact single line does this print?",
        "accepted": [
          "short,breached,pass"
        ]
      },
      "partB": {
        "ask": "Even after improving enrollment checks, what measure directly reduces account takeover from credential stuffing?",
        "options": [
          "Combine MFA with account login throttling and monitoring to reduce successful reuse of credentials stolen from other services.",
          "Require punctuation in passwords and treat compliant passwords as protection against reuse from other breached services.",
          "Raise the password length threshold and infer that accepted passwords could not appear in previously stolen credential collections.",
          "Return detailed login errors and use account existence feedback to help customers distinguish compromised credentials from invalid accounts."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-secrets-l3-s2-q11",
      "topicId": "ws-secrets",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Puppet theatre payment diagnostics; fake token, no external log transport.\nimport assert from 'node:assert/strict';\nconst failure = {\n  code: 'payment-declined', token: 'sk_test_aaaaaaaaaaaaaaaa',\n  trace: { authorization: 'Bearer sk_test_bbbbbbbbbbbbbbbb' }\n};\n// Shallow masking for this flat token field; nested objects remain unchanged.\nfunction diagnostic(event) {\n  const copy = { ...event };\n  if (copy.token) copy.token = '...' + copy.token.slice(-4);\n  return JSON.stringify(copy);\n}\nassert.equal(failure.code, 'payment-declined');\nconsole.log(diagnostic(failure));",
      "partA": {
        "ask": "A puppet theatre believes `diagnostic` removes sensitive values from its payment failure log. What exact single-line JSON does it print?",
        "accepted": [
          "{\"code\":\"payment-declined\",\"token\":\"...aaaa\",\"trace\":{\"authorization\":\"Bearer sk_test_bbbbbbbbbbbbbbbb\"}}"
        ]
      },
      "partB": {
        "ask": "If an active credential has already reached retained production logs, which response best contains the resulting exposure?",
        "options": [
          "Delete the visible event from the search index, then keep the credential active while the team checks future diagnostic output.",
          "Mask the field in the internal log viewer, then treat the retained raw event as adequately protected by the presentation change.",
          "Remove the diagnostic call from the next release, then preserve the existing credential to avoid changing the payment service configuration.",
          "Revoke and replace the exposed credential, investigate its use, and restrict or clean affected retained logs under the documented incident process."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-supply-l3-s2-q12",
      "topicId": "ws-supply",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Seed cooperative release audit; supplied CVSS v3.1 scores, no advisory lookup.\nimport assert from 'node:assert/strict';\nconst findings = [\n  { package: 'seed-parser', score: 3.9 },\n  { package: 'sprout-cache', score: 4.0 },\n  { package: 'root-view', score: 6.9 },\n  { package: 'leaf-router', score: 7.0 },\n  { package: 'stem-codec', score: 9.0 },\n  { package: 'soil-utils', score: 0.0 }\n];\n// Valid one-decimal scores in [0,10]; maps severity, not exploitability or business risk.\nfunction severity(score) {\n  return score === 0 ? 'none' : score < 4 ? 'low' : score < 7 ? 'medium' :\n    score < 9 ? 'high' : 'critical';\n}\nconst counts = { none: 0, low: 0, medium: 0, high: 0, critical: 0 };\nfor (const finding of findings) counts[severity(finding.score)]++;\nconst gate = counts.high + counts.critical > 0 ? 'hold' : 'ship';\nassert.equal(findings.length, 6);\nconsole.log(JSON.stringify(counts));\nconsole.log('release=' + gate);",
      "partA": {
        "ask": "A seed cooperative counts advisory severities and applies its release gate. What does this print? Give the JSON counts followed by the release line.",
        "accepted": [
          "{\"none\":1,\"low\":1,\"medium\":2,\"high\":1,\"critical\":1}\nrelease=hold"
        ]
      },
      "partB": {
        "ask": "Separately from advisory severity, what does a package lockfile’s integrity hash establish during dependency verification?",
        "options": [
          "It establishes that the package publisher completed a security review before releasing the dependency version recorded in the lockfile.",
          "It checks that downloaded package bytes match the recorded digest, without proving the matched package is safe to execute.",
          "It establishes that the dependency contains no known vulnerabilities when its installed contents match the recorded package digest value.",
          "It confirms that installed lifecycle scripts cannot access deployment credentials when the dependency archive matches its recorded digest value."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `severity`, `counts`, and `gate` produce the result, and what that result cannot establish.",
        "keyPoints": [
          "CVSS v3.1 bands put 3.9 in low, 4.0 and 6.9 in medium, 7.0 in high, and 9.0 in critical.",
          "A score of 0.0 increments `none`; six findings produce counts of 1, 1, 2, 1, 1.",
          "`gate` holds the release because the high and critical counts sum to two.",
          "Severity alone does not establish reachability, exploitability in this deployment, or overall risk."
        ],
        "modelAnswer": "`severity` maps the supplied scores to the CVSS v3.1 qualitative bands. The loop increments `counts`, including two medium findings and one finding in each other band. `gate` becomes `hold` because the high and critical counts sum to two. These are supplied advisory scores rather than results of a package scan. The bands do not establish whether vulnerable code is reachable in this deployment or determine its overall business risk."
      }
    },
    {
      "id": "ws-dos-l3-s2-q13",
      "topicId": "ws-dos",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Aquarium reservation limiter; single account, one worker, virtual milliseconds.\nimport assert from 'node:assert/strict';\nconst limit = 2;\nconst windowMs = 1000;\nconst arrivals = [0, 200, 999, 1000, 1001, 1200];\nlet admitted = [];\n// Accepted-request sliding window (now-windowMs, now]; no shared replica state.\nfunction admit(now) {\n  admitted = admitted.filter(t => t > now - windowMs);\n  if (admitted.length >= limit) return false;\n  admitted.push(now);\n  return true;\n}\nassert.equal(arrivals[0], 0);\nconst decisions = arrivals.map(t => admit(t) ? 'allow' : 'deny');\nconsole.log(decisions.join(','));\nconsole.log('accepted=' + decisions.filter(x => x === 'allow').length);",
      "partA": {
        "ask": "An aquarium limits one account’s reservations using the stated sliding window. What does this print? Give the decision line and count line in order.",
        "accepted": [
          "allow,allow,deny,allow,deny,allow\naccepted=4"
        ]
      },
      "partB": {
        "ask": "The aquarium deploys this process-local limiter unchanged to four workers. What flaw should a production review identify?",
        "options": [
          "The load balancer distributes traffic evenly enough that independent worker counters preserve the intended account-wide limit without coordination.",
          "The account session cookie carries the request count between workers, so process-local counters receive the account’s recent admissions history.",
          "Separate worker counters can admit more aggregate requests than intended; use coordinated shared state for the intended account-wide limit.",
          "The HTTPS connection binds the account to a worker, so transport encryption supplies the coordination needed for a shared admission limit."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-logging-l3-s2-q14",
      "topicId": "ws-logging",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Violin rental security event serializer; fixed time, no log transport.\nimport assert from 'node:assert/strict';\nconst event = {\n  at: '2026-01-20T10:00:00Z', actor: 'renter-a', action: 'rental-denied',\n  resource: 'violin-42', token: 'sk_test_cccccccccccccccc',\n  note: 'front desk\\nmanual retry'\n};\n// Allow-listed scalar event fields; JSON encoding, not a general-purpose redactor.\nfunction logEntry(e, detailed) {\n  const out = { at: e.at, actor: e.actor, action: e.action, resource: e.resource };\n  if (detailed) out.note = e.note;\n  return JSON.stringify(out);\n}\nassert.equal(typeof event.note, 'string');\nconsole.log(logEntry(event, false));\nconsole.log(logEntry(event, true));",
      "partA": {
        "ask": "A violin rental desk compares standard and detailed event output. What does this print? Give both JSON lines; preserve the escaped newline inside the second JSON string.",
        "accepted": [
          "{\"at\":\"2026-01-20T10:00:00Z\",\"actor\":\"renter-a\",\"action\":\"rental-denied\",\"resource\":\"violin-42\"}\n{\"at\":\"2026-01-20T10:00:00Z\",\"actor\":\"renter-a\",\"action\":\"rental-denied\",\"resource\":\"violin-42\",\"note\":\"front desk\\nmanual retry\"}"
        ]
      },
      "partB": {
        "ask": "The desk needs to investigate authorization failures over time. Which logging design best supports that requirement?",
        "options": [
          "Record stable actor and resource references with outcomes and request correlation identifiers, then restrict investigator access and define retention.",
          "Record complete request headers and session credentials with outcomes, then rely on the log viewer to mask sensitive details during investigations.",
          "Record successful rental changes and page visits as the primary evidence, then infer authorization failures from gaps between completed customer transactions.",
          "Record aggregate daily error totals without actor or resource references, then use those summaries as the primary evidence for individual incident investigations."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-testing-l3-s2-q15",
      "topicId": "ws-testing",
      "set": 2,
      "environment": "node",
      "code": "// .mjs: Orchard delivery release checklist; no scanners run.\nimport assert from 'node:assert/strict';\nconst pullRequest = {\n  title: 'Orchard delivery address update',\n  evidence: ['unit', 'sast', 'sast', 'dependency']\n};\nconst required = ['unit', 'sast', 'dependency', 'dast'];\n// Models the flawed count-based gate; labels are claims, not verified tool results.\nfunction checklist(pr) {\n  const matches = pr.evidence.filter(label => required.includes(label));\n  const missing = required.filter(label => !pr.evidence.includes(label));\n  return { matched: matches.length, ready: matches.length >= required.length, missing };\n}\nassert.equal(required.length, 4);\nconsole.log(JSON.stringify(checklist(pullRequest)));",
      "partA": {
        "ask": "An orchard delivery pull request repeats one evidence label. What exact single-line JSON does the flawed `checklist` gate print?",
        "accepted": [
          "{\"matched\":4,\"ready\":true,\"missing\":[\"dast\"]}"
        ]
      },
      "partB": {
        "ask": "Beyond correcting the count comparison, which release-control change addresses the weakness of trusting claimed evidence in a pull request?",
        "options": [
          "Accept screenshots of local scanner summaries attached by the contributor, and let the release owner approve the current revision from those submitted images.",
          "Run scanners in a contributor-editable job with supplied status labels, and accept the posted summaries as evidence that required security checks have passed.",
          "Treat a reviewer signature on the pull request description as proof of successful tool execution, and approve releases from the signed description text.",
          "Require protected CI jobs to publish authenticated results tied to the reviewed revision, then verify successful checks before permitting a release."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `checklist` handles duplicate evidence, why its decision is flawed, and how to repair the release gate.",
        "keyPoints": [
          "`matches` retains duplicate recognized labels, so the repeated `sast` contributes twice.",
          "`matched` is four and `ready` is true even though `missing` contains `dast`.",
          "Require coverage of distinct required checks rather than a raw count of evidence labels.",
          "Verify successful tool results for the reviewed revision instead of trusting self-reported labels."
        ],
        "modelAnswer": "`checklist` filters recognized evidence labels without removing duplicates, so `sast` contributes twice. The four matches satisfy the count comparison and set `ready` to true. The separate coverage calculation still reports `dast` as missing. Require successful evidence for distinct required checks, for example by checking that `missing` is empty. A production gate should verify tool results for the reviewed revision rather than trust labels in a pull request."
      }
    },
    {
      "id": "ws-sop-cors-l3-s3-q01",
      "topicId": "ws-sop-cors",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Orchard's export route relies on CORS instead of authorization.\nconst orchardHeaders = { 'Access-Control-Allow-Origin': 'https://orchard.test' };\nconst exportRequest = { origin: 'https://visitor.test', method: 'GET' };\n// Models a simple, credential-free cross-origin GET; no preflight or network.\nfunction inspectExport(client, request, headers) {\n  const reachedRoute = request.method === 'GET';\n  const allowed = headers['Access-Control-Allow-Origin'];\n  const readable = client !== 'browser' || allowed === '*' || allowed === request.origin;\n  return { reachedRoute, readable: reachedRoute && readable };\n}\nfor (const client of ['browser', 'node']) {\n  const result = inspectExport(client, exportRequest, orchardHeaders);\n  console.log(client + ': route=' + result.reachedRoute + ', read=' + result.readable);\n}",
      "partA": {
        "ask": "What does the Orchard export diagnostic print for the hostile origin in `exportRequest`? Give both lines exactly.",
        "accepted": [
          "browser: route=true, read=false\nnode: route=true, read=true"
        ]
      },
      "partB": {
        "ask": "The export route needs user permissions. Which control provides that protection?",
        "options": [
          "Restrict the browser origins listed in the response header.",
          "Check the caller identity and permission inside the server.",
          "Hide the export control from users with restricted accounts.",
          "Require the client to supply the expected application name."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-https-l3-s3-q02",
      "topicId": "ws-https",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Harbor's deployment review checks an HTTPS response header.\nconst harborHeader = 'max-age=15552000; includeSubDomains; preload';\n// Supports well-formed, unique directives; checks header criteria, not submission readiness.\nfunction inspectPreload(header) {\n  const directives = new Map(header.split(';').map(item => {\n    const [name, value = ''] = item.trim().split('=');\n    return [name.toLowerCase(), value];\n  }));\n  const seconds = Number(directives.get('max-age'));\n  return { days: seconds / 86400, headerReady: seconds >= 31536000 &&\n    directives.has('includesubdomains') && directives.has('preload') };\n}\nconst review = inspectPreload(harborHeader);\nconsole.log('days=' + review.days);\nconsole.log('headerReady=' + review.headerReady);",
      "partA": {
        "ask": "What does Harbor’s `inspectPreload` review print? Give both lines exactly; `headerReady` concerns the header criteria alone.",
        "accepted": [
          "days=180\nheaderReady=false"
        ]
      },
      "partB": {
        "ask": "Before deploying a long HSTS policy, what should Harbor verify about its subdomains?",
        "options": [
          "Confirm their cookies use matching expiration dates across sites.",
          "Confirm their DNS records share a common address across services.",
          "Confirm their pages include matching frame restrictions across sites.",
          "Confirm their services support HTTPS with valid certificates across hosts."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-xss-l3-s3-q03",
      "topicId": "ws-xss",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Linen's message preview deliberately supports plain text.\nconst linenMessage = '<script>alert(\"sample\")</script> & \\'hello\\'';\nconst linenTemplate = { before: '<p title=\"', middle: '\">', after: '</p>' };\n// Encodes HTML text and quoted attribute values; not JavaScript, CSS, or URLs.\nfunction encodeLinen(value) {\n  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;',\n    '\"': '&quot;', \"'\": '&#x27;' };\n  return value.replace(/[&<>\"']/g, char => entities[char]);\n}\nfunction previewMessage(value) {\n  const safe = encodeLinen(value);\n  return linenTemplate.before + safe + linenTemplate.middle + safe + linenTemplate.after;\n}\nconsole.log(previewMessage(linenMessage));",
      "partA": {
        "ask": "What single HTML line does Linen’s `previewMessage` print? Include the complete element and entity spellings.",
        "accepted": [
          "<p title=\"&lt;script&gt;alert(&quot;sample&quot;)&lt;/script&gt; &amp; &#x27;hello&#x27;\">&lt;script&gt;alert(&quot;sample&quot;)&lt;/script&gt; &amp; &#x27;hello&#x27;</p>"
        ]
      },
      "partB": {
        "ask": "Linen later needs user-authored formatted HTML. Which rendering design fits that requirement?",
        "options": [
          "Use a maintained HTML sanitizer with an element policy.",
          "Strip script tags from submitted HTML with a regular expression.",
          "Save the HTML after checking it for suspicious keyword matches.",
          "Render the HTML inside containers with predefined display classes."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `previewMessage` handles `linenMessage`, and what must change if formatted HTML becomes a requirement.",
        "keyPoints": [
          "`encodeLinen` replaces five HTML-sensitive characters.",
          "`safe` is inserted into text and a double-quoted attribute.",
          "The helper does not encode JavaScript, CSS, or URL contexts.",
          "Formatted HTML requires a maintained sanitizer and an explicit policy."
        ],
        "modelAnswer": "`encodeLinen` replaces the sensitive characters in `linenMessage` with HTML entities. `previewMessage` inserts that result into a double-quoted attribute and the paragraph text. A browser displays the script markup as text in this construction. If formatted HTML becomes necessary, use a maintained HTML sanitizer with a narrow element and attribute policy."
      }
    },
    {
      "id": "ws-csp-l3-s3-q04",
      "topicId": "ws-csp",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Atlas accidentally omitted a connection-specific restriction.\nconst atlasOrigin = 'https://atlas.test';\nconst atlasPolicy = \"default-src 'self' https://metrics.atlas.test; script-src 'self'\";\n// Fix: add a dedicated connect-src restriction for the intended API destinations.\nconst atlasTargets = ['/api/map', 'https://metrics.atlas.test/ingest', 'https://outside.test/ingest'];\n// Models one policy: unique directives, HTTPS origins and 'self'; no paths or redirects.\nfunction permitsConnection(policy, target) {\n  const directives = new Map(policy.split(';').map(item => {\n    const [name, ...sources] = item.trim().split(/\\s+/);\n    return [name, sources];\n  }));\n  const sources = directives.get('connect-src') ?? directives.get('default-src');\n  if (!sources) return true;\n  const origin = new URL(target, atlasOrigin).origin;\n  return sources.some(source => source === \"'self'\" ? origin === atlasOrigin : source === origin);\n}\nfor (const target of atlasTargets) console.log(permitsConnection(atlasPolicy, target));",
      "partA": {
        "ask": "What does Atlas’s `permitsConnection` helper print for `atlasTargets`, in order? Give three boolean lines.",
        "accepted": [
          "true\ntrue\nfalse"
        ]
      },
      "partB": {
        "ask": "Atlas also wants CSP telemetry before enforcing a tighter policy. Which rollout fits?",
        "options": [
          "Put the proposed policy directives in a response header named `Report-To`.",
          "Send the proposed policy through the browser console during a staging test.",
          "Enable report-only CSP and collect violation reports at a configured HTTPS endpoint.",
          "Add a reporting destination to the request headers sent by application clients."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-csrf-l3-s3-q05",
      "topicId": "ws-csrf",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Ballet's cross-site booking widget uses a session cookie.\nconst balletCookie = { sameSite: 'None', secure: false, httpOnly: true };\nconst balletPost = { origin: 'https://widget.ballet.test', expected: 'https://book.ballet.test' };\n// Models None-cookie acceptance over HTTPS and exact Origin checks; no cookie jar.\nfunction inspectBooking(cookie, request) {\n  const stored = cookie.sameSite !== 'None' || cookie.secure;\n  const originAccepted = request.origin === request.expected;\n  return { stored, originAccepted, authorized: stored && originAccepted };\n}\nconst booking = inspectBooking(balletCookie, balletPost);\nconsole.log('stored=' + booking.stored);\nconsole.log('originAccepted=' + booking.originAccepted);\nconsole.log('authorized=' + booking.authorized);",
      "partA": {
        "ask": "What three lines does Ballet’s `inspectBooking` print? Treat `authorized` as this diagnostic’s combined gate, not a complete authorization system.",
        "accepted": [
          "stored=false\noriginAccepted=false\nauthorized=false"
        ]
      },
      "partB": {
        "ask": "If Ballet adds synchronizer CSRF tokens to session-authenticated forms, how should it validate them?",
        "options": [
          "Check the token format against the application’s public naming scheme.",
          "Check the token length against the length of the account identifier.",
          "Compare the submitted token with its value in the user session.",
          "Check the token prefix against a value embedded in the static bundle."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-headers-l3-s3-q06",
      "topicId": "ws-headers",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Comet serves an uploaded note as a classic script resource.\nconst cometUpload = { path: '/notes/preview', body: 'alert(\"sample\")' };\nconst cometHeaders = { 'Content-Type': 'text/plain; charset=utf-8',\n  'X-Content-Type-Options': 'nosniff' };\n// Models nosniff for the three MIME types used below; not other browser execution gates.\nfunction inspectScript(headers) {\n  const mime = headers['Content-Type'].split(';')[0].trim().toLowerCase();\n  const noSniff = headers['X-Content-Type-Options'] === 'nosniff';\n  const javascript = ['text/javascript', 'application/javascript'].includes(mime);\n  return noSniff && !javascript ? 'blocked-by-nosniff' : 'not-blocked-by-this-check';\n}\nconst fixedType = { ...cometHeaders, 'Content-Type': 'text/javascript' };\nconsole.log(cometUpload.path + ': ' + inspectScript(cometHeaders));\nconsole.log(cometUpload.path + ': ' + inspectScript(fixedType));",
      "partA": {
        "ask": "What does Comet’s `inspectScript` diagnostic print? Give both lines; this helper tests one browser gate.",
        "accepted": [
          "/notes/preview: blocked-by-nosniff\n/notes/preview: not-blocked-by-this-check"
        ]
      },
      "partB": {
        "ask": "Comet accepts untrusted uploads. Which delivery design reduces stored-XSS risk?",
        "options": [
          "Serve uploads from a separate origin with a restrictive content delivery policy.",
          "Require short cache lifetimes before displaying uploads on the application origin.",
          "Compress upload responses before allowing preview access from application pages.",
          "Normalize file names before storing uploads alongside trusted application assets."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what `inspectScript` checks and why `fixedType` is not a safe upload fix.",
        "keyPoints": [
          "`mime` removes the content-type parameters.",
          "`nosniff` blocks this script request with `text/plain`.",
          "`fixedType` passes this MIME check without making the body trusted.",
          "Untrusted uploads need isolated delivery and suitable content restrictions."
        ],
        "modelAnswer": "`inspectScript` extracts the MIME type and checks whether `nosniff` is enabled. The original response is blocked for a script destination because it declares plain text. `fixedType` changes the declaration to a JavaScript MIME type, so it passes this particular check. That change does not make the uploaded content trustworthy; isolated upload delivery and restrictive content handling are still needed."
      }
    },
    {
      "id": "ws-injection-l3-s3-q07",
      "topicId": "ws-injection",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Quarry's inventory search binds values and maps sort identifiers.\nconst quarryRequest = { name: \"' OR '1'='1\", sort: 'name DESC, secret' };\nconst quarryColumns = new Map([['name', 'item_name'], ['price', 'unit_price']]);\n// Builds PostgreSQL-style text and values; does not execute SQL or model a driver.\nfunction inventoryQuery(request) {\n  const column = quarryColumns.get(request.sort) ?? 'item_id';\n  return { text: 'SELECT item_id FROM inventory WHERE item_name = $1 ORDER BY ' + column,\n    values: [request.name] };\n}\nconst query = inventoryQuery(quarryRequest);\nconsole.log(query.text);\nconsole.log(JSON.stringify(query.values));",
      "partA": {
        "ask": "What does Quarry’s `inventoryQuery` print for `quarryRequest`? Give the SQL text followed by the JSON values array.",
        "accepted": [
          "SELECT item_id FROM inventory WHERE item_name = $1 ORDER BY item_id\n[\"' OR '1'='1\"]"
        ]
      },
      "partB": {
        "ask": "Quarry also reviews its database account. Which privilege policy limits damage after an application compromise?",
        "options": [
          "Grant schema ownership to the runtime role for routine query execution.",
          "Grant administrative access to the runtime role for connection management.",
          "Grant the runtime role the permissions inherited from the migration role.",
          "Grant the runtime role permissions needed for its application tasks."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-access-l3-s3-q08",
      "topicId": "ws-access",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Mosaic checks ownership, but a shared profile update helper spreads input.\nconst mosaicRecord = { id: 'tile-7', ownerId: 'artist-2', title: 'Blue', role: 'member' };\nconst mosaicBody = { title: 'Amber', role: 'admin' };\n// Models application object updates after an owner check; no persistence or authentication.\nfunction updateTile(actorId, record, body) {\n  if (actorId !== record.ownerId) return { status: 403, role: record.role };\n  const updated = { ...record, ...body };\n  return { status: 200, role: updated.role };\n}\nfor (const actor of ['artist-9', 'artist-2']) {\n  const result = updateTile(actor, mosaicRecord, mosaicBody);\n  console.log(actor + ': ' + result.status + ' ' + result.role);\n}",
      "partA": {
        "ask": "What does Mosaic’s `updateTile` print for the two actors? Give both lines, including status and role.",
        "accepted": [
          "artist-9: 403 member\nartist-2: 200 admin"
        ]
      },
      "partB": {
        "ask": "Mosaic’s update review flags a mass-assignment flaw. Which change addresses that flaw?",
        "options": [
          "Reject incoming updates whose JSON object contains duplicate field names.",
          "Build the update from permitted fields such as the input `title`.",
          "Require the browser form to include the current profile role.",
          "Check the request content type before spreading the profile body."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-ssrf-l3-s3-q09",
      "topicId": "ws-ssrf",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Finch evaluates fixed DNS answers for a webhook destination.\nimport { BlockList, isIP } from 'node:net';\nconst finchHost = 'hooks.finch.test';\nconst finchAnswers = ['192.0.2.40', '10.3.4.5'];\nconst finchBlocked = new BlockList();\nfinchBlocked.addSubnet('10.0.0.0', 8, 'ipv4');\nfinchBlocked.addSubnet('127.0.0.0', 8, 'ipv4');\nfinchBlocked.addSubnet('169.254.0.0', 16, 'ipv4');\n// Supports IPv4 and these three blocked ranges; not a full public-IP or DNS check.\nfunction inspectAnswers(answers) {\n  return answers.length > 0 && answers.every(ip =>\n    isIP(ip) === 4 && !finchBlocked.check(ip, 'ipv4')) ? 'candidate' : 'reject';\n}\nconsole.log(finchHost + ': ' + inspectAnswers(finchAnswers));\nconsole.log('first-answer-only: ' + inspectAnswers(finchAnswers.slice(0, 1)));",
      "partA": {
        "ask": "What two lines does Finch’s `inspectAnswers` print? `candidate` means passing the limited configured ranges, not approval to connect.",
        "accepted": [
          "hooks.finch.test: reject\nfirst-answer-only: candidate"
        ]
      },
      "partB": {
        "ask": "Finch needs webhooks for a fixed partner catalog. Which destination design is preferable?",
        "options": [
          "Use approved partner IDs with restricted server-side outbound connection handling.",
          "Use customer-supplied URLs with a block-list of known sensitive hostnames.",
          "Use customer-supplied URLs with a length limit on the complete address.",
          "Use customer-supplied URLs with an audit entry recording the requested address."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `inspectAnswers` evaluates `finchAnswers` and what a real webhook sender must add.",
        "keyPoints": [
          "`BlockList` contains the three configured IPv4 subnets.",
          "The second answer is in `10.0.0.0/8`, so the combined check rejects.",
          "The documentation-range first answer is a candidate under this limited policy.",
          "Production validation must cover address families, redirects, and the actual connection destination."
        ],
        "modelAnswer": "`inspectAnswers` requires a nonempty list of IPv4 addresses outside the configured blocked subnets. The second member of `finchAnswers` belongs to the blocked private range, so the full list is rejected. Testing the first member alone returns a candidate because this limited policy does not block that documentation address. A production sender needs a complete destination policy, checks for redirects, and connection handling that cannot switch to an unvalidated address."
      }
    },
    {
      "id": "ws-credentials-l3-s3-q10",
      "topicId": "ws-credentials",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Nimbus has a login response that reveals whether an account exists.\nconst nimbusUsers = new Map([['reader@nimbus.test', 'pw_test_AAAAAAAA']]);\nconst nimbusGuess = 'pw_test_BBBBBBBB';\n// Compares response status and body for fixed invalid logins; no timing or password hashing.\nfunction loginReply(email, guess) {\n  if (!nimbusUsers.has(email)) return { status: 404, body: 'unknown account' };\n  if (nimbusUsers.get(email) !== guess) return { status: 401, body: 'invalid password' };\n  return { status: 200, body: 'welcome' };\n}\n// Fix: return a common failure status/body and avoid account-dependent timing differences.\nconst known = loginReply('reader@nimbus.test', nimbusGuess);\nconst absent = loginReply('missing@nimbus.test', nimbusGuess);\nconsole.log(known.status + ':' + known.body);\nconsole.log(absent.status + ':' + absent.body);\nconsole.log('enumerable=' + (JSON.stringify(known) !== JSON.stringify(absent)));",
      "partA": {
        "ask": "What does Nimbus’s login diagnostic print? Give all three lines.",
        "accepted": [
          "401:invalid password\n404:unknown account\nenumerable=true"
        ]
      },
      "partB": {
        "ask": "Nimbus also faces credential stuffing with reused passwords. Which additional control directly reduces that risk?",
        "options": [
          "Require a longer password while retaining password-based sign-in.",
          "Require a password hint before accepting password-based sign-in.",
          "Require phishing-resistant MFA with checks for suspicious sign-ins.",
          "Require a changed login URL before accepting password-based sign-in."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-secrets-l3-s3-q11",
      "topicId": "ws-secrets",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Prism previews credential labels for an operator dashboard.\nconst prismCredentials = [\n  { label: 'publish', token: 'sk_test_AAAAAAAA' },\n  { label: 'retired', token: 'FAKE' },\n  { label: 'rotate', token: 'sk_test_BBBBCCCC' }\n];\n// Masks whole short strings and exposes four trailing characters of longer strings.\n// This formatting policy is not a secret detector or a guarantee against disclosure.\nfunction maskedCredential(token) {\n  return token.length <= 4 ? '[redacted]' : '***' + token.slice(-4);\n}\nfor (const credential of prismCredentials) {\n  console.log(credential.label + '=' + maskedCredential(credential.token));\n}",
      "partA": {
        "ask": "What does Prism’s `maskedCredential` print for the three entries? Give all three lines.",
        "accepted": [
          "publish=***AAAA\nretired=[redacted]\nrotate=***CCCC"
        ]
      },
      "partB": {
        "ask": "Prism discovers a committed live key. Which incident response addresses its exposure?",
        "options": [
          "Remove the key from the latest source file and retain its validity.",
          "Revoke the key, issue a replacement, and investigate its recorded use.",
          "Rename the configuration field and preserve the existing credential value.",
          "Restrict the next code review and postpone the credential replacement."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-supply-l3-s3-q12",
      "topicId": "ws-supply",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Cedar's CI review compares exact direct-dependency versions.\nconst cedarManifest = { dependencies: { 'cedar-parser': '2.4.0' } };\nconst cedarLock = { packages: { 'node_modules/cedar-parser': { version: '2.3.0' } } };\n// Models one exact dependency with an available replacement; not resolution or lifecycle scripts.\nfunction installPlan(command, manifest, lock) {\n  const wanted = manifest.dependencies['cedar-parser'];\n  const locked = lock.packages['node_modules/cedar-parser'].version;\n  if (wanted === locked) return 'reuse-lock';\n  return command === 'ci' ? 'fail-mismatch' : 'update-lock-to-' + wanted;\n}\nfor (const command of ['ci', 'install']) {\n  console.log(command + ': ' + installPlan(command, cedarManifest, cedarLock));\n}",
      "partA": {
        "ask": "What does Cedar’s `installPlan` print for the mismatched dependency? Give both lines.",
        "accepted": [
          "ci: fail-mismatch\ninstall: update-lock-to-2.4.0"
        ]
      },
      "partB": {
        "ask": "After fixing the mismatch, Cedar wants to review lockfile changes for supply-chain risk. What should reviewers inspect?",
        "options": [
          "Accept familiar package names as evidence of the updated dependency tree’s safety.",
          "Treat a clean installation as evidence that updated packages have safe behavior.",
          "Approve upward version changes because higher releases indicate greater safety.",
          "Inspect dependency changes, package origins, and lifecycle scripts before approval."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `installPlan` reaches its two results, and what this model cannot establish about security.",
        "keyPoints": [
          "The exact manifest version differs from the locked version.",
          "`ci` fails this mismatch instead of updating the lockfile.",
          "`install` can update the lock when the requested package is available.",
          "Lockfile consistency does not establish package trustworthiness."
        ],
        "modelAnswer": "`installPlan` compares the exact manifest version with the locked direct-dependency version. They differ, so the modeled `ci` run fails rather than rewriting the lockfile. The modeled `install` run updates to the requested version, assuming it is available. A consistent lockfile improves reproducibility but does not establish that dependencies or their lifecycle scripts are safe."
      }
    },
    {
      "id": "ws-logging-l3-s3-q13",
      "topicId": "ws-logging",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Ember emits a structured password-reset audit event.\nconst emberEvent = { event: 'reset-requested', accountId: 'member-8',\n  requestId: 'req-ember-4', password: 'pw_test_CCCCCCCC', token: 'sk_test_DDDDDDDD',\n  details: { authorization: 'Bearer sk_test_EEEEEEEE' } };\nconst emberFields = ['event', 'accountId', 'requestId'];\n// Selects this event's approved top-level fields; no recursive redaction or free-text scanning.\nfunction safeAudit(event) {\n  return Object.fromEntries(emberFields.filter(key => Object.hasOwn(event, key))\n    .map(key => [key, event[key]]));\n}\nconst emberLog = safeAudit(emberEvent);\nconsole.log(JSON.stringify(emberLog));\nconsole.log('fields=' + Object.keys(emberLog).length);",
      "partA": {
        "ask": "What does Ember’s `safeAudit` print? Give the compact JSON line followed by the field-count line.",
        "accepted": [
          "{\"event\":\"reset-requested\",\"accountId\":\"member-8\",\"requestId\":\"req-ember-4\"}\nfields=3"
        ]
      },
      "partB": {
        "ask": "Ember needs dependable security audit storage. Which storage design best supports incident investigation?",
        "options": [
          "Keep records in browser storage with a button that exports recent entries.",
          "Keep records in a shared document that application users can update freely.",
          "Use restricted centralized log storage with retention and integrity controls.",
          "Send records to a public endpoint with access details included in messages."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-testing-l3-s3-q14",
      "topicId": "ws-testing",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Kestrel's release gate uses an incorrect critical threshold.\nconst kestrelFindings = [{ id: 'K-11', score: 8.9 }, { id: 'K-12', score: 9.0 }];\n// Maps valid, one-decimal CVSS v3.1 scores; does not calculate vectors or exploit likelihood.\nfunction cvssBand(score) {\n  if (score === 0) return 'none';\n  if (score < 4) return 'low';\n  if (score < 7) return 'medium';\n  if (score < 9) return 'high';\n  return 'critical';\n}\nfunction releaseDecision(finding) {\n  return finding.score > 9 ? 'block' : 'ship';\n}\nfor (const finding of kestrelFindings) {\n  console.log(finding.id + ': ' + cvssBand(finding.score) + '/' + releaseDecision(finding));\n}",
      "partA": {
        "ask": "What does Kestrel’s release diagnostic print? Give both lines, including the band and gate decision.",
        "accepted": [
          "K-11: high/ship\nK-12: critical/ship"
        ]
      },
      "partB": {
        "ask": "Kestrel wants a regression check for the gate’s boundary bug. Which testing approach fits?",
        "options": [
          "Assert gate decisions at the critical boundary and adjacent valid scores.",
          "Compare finding counts between releases without asserting individual gate outcomes.",
          "Test the highest score and infer neighboring behavior from the same branch.",
          "Snapshot the formatted labels without asserting release decisions for their scores."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-links-l3-s3-q15",
      "topicId": "ws-links",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Wren validates return destinations after a successful login.\nconst wrenBase = 'https://wren.test/sign-in';\nconst wrenAllowed = new Set(['https://wren.test', 'https://tickets.wren.test']);\nconst wrenTargets = ['/passes', '//unlisted.test/claim',\n  'https://tickets.wren.test:443/receipt', 'https://tickets.wren.test@unlisted.test/claim'];\n// Resolves WHATWG URLs and compares exact HTTPS origins; no network or redirect following.\nfunction redirectVerdict(target) {\n  try {\n    const url = new URL(target, wrenBase);\n    return url.protocol === 'https:' && !url.username && !url.password &&\n      wrenAllowed.has(url.origin) ? 'allow' : 'deny';\n  } catch { return 'deny'; }\n}\nfor (const target of wrenTargets) console.log(redirectVerdict(target));",
      "partA": {
        "ask": "What does Wren’s `redirectVerdict` print for `wrenTargets` in order? Give four verdict lines.",
        "accepted": [
          "allow\ndeny\nallow\ndeny"
        ]
      },
      "partB": {
        "ask": "Wren also loads a fixed script from a partner CDN. What does Subresource Integrity add?",
        "options": [
          "It binds script access to the identity recorded by the CDN server.",
          "It checks fetched script bytes against the declared cryptographic digest value.",
          "It gives a fetched script restricted permissions within the page context.",
          "It refreshes a script’s digest when the CDN publishes a newer version."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `redirectVerdict` handles the four targets and what remains to check if a destination redirects again.",
        "keyPoints": [
          "The root-relative target resolves to the base origin.",
          "A network-path reference uses its own host.",
          "The default HTTPS port normalizes; the userinfo-looking target has an unapproved host.",
          "A later redirect needs its own destination validation."
        ],
        "modelAnswer": "`redirectVerdict` resolves the relative path against `wrenBase`, producing an approved origin. The network-path reference selects an unapproved host and is denied. The explicit default HTTPS port normalizes to an approved origin, while the last target contains user information and an unapproved host. The helper does not follow redirects, so a later destination requires separate validation."
      }
    }
  ],
};
