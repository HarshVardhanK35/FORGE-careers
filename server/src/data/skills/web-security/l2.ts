// Web security, level 2 (intermediate): 3 sets of 18 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const WEB_SECURITY_LEVEL_2: QuestionBank = {
  skillId: "web-security",
  level: 2,
  questions: [
    {
      "id": "ws-threats-l2-s1-q01",
      "topicId": "ws-threats",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst bakeryJobs = ['readMenu', 'recordSale', 'readMenu'];\nconst grants = { readMenu: 'SELECT menu', recordSale: 'INSERT sales', erase: 'DROP sales' };\nconst checks = [\n  { name: 'edge', blocks: true }, { name: 'role', blocks: true },\n  { name: 'database', blocks: true }, { name: 'format', blocks: false }\n];\n// Explicit operation-to-grant map and independent checks; no database or probability model.\nfunction review(jobs, removed) {\n  const needed = [...new Set(jobs.map(job => grants[job]))].sort();\n  const remaining = checks.filter(c => c.name !== removed && c.blocks).length;\n  return needed.join(' | ') + '\\nremaining=' + remaining;\n}\nconsole.log(review(bakeryJobs, 'role'));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "INSERT sales | SELECT menu\nremaining=2"
        ]
      },
      "partB": {
        "ask": "What does a trust boundary represent in a threat model?",
        "options": [
          "A division between features assigned to different product teams.",
          "A division between services sharing the same deployment schedule.",
          "A division where data crosses between different trust assumptions.",
          "A division where code changes between supported language platform versions."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `review` chooses permissions and counts the surviving layers, and why this design helps.",
        "keyPoints": [
          "`bakeryJobs` maps to grants and duplicate grants are removed.",
          "`DROP sales` is unnecessary for the listed operations.",
          "Removing `role` leaves two independent blocking checks."
        ],
        "modelAnswer": "`review` maps the bakery operations to grants and removes the duplicate menu permission. It sorts the remaining grants, so the account needs permission to insert sales and select the menu. The unused `erase` operation contributes no grant. Removing `role` leaves `edge` and `database` blocking the request, illustrating how separate protections can survive a failed layer."
      }
    },
    {
      "id": "ws-sop-cors-l2-s1-q02",
      "topicId": "ws-sop-cors",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst trusted = new Set(['https://tickets.test']);\nconst origins = ['https://tickets.test', 'http://tickets.test', 'https://tickets.test:8443'];\n// Exact serialized origins; credentialed CORS response check, not a server access control.\nfunction readable(origin, headers, credentials) {\n  return credentials ? headers.acao === origin && headers.acac === 'true' :\n    headers.acao === origin || headers.acao === '*';\n}\nfunction audit(list) {\n  return list.filter(origin => readable(origin, { acao: origin, acac: 'true' }, true) && !trusted.has(origin));\n}\nconsole.log(audit(origins).join(','));\nconsole.log('wildcard=' + readable(origins[0], { acao: '*', acac: 'true' }, true));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "http://tickets.test,https://tickets.test:8443\nwildcard=false"
        ]
      },
      "partB": {
        "ask": "What is the main purpose of the same-origin policy?",
        "options": [
          "It limits scripts from reading data across different origins.",
          "It limits remote clients sending traffic to protected servers.",
          "It validates user permissions before servers return account details.",
          "It encrypts browser traffic when scripts contact external servers."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-https-l2-s1-q03",
      "topicId": "ws-https",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst cookie = { secure: true };\nconst visits = ['http://orchard.test/checkout?item=pear', 'https://orchard.test/checkout?item=pear'];\n// Secure transport gate only; cookie domain, path, expiry and SameSite are assumed eligible.\nfunction sent(c, address) {\n  return !c.secure || new URL(address).protocol === 'https:';\n}\n// Fixed canonical host; 308 is the site's permanent, method-preserving redirect choice.\nfunction upgrade(address) {\n  const u = new URL(address);\n  return u.protocol === 'http:' ? '308 https://orchard.test' + u.pathname + u.search : 'no redirect';\n}\nfor (const address of visits) console.log(sent(cookie, address) + ' | ' + upgrade(address));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "false | 308 https://orchard.test/checkout?item=pear\ntrue | no redirect"
        ]
      },
      "partB": {
        "ask": "What protection does a correctly validated TLS connection provide?",
        "options": [
          "It checks application permissions through certificate verification in the connection.",
          "It removes hostile application input through encryption during the connection.",
          "It protects stored database data through certificate verification in the connection.",
          "It protects transmitted data and authenticates the remote server during the connection."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-xss-l2-s1-q04",
      "topicId": "ws-xss",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst museumFlows = [\n  ['input', 'database', 'server-html'], ['query', 'server-html'],\n  ['fragment', 'client-html']\n];\nconst exhibit = '<script>alert(1)</script>';\n// Disjoint textbook flows; stored/reflected describe persistence, DOM-based describes the sink.\nfunction kind(steps) {\n  if (steps.includes('client-html')) return 'DOM-based';\n  return steps.includes('database') ? 'stored' : 'reflected';\n}\n// Simulates serialization of this text child versus raw HTML; no browser or execution model.\nfunction render(text, raw) {\n  return raw ? text : text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\n}\nconsole.log(museumFlows.map(kind).join(','));\nconsole.log(render(exhibit, false));\nconsole.log(render(exhibit, true));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "stored,reflected,DOM-based\n&lt;script&gt;alert(1)&lt;/script&gt;\n<script>alert(1)</script>"
        ]
      },
      "partB": {
        "ask": "When a page needs user-authored rich HTML, which approach reduces XSS risk?",
        "options": [
          "Preserve submitted tags after checking the user has a registered account.",
          "Sanitize allowed markup with a maintained library before rendering HTML.",
          "Decode submitted entities after checking the text has a limited length.",
          "Remove script keywords with a custom replacement before storing HTML."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-csp-l2-s1-q05",
      "topicId": "ws-csp",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst policy = \"default-src *; script-src 'self' 'unsafe-inline' 'unsafe-eval'\";\n// Unique directives and plain source tokens only; audit findings are hardening advice.\nfunction parse(text) {\n  return Object.fromEntries(text.split(';').map(s => s.trim().split(/\\s+/)).map(([k, ...v]) => [k, v]));\n}\nfunction weaknesses(text) {\n  const p = parse(text), tokens = Object.values(p).flat();\n  return [\"'unsafe-inline'\", \"'unsafe-eval'\", '*'].filter(t => tokens.includes(t))\n    .concat(p['object-src'] ? [] : ['missing object-src']);\n}\n// Known violation: inline script, no nonce/hash; script-src falls back to default-src.\nfunction blocksInline(header, text) {\n  const p = parse(text), sources = p['script-src'] ?? p['default-src'];\n  const violates = !!sources && !sources.includes(\"'unsafe-inline'\");\n  return header.toLowerCase() === 'content-security-policy' && violates;\n}\nconsole.log(weaknesses(policy).join(','));\nfor (const h of ['Content-Security-Policy', 'Content-Security-Policy-Report-Only']) {\n  console.log(h + '=' + blocksInline(h, \"default-src 'none'; object-src 'none'\"));\n}",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "'unsafe-inline','unsafe-eval',*,missing object-src\nContent-Security-Policy=true\nContent-Security-Policy-Report-Only=false"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a nonce in a script policy?",
        "options": [
          "It encrypts script contents with a key included in the response header.",
          "It identifies a trusted host through a stable value shared across visits.",
          "It authorizes script elements with a fresh unpredictable response value.",
          "It verifies script authors through a version number assigned during publishing."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-csrf-l2-s1-q06",
      "topicId": "ws-csrf",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst sessionToken = 'csrf_test_aaaaaaaa';\nconst cafeForms = ['csrf_test_aaaaaaaa', '', 'csrf_test_bbbbbbbb'];\nconst requests = [\n  { name: 'pay', auth: 'cookie', changes: true },\n  { name: 'menu', auth: 'cookie', changes: false },\n  { name: 'api-pay', auth: 'bearer', changes: true }\n];\n// Fixed strings, session-bound synchronizer token; empty tokens fail, no token generation modeled.\nfunction valid(form, stored) {\n  return typeof form === 'string' && form.length > 0 && stored.length > 0 && form === stored;\n}\n// Exposure before CSRF defenses; bearer is explicitly attached, not stored in an ambient cookie.\nfunction exposed(r) { return r.auth === 'cookie' && r.changes; }\nconsole.log(cafeForms.map(t => valid(t, sessionToken)).join(','));\nconsole.log(requests.filter(exposed).map(r => r.name).join(','));\nconsole.log('empty-pair=' + valid('', ''));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "true,false,false\npay\nempty-pair=false"
        ]
      },
      "partB": {
        "ask": "Why is an XSS vulnerability relevant to a CSRF defense?",
        "options": [
          "Injected code can strengthen cookie isolation by supplying custom request metadata.",
          "Injected code can enable transport encryption by replacing application request headers.",
          "Injected code can replace server authorization by supplying an authenticated user identifier.",
          "Injected code can read page tokens and submit authenticated requests from the trusted page origin."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `valid` and `exposed` produce the output and how the token protects the cafe action.",
        "keyPoints": [
          "`valid` requires a nonempty match with `sessionToken`.",
          "`exposed` selects cookie authentication combined with a state change.",
          "`menu` is safe and `api-pay` uses an explicitly attached bearer header.",
          "The server must check the token before accepting the state change."
        ],
        "modelAnswer": "`valid` accepts the matching form token and rejects the blank and different values. It also rejects two empty strings rather than treating their equality as proof. `exposed` selects `pay` because its authentication is ambient and its action changes state. The safe `menu` request and explicitly authenticated `api-pay` request do not match this exposure model. A server-side check of the session-bound token makes a forged cross-site form insufficient to authorize the change."
      }
    },
    {
      "id": "ws-headers-l2-s1-q07",
      "topicId": "ws-headers",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst source = 'https://library.test/loans?member=7#tab';\nconst destination = 'https://catalog.test/search';\nconst headers = { 'x-FrAmE-oPtIoNs': 'DENY' };\n// Listed policies on HTTPS-to-HTTPS navigation; strips fragments; no redirects modeled.\nfunction referer(policy, from, to) {\n  const a = new URL(from), b = new URL(to);\n  a.hash = '';\n  if (policy === 'no-referrer') return '(none)';\n  if (policy === 'origin' || (policy === 'strict-origin-when-cross-origin' && a.origin !== b.origin)) {\n    return a.origin + '/';\n  }\n  return a.href;\n}\n// Single-valued ASCII header names; no duplicate-field merging modeled.\nfunction lookup(object, name) {\n  return Object.entries(object).find(([k]) => k.toLowerCase() === name.toLowerCase())?.[1];\n}\nfor (const p of ['unsafe-url', 'origin', 'no-referrer', 'strict-origin-when-cross-origin']) {\n  console.log(p + '=' + referer(p, source, destination));\n}\nconsole.log(lookup(headers, 'X-FRAME-OPTIONS'));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "unsafe-url=https://library.test/loans?member=7\norigin=https://library.test/\nno-referrer=(none)\nstrict-origin-when-cross-origin=https://library.test/\nDENY"
        ]
      },
      "partB": {
        "ask": "Which threat does a framing restriction primarily address?",
        "options": [
          "It reduces clickjacking attacks through deceptive page embedding.",
          "It reduces credential stuffing through repeated password submissions.",
          "It reduces injection through untrusted database query parameter values.",
          "It reduces impersonation through forged server transport certificates."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-links-l2-s1-q08",
      "topicId": "ws-links",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nimport { createHash } from 'node:crypto';\nconst html = '<a href=\"https://maple.test/map\" target=\"_blank\">Map</a>' +\n  '<a href=\"https://cedar.test/trail\" target=\"_blank\" rel=\"external noopener\">Trail</a>' +\n  '<a href=\"https://birch.test/guide\" target=\"_self\">Guide</a>';\n// Double-quoted markup lint, not an HTML parser; modern _blank already implies noopener.\nfunction missingRel(markup) {\n  return [...markup.matchAll(/<a\\b([^>]*)>/g)].flatMap(([, attrs]) => {\n    const get = name => attrs.match(new RegExp(name + '=\"([^\"]*)\"'))?.[1] ?? '';\n    return get('target') === '_blank' && !get('rel').split(/\\s+/).includes('noopener') ? [get('href')] : [];\n  });\n}\n// Single sha384 integrity value for same-origin bytes; no CORS/multiple-hash model.\nfunction loads(bytes, integrity) {\n  return integrity === 'sha384-' + createHash('sha384').update(bytes).digest('base64');\n}\nconst expected = 'sha384-' + createHash('sha384').update('/* map v1 */').digest('base64');\nconsole.log(missingRel(html).join(','));\nconsole.log('load=' + loads('/* map v2 */', expected));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "https://maple.test/map\nload=false"
        ]
      },
      "partB": {
        "ask": "What does subresource integrity establish about an external script?",
        "options": [
          "It establishes that the publisher has passed an independent security review.",
          "It establishes that the resource origin has a valid application login session.",
          "It establishes that fetched bytes match a digest selected by the page author.",
          "It establishes that the browser can trust the behavior of the downloaded code."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-injection-l2-s1-q09",
      "topicId": "ws-injection",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst label = 'monthly; report';\n// POSIX unquoted semicolon syntax as text; a shell-free argv avoids parsing it. No execution.\nfunction shellView(value) { return ['ledger-tool', value].join(' '); }\n// Toy SQL grammar: precisely SELECT name FROM ledger WHERE owner = ?; not a general SQL audit.\nfunction parameterized(q) {\n  return q.text === 'SELECT name FROM ledger WHERE owner = ?' &&\n    Array.isArray(q.values) && q.values.length === 1;\n}\nconst queries = [\n  { id: 'bound', text: 'SELECT name FROM ledger WHERE owner = ?', values: [\"' OR '1'='1\"] },\n  { id: 'joined', text: \"SELECT name FROM ledger WHERE owner = 'guest'\", values: [] },\n  { id: 'unbound', text: 'SELECT name FROM ledger WHERE owner = ?', values: [] }\n];\nconsole.log('shell=' + shellView(label));\nconsole.log('argv=' + JSON.stringify(['ledger-tool', label]));\nconsole.log('bound=' + queries.filter(parameterized).map(q => q.id).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "shell=ledger-tool monthly; report\nargv=[\"ledger-tool\",\"monthly; report\"]\nbound=bound"
        ]
      },
      "partB": {
        "ask": "Why should an application database account avoid schema-changing privileges?",
        "options": [
          "It makes interpolated queries equivalent to validated prepared statements at execution time.",
          "It reduces the damage possible through a compromised application database connection.",
          "It converts database error messages into harmless application validation responses.",
          "It prevents malformed input from reaching the application database query builder."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-access-l2-s1-q10",
      "topicId": "ws-access",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst member = { roles: ['reader', 'editor'] };\nconst route = { path: '/observatory/admin', roles: ['administrator'] };\n// Role intersection for this route; resource ownership remains a separate server-side check.\nfunction authorized(user, endpoint) {\n  return endpoint.roles.some(role => user.roles.includes(role));\n}\n// Counts a fixed hypothetical probe order, not expected brute-force effort or an actual attack.\nfunction tries(order, target) {\n  const index = order.indexOf(target);\n  return index < 0 ? 'not found' : String(index + 1);\n}\nconst sequential = ['201', '202', '203', '204'];\nconst opaque = ['obs-a7', 'obs-c2', 'obs-f9', 'obs-b4'];\nconsole.log('admin=' + authorized(member, route));\nconsole.log('sequential=' + tries(sequential, '203'));\nconsole.log('opaque=' + tries(opaque, 'obs-b4'));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "admin=false\nsequential=3\nopaque=4"
        ]
      },
      "partB": {
        "ask": "Which check prevents horizontal privilege escalation?",
        "options": [
          "Check user access to the requested object on the server.",
          "Check whether the interface hides links to other accounts.",
          "Check whether record identifiers use sufficiently long strings.",
          "Check whether users obtained the route from a valid bookmark."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-ssrf-l2-s1-q11",
      "topicId": "ws-ssrf",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst allowed = new Set(['https://weather.test', 'https://forecast.test']);\nconst chain = ['https://weather.test/start', 'https://forecast.test/next', 'https://forecast.test.evil.test/private'];\n// Exact approved origins and HTTP(S) schemes; no DNS/IP checks or actual fetches modeled.\nfunction schemeOK(address) { return ['http:', 'https:'].includes(new URL(address).protocol); }\nfunction firstRefusal(hops) {\n  for (let i = 0; i < hops.length; i++) {\n    if (!schemeOK(hops[i]) || !allowed.has(new URL(hops[i]).origin)) return i + 1;\n  }\n  return 'none';\n}\nconsole.log('refused-hop=' + firstRefusal(chain));\nconst samples = ['http://storm.test/a', 'https://storm.test/a', 'file:///tmp/weather', 'ftp://storm.test/a', 'gopher://storm.test/a'];\nconsole.log(samples.map(u => new URL(u).protocol + schemeOK(u)).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "refused-hop=3\nhttp:true,https:true,file:false,ftp:false,gopher:false"
        ]
      },
      "partB": {
        "ask": "Why should an outbound URL defense also validate resolved IP addresses?",
        "options": [
          "A host lookup can prove the destination applies the application authorization rules.",
          "A host lookup can encrypt request credentials before they cross a trust boundary.",
          "A host lookup can establish the destination serves content matching a supplied MIME type.",
          "A permitted hostname can resolve to a private network address that the service must avoid."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `firstRefusal` handles `chain`, how `schemeOK` is reused, and what extra defenses a real fetcher needs.",
        "keyPoints": [
          "`schemeOK` permits `http:` and `https:` but refuses the other listed schemes.",
          "`allowed` matches complete origins rather than hostname prefixes.",
          "The third hop is refused before following that redirect.",
          "Real fetching also needs address validation and network restrictions."
        ],
        "modelAnswer": "`firstRefusal` examines the redirect destinations in order and applies the scheme and origin checks at every hop. The first two origins belong to `allowed`, but the third host is a different origin and is refused. `schemeOK` separately accepts the two web schemes and rejects the three non-web schemes. A real fetcher must also validate resolved addresses, handle DNS changes safely, and restrict outbound network access."
      }
    },
    {
      "id": "ws-uploads-l2-s1-q12",
      "topicId": "ws-uploads",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nimport { extname } from 'node:path';\nconst allowed = new Set(['.png', '.jpg']);\nconst badgeFiles = [\n  { name: '../../staff.PNG', size: 1024 }, { name: 'logo.jpg', size: 1025 },\n  { name: 'portrait.jpg.exe', size: 10 }, { name: 'team.jpg', size: 1024 }\n];\n// Final extension and inclusive byte limit; content signatures and image decoding are not modeled.\nfunction eligible(file) {\n  return file.size <= 1024 && allowed.has(extname(file.name).toLowerCase());\n}\n// Fixed stand-in for a unique random storage ID; original path and basename are discarded.\nfunction stored(file) {\n  if (!eligible(file)) return 'refused';\n  return 'fake-fixed-7c2a' + extname(file.name).toLowerCase();\n}\nconsole.log(stored(badgeFiles[0]));\nconsole.log(badgeFiles.filter(f => !eligible(f)).map(f => f.name).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "fake-fixed-7c2a.png\nlogo.jpg,portrait.jpg.exe"
        ]
      },
      "partB": {
        "ask": "Why should an upload service distrust a client-supplied content type?",
        "options": [
          "The field is selected by trusted storage software and establishes safe browser execution.",
          "The field is controlled by the sender and does not prove the actual file contents.",
          "The field is calculated from encryption metadata and establishes file ownership.",
          "The field is derived from the filename and proves the absence of active content."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-dos-l2-s1-q13",
      "topicId": "ws-dos",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst kilnLabels = ['aaa', 'aaaaaaa', 'bb'];\n// Reject long strings before a safe linear regex; no vulnerable regex is executed.\nfunction validate(text) {\n  if (text.length > 6) return 'length-refused';\n  return /^a+$/.test(text) ? 'match' : 'no-match';\n}\n// One client, sorted millisecond times; accepted requests in (now-window, now] count.\nfunction passes(times, limit, window) {\n  let recent = [], count = 0;\n  for (const now of times) {\n    recent = recent.filter(t => t > now - window);\n    if (recent.length < limit) { recent.push(now); count++; }\n  }\n  return count;\n}\nconsole.log(kilnLabels.map(validate).join(','));\nconsole.log('admitted=' + passes([0, 100, 200, 1000, 1001, 1100], 2, 1000));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "match,length-refused,no-match\nadmitted=4"
        ]
      },
      "partB": {
        "ask": "Why can a per-process rate limiter be insufficient behind a load balancer?",
        "options": [
          "Independent instances strengthen the shared limit by dividing the allowed request count.",
          "Independent instances identify authenticated users by comparing their transport certificates.",
          "Independent instances can admit extra requests without using a coordinated shared counter.",
          "Independent instances shorten request execution by validating the input content together."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-credentials-l2-s1-q14",
      "topicId": "ws-credentials",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst now = Date.parse('2030-01-01T12:00:00Z');\nconst tokens = [\n  { id: 'reset_test_aaaa', used: false, expires: now + 1 },\n  { id: 'reset_test_bbbb', used: false, expires: now },\n  { id: 'reset_test_cccc', used: true, expires: now + 5000 }\n];\n// Token already looked up securely; expiry is exclusive, used status takes precedence.\nfunction status(record) {\n  return record.used ? 'used' : record.expires <= now ? 'expired' : 'valid';\n}\nconst leaked = new Set(['fakepass_aaaaaaaaaaaa']);\n// Local MFA-enabled policy: >=12 Unicode code points and absent from a sample blocklist.\nfunction passwordOK(value) { return [...value].length >= 12 && !leaked.has(value); }\nconsole.log(tokens.map(status).join(','));\nconsole.log(['fakepass_aaaa', 'Fake!2', 'fakepass_aaaaaaaaaaaa'].map(passwordOK).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "valid,expired,used\ntrue,false,false"
        ]
      },
      "partB": {
        "ask": "Which approach helps resist credential stuffing?",
        "options": [
          "Combine MFA with monitoring and rate limits on login attempts.",
          "Require password punctuation and expose detailed account lookup errors.",
          "Use password length rules and retain successful passwords in logs.",
          "Rename the login endpoint and extend existing session lifetimes."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-secrets-l2-s1-q15",
      "topicId": "ws-secrets",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst fakeKey = 'sk_test_aaaaaaaaaaaaaaaa';\nconst commits = [\n  { id: 'stone-1', snapshot: 'KEY=' + fakeKey },\n  { id: 'stone-2', snapshot: 'KEY=use-secret-store' }\n];\n// Retained linear snapshots; no history rewrite, forks, reflogs or remote copies modeled.\nfunction retained(history, value) { return history.some(c => c.snapshot.includes(value)); }\nconst playbook = ['revoke', 'replace', 'check logs', 'clean history'];\n// Site playbook order, not a universal incident timeline; inspection may proceed in parallel.\nfunction order(steps) { return [...steps].sort((a, b) => playbook.indexOf(a) - playbook.indexOf(b)); }\nconsole.log('latest=' + commits.at(-1).snapshot.includes(fakeKey));\nconsole.log('history=' + retained(commits, fakeKey));\nconsole.log(order(['clean history', 'replace', 'revoke', 'check logs']).join(' -> '));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "latest=false\nhistory=true\nrevoke -> replace -> check logs -> clean history"
        ]
      },
      "partB": {
        "ask": "What advantage does a dedicated secret store offer over committed configuration?",
        "options": [
          "It makes credentials safe to include in application error messages when debugging.",
          "It supports controlled retrieval, rotation, and auditing apart from source history.",
          "It makes application credentials public so developers can inspect deployment changes.",
          "It supports rebuilding credentials from repository tags after a deployment rollback."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-supply-l2-s1-q16",
      "topicId": "ws-supply",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst manifests = {\n  'loom-view': { scripts: { postinstall: 'node setup.cjs', test: 'node tests.cjs' } },\n  'loom-colors': { scripts: { test: 'node checks.cjs' } },\n  'loom-native': { scripts: { preinstall: 'node verify.cjs' } }\n};\n// Registry packages, scripts enabled; explicit install hooks only, no prepare or binding.gyp.\nfunction installHooks(packages) {\n  return Object.entries(packages).filter(([, p]) =>\n    ['preinstall', 'install', 'postinstall'].some(h => typeof p.scripts?.[h] === 'string')\n  ).map(([name]) => name);\n}\n// Valid fixed CVSS v3.1 scores; qualitative bands, not vulnerability reachability.\nfunction band(score) {\n  return score === 0 ? 'none' : score < 4 ? 'low' : score < 7 ? 'medium' : score < 9 ? 'high' : 'critical';\n}\nconst advisories = [0, 3.9, 4.0, 6.9, 7.0, 8.9, 9.0];\nconst counts = { none: 0, low: 0, medium: 0, high: 0, critical: 0 };\nfor (const score of advisories) counts[band(score)]++;\nconsole.log(installHooks(manifests).join(','));\nconsole.log(JSON.stringify(counts));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "loom-view,loom-native\n{\"none\":1,\"low\":1,\"medium\":2,\"high\":2,\"critical\":1}"
        ]
      },
      "partB": {
        "ask": "What does a dependency lockfile contribute to supply chain security?",
        "options": [
          "It verifies package authors through manual review of the downloaded source files.",
          "It approves dependency behavior through static inspection of the bundled install scripts.",
          "It removes vulnerable package releases through continuous analysis of advisory databases.",
          "It records resolved versions and integrity metadata for consistent dependency installation."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `installHooks` selects packages, how `band` builds `counts`, and what this audit cannot prove.",
        "keyPoints": [
          "`installHooks` selects explicit install lifecycle hooks, not `test` scripts.",
          "`band` uses the CVSS v3.1 threshold boundaries.",
          "`counts` includes zero scores in `none` and counts two medium and high scores.",
          "An install hook or a severity band alone does not prove exploitability."
        ],
        "modelAnswer": "`installHooks` examines the three install lifecycle hook names and selects the view and native packages. A standalone `test` script does not qualify in this model. `band` assigns the seven scores to the CVSS ranges, then the loop increments the corresponding counters. A hook indicates code that needs review, while severity describes an advisory rather than proving that this application can be exploited."
      }
    },
    {
      "id": "ws-logging-l2-s1-q17",
      "topicId": "ws-logging",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst workflow = ['detect', 'contain', 'eradicate', 'recover', 'review'];\nconst shuffled = ['recover', 'review', 'contain', 'detect', 'eradicate'];\nconst arenaEvents = [\n  { id: 'e1', type: 'login-failure' }, { id: 'e2', type: 'theme-change' },\n  { id: 'e3', type: 'access-denied' }, { id: 'e4', type: 'login-success' },\n  { id: 'e5', type: 'privilege-change' }\n];\n// Fixed response playbook with prior preparation; real incidents can revisit stages.\nfunction responseOrder(steps) {\n  return [...steps].sort((a, b) => workflow.indexOf(a) - workflow.indexOf(b));\n}\n// Security-event selection for this service; log metadata, not passwords or session tokens.\nfunction mustLog(event) {\n  return ['login-failure', 'login-success', 'access-denied', 'privilege-change'].includes(event.type);\n}\nconsole.log(responseOrder(shuffled).join(' -> '));\nconsole.log(arenaEvents.filter(mustLog).map(e => e.id).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "detect -> contain -> eradicate -> recover -> review\ne1,e3,e4,e5"
        ]
      },
      "partB": {
        "ask": "How should an application handle untrusted text included in security logs?",
        "options": [
          "Store raw message delimiters so analysts can reproduce the submitted text layout.",
          "Use submitted event names so clients can define trusted security event categories.",
          "Encode delimiters and keep security event fields structured to resist log injection.",
          "Include submitted session cookies so analysts can replay authenticated user requests."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-testing-l2-s1-q18",
      "topicId": "ws-testing",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — run with Node 22 or later.\nconst routes = [\n  { path: '/garden/login', public: true, middleware: [] },\n  { path: '/garden/orders', public: false, middleware: ['authn', 'owner'] },\n  { path: '/garden/export', public: false, middleware: ['rateLimit'] },\n  { path: '/garden/admin', public: false, middleware: ['adminRole'] }\n];\n// Explicit route metadata, no inherited middleware; a role label does not imply authentication.\nfunction missingAuth(table) {\n  return table.filter(r => !r.public && !r.middleware.includes('authn')).map(r => r.path);\n}\nconst activities = [\n  { name: 'source-taint-scan', input: 'source' },\n  { name: 'staging-http-probe', input: 'running-app' },\n  { name: 'syntax-rule-scan', input: 'source' }\n];\n// These activities use source analysis or running HTTP tests; excludes SCA and IAST.\nfunction classify(activity) { return activity.input === 'source' ? 'SAST' : 'DAST'; }\nconsole.log(missingAuth(routes).join(','));\nconsole.log(activities.map(a => a.name + '=' + classify(a)).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "/garden/export,/garden/admin\nsource-taint-scan=SAST,staging-http-probe=DAST,syntax-rule-scan=SAST"
        ]
      },
      "partB": {
        "ask": "Why should security regression tests include denied requests?",
        "options": [
          "They verify that forbidden actions remain blocked as application functionality evolves.",
          "They demonstrate that hidden interface controls provide server authorization enforcement.",
          "They establish that successful authentication grants access to unrelated account records.",
          "They confirm that vulnerability scans can replace route-specific authorization checks."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-threats-l2-s2-q01",
      "topicId": "ws-threats",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst order = { signedIn: true, owner: false, tokenValid: false };\nconst checks = [\n  { name: 'button', side: 'browser', passes: r => r.owner },\n  { name: 'session', side: 'server', passes: r => r.signedIn },\n  { name: 'ownership', side: 'server', passes: r => r.owner },\n  { name: 'csrf', side: 'server', passes: r => r.tokenValid }\n];\n// Bakery policy: count independent failing checks; no real middleware execution.\nfunction blockers(request, removed, direct) {\n  return checks.filter(c => c.name !== removed)\n    .filter(c => !direct || c.side === 'server')\n    .filter(c => !c.passes(request)).map(c => c.name);\n}\nconst remaining = blockers(order, 'ownership', true);\nconsole.log(remaining.length + ':' + remaining.join(','));\nconsole.log(blockers(order, 'csrf', true).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "1:csrf\nownership"
        ]
      },
      "partB": {
        "ask": "Why does threat modeling mark a boundary between the bakery browser and server?",
        "options": [
          "It makes browser validation evidence that callers own an order record.",
          "It establishes encrypted transport for requests entering the application.",
          "It identifies where untrusted data crosses into trusted components.",
          "It assigns account permissions from the location of visible controls."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `blockers` processes the direct request and why the two results differ.",
        "keyPoints": [
          "A direct request excludes the browser-side `button` check.",
          "`session` passes because `signedIn` is true.",
          "Removing `ownership` leaves `csrf` as one blocker.",
          "Removing `csrf` leaves `ownership` blocking the request."
        ],
        "modelAnswer": "`blockers` first removes the named check and excludes browser checks for a direct request. The `session` check passes, so it is absent from the result. Removing `ownership` leaves the failed `csrf` check, producing one blocker. Removing `csrf` instead leaves the failed `ownership` check. Server enforcement therefore survives bypassing the interface."
      }
    },
    {
      "id": "ws-sop-cors-l2-s2-q02",
      "topicId": "ws-sop-cors",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst headers = { 'Access-Control-Allow-Origin': '*',\n  'Access-Control-Allow-Credentials': 'true' };\n// Ticket desk: simple credentialed cross-origin GET; no preflight or server rejection.\nfunction visit(client, credentials) {\n  const wildcard = headers['Access-Control-Allow-Origin'] === '*';\n  const invalid = credentials && wildcard;\n  return { reached: true, readable: client !== 'browser' || !invalid };\n}\nfor (const client of ['browser', 'node']) {\n  const r = visit(client, true);\n  console.log(client + ':' + r.reached + ':' + r.readable);\n}\nconsole.log('invalid:' + (headers['Access-Control-Allow-Origin'] === '*' &&\n  headers['Access-Control-Allow-Credentials'] === 'true'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "browser:true:false\nnode:true:true\ninvalid:true"
        ]
      },
      "partB": {
        "ask": "Which server control protects the ticket desk from unauthorized non-browser callers?",
        "options": [
          "Validate caller identity and permissions at the route before returning protected data.",
          "Configure a restrictive cross-origin response header to authenticate command-line callers.",
          "Require the browser origin header as proof of the requesting account identity.",
          "Hide the route address in the interface to stop direct calls by other clients."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-https-l2-s2-q03",
      "topicId": "ws-https",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst incoming = 'http://archive.test/catalog?page=2';\nconst candidates = [\n  'max-age=31536000; includeSubDomains',\n  'max-age=31536000; includeSubDomains; preload',\n  'max-age=86400; includeSubDomains; preload'\n];\n// Archive redirect: fixed host, default ports; preload HEADER eligibility, not admission.\nfunction redirect(raw) {\n  const u = new URL(raw);\n  u.protocol = 'https:';\n  return '308 ' + u.href;\n}\n// Unique well-formed directives; HTTPS delivery and other submission checks assumed.\nfunction headerEligible(line) {\n  const d = Object.fromEntries(line.split(';').map(s => s.trim().toLowerCase().split('=')));\n  return Number(d['max-age']) >= 31536000 &&\n    Object.hasOwn(d, 'includesubdomains') && Object.hasOwn(d, 'preload');\n}\nconsole.log(redirect(incoming));\nconsole.log(candidates.map(headerEligible).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "308 https://archive.test/catalog?page=2\nfalse,true,false"
        ]
      },
      "partB": {
        "ask": "What does a valid TLS certificate let the archive client verify?",
        "options": [
          "The application checks ownership before returning private archive records to the client.",
          "The downloaded archive content has passed a security review for unsafe scripts.",
          "The server retains encrypted copies of archive records in its local database.",
          "The peer controls the certified hostname through a trusted certificate verification chain."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-xss-l2-s2-q04",
      "topicId": "ws-xss",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst review = '<script>alert(1)</script>';\nconst caption = \"gallery's new print\";\n// Gallery: React-style text escaping and raw insertion, not a full renderer or sanitizer.\nfunction htmlText(value) {\n  const replacements = { '&': '&amp;', '<': '&lt;', '>': '&gt;',\n    '\"': '&quot;', \"'\": '&#x27;' };\n  return value.replace(/[&<>\"']/g, c => replacements[c]);\n}\n// Unsafe context demos are printed strings, never evaluated or sent to a browser.\nfunction context(value, kind) {\n  if (kind === 'text') return '<p>' + htmlText(value) + '</p>';\n  if (kind === 'javascript') return \"const caption = '\" + value + \"';\";\n  return '<div data-caption=' + value + '></div>';\n}\nconsole.log('child:' + htmlText(review));\nconsole.log('raw:' + review);\nfor (const kind of ['text', 'javascript', 'unquoted-attribute']) {\n  console.log(context(caption, kind));\n}",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "child:&lt;script&gt;alert(1)&lt;/script&gt;\nraw:<script>alert(1)</script>\n<p>gallery&#x27;s new print</p>\nconst caption = 'gallery's new print';\n<div data-caption=gallery's new print></div>"
        ]
      },
      "partB": {
        "ask": "How should a gallery link built from an untrusted address be protected?",
        "options": [
          "Rely on text escaping to make the address a safe navigation destination.",
          "Validate the destination scheme and host before assigning the link address.",
          "Remove script tag markup before placing the address in the link attribute.",
          "Apply a password complexity rule before accepting the address as link data."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-csp-l2-s2-q05",
      "topicId": "ws-csp",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst page = 'https://observatory.test';\nconst policy = \"default-src 'none'; connect-src 'self' https://data.observatory.test\";\nconst urls = ['https://observatory.test/api', 'https://data.observatory.test/stars',\n  'https://observatory.test:8443/api', 'https://other-observatory.test/api'];\n// Observatory: self and exact HTTPS origins, no wildcards, paths or redirects.\nfunction permitted(raw, text) {\n  const directives = Object.fromEntries(text.split(';').map(s => {\n    const [name, ...values] = s.trim().split(/\\s+/); return [name, values];\n  }));\n  const sources = directives['connect-src'] ?? directives['default-src'];\n  if (!sources) return true;\n  return sources.some(s => s === \"'self'\" ? new URL(raw).origin === page :\n    s !== \"'none'\" && new URL(raw).origin === s);\n}\n// Reports a violation decision; delivery of a report is not simulated.\nfunction decision(raw, mode) {\n  if (permitted(raw, policy)) return 'allow';\n  return mode === 'enforce' ? 'block' : 'would-report';\n}\nfor (const mode of ['enforce', 'report-only']) {\n  console.log(mode + ':' + urls.map(u => decision(u, mode)).join(','));\n}",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "enforce:allow,allow,block,block\nreport-only:allow,allow,would-report,would-report"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a nonce in a script policy at the observatory?",
        "options": [
          "It encrypts script contents before the browser transfers them across the network.",
          "It authorizes script elements bearing an unpredictable value generated for that response.",
          "It authenticates the user session before a script sends an application request.",
          "It verifies dependency provenance by comparing script bytes against a published digest."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-csrf-l2-s2-q06",
      "topicId": "ws-csrf",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst requests = [\n  { name: 'reserve', auth: 'cookie', changes: true },\n  { name: 'schedule', auth: 'cookie', changes: false },\n  { name: 'cancel', auth: 'bearer', changes: true }\n];\n// Theater: ambient cookies, safe read-only GET; bearer must be explicitly supplied.\n// No XSS, token theft, browser SameSite sending rules, or existing CSRF defenses.\nfunction exposed(r) { return r.auth === 'cookie' && r.changes; }\n// Isolates the SameSite=None + Secure requirement on an otherwise valid cookie.\nfunction cookieAccepted(line) {\n  const attrs = line.split(';').slice(1).map(x => x.trim().toLowerCase());\n  return !attrs.includes('samesite=none') || attrs.includes('secure');\n}\nconsole.log(requests.map(r => r.name + ':' + exposed(r)).join(','));\nconsole.log(cookieAccepted('seat=sk_test_aaaa; SameSite=None'));\nconsole.log(cookieAccepted('seat=sk_test_bbbb; SameSite=None; Secure'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "reserve:true,schedule:false,cancel:false\nfalse\ntrue"
        ]
      },
      "partB": {
        "ask": "Which property makes a synchronizer token useful for the theater application?",
        "options": [
          "It stores the account password in a hidden form field for backend comparison.",
          "It identifies trusted requests through a stable value shared across theater accounts.",
          "It encrypts the requested seat number before placing that number in the form.",
          "It provides an unpredictable value tied to the session and securely validated on submission."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `exposed` and `cookieAccepted` reach their results and what defense the theater needs.",
        "keyPoints": [
          "`reserve` combines ambient cookie authentication with a state change.",
          "`schedule` is safe and `cancel` requires an explicit bearer header.",
          "`SameSite=None` without `Secure` fails the cookie requirement.",
          "Validate a session-bound CSRF token for cookie-authenticated state changes."
        ],
        "modelAnswer": "`exposed` marks `reserve` because a browser can attach its cookie to a state-changing request. It leaves `schedule` and `cancel` unmarked because one is read-only and the other needs an explicit bearer header. `cookieAccepted` rejects the first cookie because `SameSite=None` lacks `Secure`, while the second meets that requirement. The theater should validate a session-bound CSRF token for cookie-authenticated changes."
      }
    },
    {
      "id": "ws-headers-l2-s2-q07",
      "topicId": "ws-headers",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst headers = { 'x-FrAmE-oPtIoNs': 'DENY',\n  'content-type': 'text/plain', 'X-Content-Type-Options': 'nosniff' };\n// Museum: unique HTTP field names; lookup is case-insensitive.\nfunction header(object, name) {\n  const key = Object.keys(object).find(k => k.toLowerCase() === name.toLowerCase());\n  return key === undefined ? undefined : object[key];\n}\n// Classic script: models nosniff MIME blocking, not execution without that header.\nfunction scriptVerdict(object) {\n  const mime = header(object, 'Content-Type').split(';')[0].trim().toLowerCase();\n  const guarded = header(object, 'X-Content-Type-Options')?.toLowerCase() === 'nosniff';\n  return guarded && mime === 'text/plain' ? 'blocked' : 'not-blocked-by-this-check';\n}\nconsole.log(header(headers, 'X-FRAME-OPTIONS'));\nconsole.log(scriptVerdict(headers));\nconst without = { ...headers };\ndelete without['X-Content-Type-Options'];\nconsole.log(scriptVerdict(without));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "DENY\nblocked\nnot-blocked-by-this-check"
        ]
      },
      "partB": {
        "ask": "Which threat does preventing the museum page from being framed address?",
        "options": [
          "A visitor being tricked into clicking museum controls beneath a deceptive overlay.",
          "A database value changing the syntax of a backend query during record lookup.",
          "A forged server response replacing cached museum content at an intermediary proxy.",
          "A server fetching an internal resource after receiving an untrusted destination URL."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-links-l2-s2-q08",
      "topicId": "ws-links",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nimport { createHash } from 'node:crypto';\nconst page = 'https://harbor.test';\nconst scripts = [\n  'https://harbor.test/map.js', 'https://widgets.harbor.test/tide.js',\n  'https://charts-cdn.test/plot.js', 'https://harbor.test/labels.js'\n];\n// Harbor convention: exact hostname defines first party, not organizational ownership.\nfunction party(raw) {\n  return new URL(raw).hostname === new URL(page).hostname ? 'first' : 'third';\n}\n// One valid SHA-384 integrity value; successful fetch/CORS assumed, no other algorithms.\nfunction integrityMatches(body, expected) {\n  return 'sha384-' + createHash('sha384').update(body).digest('base64') === expected;\n}\nconst expected = 'sha384-' + createHash('sha384').update('/* approved harbor */').digest('base64');\nconsole.log('third:' + scripts.filter(s => party(s) === 'third').length);\nconsole.log('load:' + integrityMatches('/* changed harbor */', expected));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "third:2\nload:false"
        ]
      },
      "partB": {
        "ask": "What remains a risk when a harbor script matches its approved integrity hash?",
        "options": [
          "The integrity attribute gives the script a separate security origin from its page.",
          "The integrity attribute certifies that a reviewer has inspected the script behavior.",
          "Approved script code can access sensitive page data available to scripts in that context.",
          "Approved script code receives the restricted permissions of an isolated cross-origin frame."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-injection-l2-s2-q09",
      "topicId": "ws-injection",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst queries = [\n  { text: 'SELECT title FROM books WHERE shelf = $1', values: ['fiction'] },\n  { text: \"SELECT title FROM books WHERE shelf = 'fiction'\", values: [] },\n  { text: 'SELECT title FROM books WHERE shelf = $1 AND year = $2', values: [2020] }\n];\n// Library: known simple $n templates, contiguous placeholders; no SQL parsing or driver.\nfunction bound(q) {\n  const indexes = [...q.text.matchAll(/\\$(\\d+)/g)].map(m => Number(m[1]));\n  const unique = [...new Set(indexes)].sort((a, b) => a - b);\n  return unique.length > 0 && unique.length === q.values.length &&\n    unique.every((n, i) => n === i + 1);\n}\n// Identifier allow-list maps public names to fixed SQL identifiers.\nfunction sortColumn(input) {\n  const allowed = new Map([['title', 'book_title'], ['year', 'published_year']]);\n  return allowed.get(input) ?? 'reject';\n}\nconsole.log(queries.map(bound).join(','));\nconsole.log(['year', \"' OR '1'='1\", 'title'].map(sortColumn).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "true,false,false\npublished_year,reject,book_title"
        ]
      },
      "partB": {
        "ask": "Why should the library database account have limited privileges?",
        "options": [
          "A restricted account replaces the need to bind user-supplied values in query parameters.",
          "A restricted account turns untrusted column names into escaped database identifier values.",
          "A restricted account encrypts query results before they leave the database network connection.",
          "A restricted account reduces the damage possible if a backend application query is compromised."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-access-l2-s2-q10",
      "topicId": "ws-access",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst sequential = ['701', '702', '703', '704'];\nconst randomLooking = ['c7e1', '9ab2', '4fd8', 'e6c3'];\n// Clinic: count a fixed candidate order, not expected entropy or a live attack.\nfunction tries(candidates, target) {\n  const index = candidates.indexOf(target);\n  return index < 0 ? 'not-found' : index + 1;\n}\nconst rules = new Map([['/appointments', ['nurse', 'doctor']]]);\n// Missing clinic routes deny access; identity is assumed verified.\nfunction allowed(route, role) { return rules.get(route)?.includes(role) ?? false; }\nconsole.log('sequential:' + tries(sequential, '703'));\nconsole.log('random:' + tries(randomLooking, 'e6c3'));\nconsole.log('missing:' + allowed('/billing-export', 'doctor'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "sequential:3\nrandom:4\nmissing:false"
        ]
      },
      "partB": {
        "ask": "Which control prevents access to another patient record when its identifier is known?",
        "options": [
          "Use longer random identifiers so that requests with a known identifier require extra work.",
          "Verify the caller has permission for the requested record on the server.",
          "Hide record navigation controls when the current user lacks the relevant clinic role.",
          "Require a record identifier in the request body rather than in the visible address."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-ssrf-l2-s2-q11",
      "topicId": "ws-ssrf",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst schemes = ['http', 'https', 'file', 'ftp', 'gopher'];\nconst target = 'https://preview-garden.test/card';\nconst answers = ['203.0.113.42', '10.8.0.9'];\n// Garden: scheme allow-list; fixed DNS fixture, no requests or redirects.\nfunction schemeAllowed(raw) {\n  return ['http:', 'https:'].includes(new URL(raw).protocol);\n}\n// IPv4 fixture only: RFC1918, loopback, link-local and zero-net; not a public-IP validator.\nfunction forbiddenFixture(ip) {\n  const [a, b] = ip.split('.').map(Number);\n  return a === 10 || a === 127 || a === 0 ||\n    (a === 172 && b >= 16 && b <= 31) ||\n    (a === 192 && b === 168) || (a === 169 && b === 254);\n}\nfunction permit(raw, ips) {\n  return schemeAllowed(raw) && ips.length > 0 && !ips.some(forbiddenFixture);\n}\nconsole.log(schemes.map(s => schemeAllowed(s + '://preview-garden.test/card')).join(','));\nconsole.log('resolved:' + permit(target, answers));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "true,true,false,false,false\nresolved:false"
        ]
      },
      "partB": {
        "ask": "What does DNS rebinding mean for the garden preview service?",
        "options": [
          "A hostname can resolve to a different address after its earlier security validation.",
          "A hostname gains transport encryption after a resolver has cached its address response.",
          "A hostname proves resource ownership when it returns matching IPv4 and IPv6 records.",
          "A hostname carries caller permissions when it is resolved through a trusted DNS service."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `permit` rejects `target` and how the scheme and address checks complement each other.",
        "keyPoints": [
          "`schemeAllowed` accepts `http:` and `https:` but rejects the other listed schemes.",
          "`target` passes the scheme allow-list.",
          "`answers` contains the private address `10.8.0.9`, so `permit` returns false.",
          "Production validation must cover IPv4/IPv6 and keep the actual connection bound to a validated address."
        ],
        "modelAnswer": "`schemeAllowed` limits the listed protocols to `http:` and `https:`. Although `target` passes that check, `permit` also examines the supplied address list. The private address `10.8.0.9` makes the overall result false even though the other fixture address is permitted. A production defense must validate IPv4 and IPv6 results and bind connections to validated addresses to address DNS rebinding."
      }
    },
    {
      "id": "ws-uploads-l2-s2-q12",
      "topicId": "ws-uploads",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst files = [\n  { name: 'shell.png', bytes: 1024 }, { name: 'photo.php.png', bytes: 800 },\n  { name: 'coral.PNG', bytes: 1025 }, { name: 'reef.png.', bytes: 20 },\n  { name: 'notes.txt', bytes: 12 }\n];\n// Aquarium policy: <=1024 bytes, one dot, png/jpg suffix; names already decoded.\n// Conservative double-extension rejection; not MIME/content/path validation.\nfunction inspect(file) {\n  const name = file.name.toLowerCase();\n  const extension = name.slice(name.lastIndexOf('.') + 1);\n  const suffixOK = ['png', 'jpg'].includes(extension);\n  const extensionOK = suffixOK && name.split('.').length === 2;\n  return { suffixOK, extensionOK, accepted: extensionOK && file.bytes <= 1024 };\n}\nfor (const f of files) {\n  const r = inspect(f);\n  console.log(f.name + ':' + r.suffixOK + ':' + r.extensionOK + ':' + r.accepted);\n}",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "shell.png:true:true:true\nphoto.php.png:true:false:false\ncoral.PNG:true:true:false\nreef.png.:false:false:false\nnotes.txt:false:false:false"
        ]
      },
      "partB": {
        "ask": "Why should aquarium uploads be stored outside executable web content directories?",
        "options": [
          "It makes filename extensions reliable evidence of the actual uploaded file format.",
          "It removes the need for checking ownership when a visitor downloads uploaded content.",
          "It reduces the chance that uploaded content is interpreted as server-side executable code.",
          "It replaces upload size limits by keeping incoming files away from application memory."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-dos-l2-s2-q13",
      "topicId": "ws-dos",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst arrivals = [0, 20, 40, 100, 101, 120, 121];\n// Ferry: one client, limit two admitted requests in (t-100,t]; rejected attempts not counted.\nfunction admitted(times, limit, window) {\n  let kept = [], count = 0;\n  for (const t of times) {\n    kept = kept.filter(previous => previous > t - window);\n    if (kept.length < limit) { kept.push(t); count++; }\n  }\n  return count;\n}\nconst operations = [\n  { name: 'manifest', duration: 500, budget: 500 },\n  { name: 'weather', duration: 501, budget: 500 },\n  { name: 'seats', duration: 80, budget: 100 }\n];\n// Supplied durations: strictly exceeding the budget counts; no live timer or cancellation.\nfunction overdue(ops) { return ops.filter(o => o.duration > o.budget).map(o => o.name); }\nconsole.log('admitted:' + admitted(arrivals, 2, 100));\nconsole.log('overdue:' + overdue(operations).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "admitted:4\noverdue:weather"
        ]
      },
      "partB": {
        "ask": "Why does the ferry API need resource limits in addition to a per-client request limit?",
        "options": [
          "Request counters establish the identity of a caller before allocating application resources.",
          "A small number of expensive requests can still exhaust shared application resources.",
          "Request counters ensure backend operations complete within their expected execution duration.",
          "A client identity guarantees its requests consume a predictable amount of server memory."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-credentials-l2-s2-q14",
      "topicId": "ws-credentials",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst leaked = new Set(['fake_leaked_aaaaaaaa']);\nconst passwords = ['Aa1!fake', 'fake_long_bbbbbbbb', 'fake_leaked_aaaaaaaa'];\n// Locksmith policy: MFA assumed, local 12-character floor and breached-value blocklist.\nfunction passwordOK(p) { return p.length >= 12 && !leaked.has(p); }\nconst batches = [\n  [{ user: 'key-a', password: 'fake_old_aaaa', breachedPair: true },\n   { user: 'key-b', password: 'fake_old_bbbb', breachedPair: true }],\n  [{ user: 'key-c', password: 'fake_guess_cccc', breachedPair: false },\n   { user: 'key-c', password: 'fake_guess_dddd', breachedPair: false }]\n];\n// Labeled training fixtures: stuffing uses known breached pairs; no inference of provenance.\nfunction classify(log) {\n  const users = new Set(log.map(x => x.user)).size;\n  const guesses = new Set(log.map(x => x.password)).size;\n  if (users > 1 && users === log.length && log.every(x => x.breachedPair)) return 'stuffing';\n  if (users === 1 && guesses > 1) return 'brute-force';\n  return 'undetermined';\n}\nconsole.log(passwords.map(passwordOK).join(','));\nconsole.log(batches.map(classify).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "false,true,false\nstuffing,brute-force"
        ]
      },
      "partB": {
        "ask": "How does adding a separate authentication factor help the locksmith defend accounts?",
        "options": [
          "It guarantees a password satisfying the length rule has not appeared in a breach.",
          "It replaces login monitoring by proving that attempted credentials came from the owner.",
          "It converts stored password hashes into encrypted values that can be recovered later.",
          "It makes a stolen password insufficient when the attacker lacks the factor."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-secrets-l2-s2-q15",
      "topicId": "ws-secrets",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst queued = ['clean history', 'check logs', 'replace', 'revoke'];\nconst tokens = ['sk_test_aaaaaaaa', 'sk_test_bbbbbbbb'];\n// Puppet warehouse runbook: explicit local sequence, not a universal incident order.\nfunction sequence(steps) {\n  const priority = ['revoke', 'replace', 'check logs', 'clean history'];\n  return [...steps].sort((a, b) => priority.indexOf(a) - priority.indexOf(b));\n}\n// Fake tokens longer than four characters; fixed mask avoids exposing token length.\nfunction mask(token) { return '****' + token.slice(-4); }\nconsole.log(sequence(queued).join(' > '));\nconsole.log(tokens.map(mask).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "revoke > replace > check logs > clean history\n****aaaa,****bbbb"
        ]
      },
      "partB": {
        "ask": "Why is removing a leaked token from the latest commit insufficient remediation?",
        "options": [
          "Removing a tracked file schedules token expiry when the repository is next checked out.",
          "Repository history serves as the authorization database for services accepting the token.",
          "Copies may remain in history or elsewhere, and the exposed credential may still work.",
          "A token loses access when its original source filename changes in a subsequent commit."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-supply-l2-s2-q16",
      "topicId": "ws-supply",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst advisories = [0, 3.9, 4.0, 6.9, 7.0, 8.9, 9.0, 10.0];\n// Toy workshop: valid CVSS v3.1 scores, already rounded; no score computation.\nfunction band(score) {\n  if (score === 0) return 'none';\n  if (score < 4) return 'low';\n  if (score < 7) return 'medium';\n  if (score < 9) return 'high';\n  return 'critical';\n}\nconst counts = { none: 0, low: 0, medium: 0, high: 0, critical: 0 };\nfor (const score of advisories) counts[band(score)]++;\nconst manifest = { 'toy-paint': '2.0.0' };\nconst lock = { 'toy-paint': '1.0.0' };\n// Exact versions, registry availability assumed; no lifecycle scripts or install execution.\nfunction install(command) {\n  const match = Object.entries(manifest).every(([name, v]) => lock[name] === v);\n  if (match) return 'use-lock';\n  return command === 'ci' ? 'fail' : 'resolve-and-update-lock';\n}\nconsole.log(JSON.stringify(counts));\nconsole.log('ci:' + install('ci'));\nconsole.log('install:' + install('install'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "{\"none\":1,\"low\":1,\"medium\":2,\"high\":2,\"critical\":2}\nci:fail\ninstall:resolve-and-update-lock"
        ]
      },
      "partB": {
        "ask": "What does a clean dependency vulnerability audit establish for the toy workshop?",
        "options": [
          "The checked dependency versions had no findings in the advisory data consulted at that time.",
          "The dependency source code has passed a manual review for the current application context.",
          "The installed packages are genuine because advisory databases authenticate published artifacts.",
          "The package installation scripts execute inside a restricted environment that npm provides."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `band` builds `counts` and why `install` returns different results for the two commands.",
        "keyPoints": [
          "A score of zero is `none`; remaining thresholds are 4, 7 and 9.",
          "`counts` has one `none`, one `low`, and two in the other three bands.",
          "`manifest` requires `2.0.0`, but `lock` contains `1.0.0`.",
          "`ci` fails this mismatch; `install` may resolve a satisfying version and update the lockfile."
        ],
        "modelAnswer": "`band` assigns the supplied scores to severity categories using the CVSS boundaries. Updating `counts` yields one finding in `none`, one in `low`, and two in the remaining categories. The exact version in `manifest` disagrees with `lock`. The `ci` branch fails, while the `install` branch models resolving the required version and updating the lockfile."
      }
    },
    {
      "id": "ws-logging-l2-s2-q17",
      "topicId": "ws-logging",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst events = ['sign-in-failed', 'permission-denied', 'theme-preview', 'role-changed'];\nconst event = { time: '2026-01-12T10:00:00Z', action: 'role-changed',\n  actor: 'curator-7', secret: 'sk_test_cccccccc' };\n// Textile studio: local required-event list, not a complete logging standard.\nfunction mustLog(action) {\n  return ['sign-in-failed', 'permission-denied', 'role-changed'].includes(action);\n}\n// Allow-listed structured fields omit secrets; unknown fields are also discarded.\nfunction structured(e) {\n  return JSON.stringify({ time: e.time, action: e.action, actor: e.actor });\n}\nconsole.log(events.filter(mustLog).join(','));\nconsole.log(structured(event));\nconst { secret, ...publicEvent } = event;\nconsole.log(structured(publicEvent));",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "sign-in-failed,permission-denied,role-changed\n{\"time\":\"2026-01-12T10:00:00Z\",\"action\":\"role-changed\",\"actor\":\"curator-7\"}\n{\"time\":\"2026-01-12T10:00:00Z\",\"action\":\"role-changed\",\"actor\":\"curator-7\"}"
        ]
      },
      "partB": {
        "ask": "Why should the textile service restrict access to its security logs?",
        "options": [
          "Logs provide account authorization rules that would grant privileges to the person reading them.",
          "Logs authenticate recorded users because structured fields establish the truth of supplied event data.",
          "Logs replace incident investigation because a successful serialization confirms the event was legitimate.",
          "Logs can expose sensitive activity patterns and become targets for tampering or data disclosure."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-testing-l2-s2-q18",
      "topicId": "ws-testing",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console'; // ES module (.mjs).\nconst activities = [\n  { name: 'lint-rules', input: 'source' },\n  { name: 'probe-staging', input: 'running-app' },\n  { name: 'trace-taint', input: 'source' }\n];\nconst checklist = ['authorization', 'input-validation', 'secret-scan', 'dependency-audit'];\nconst description = '- [x] authorization\\n- [ ] input-validation\\n' +\n  '- [x] secret-scan\\n- [x] dependency-audit\\n- [x] dependency-audit';\n// Pottery service: supplied activity metadata, no tool execution or result guarantees.\nfunction kind(activity) {\n  return activity.input === 'source' ? 'SAST' : 'DAST';\n}\n// Exact checked checklist labels count once; this checks claims, not review quality.\nfunction completed(text) {\n  const done = new Set(text.split('\\n').filter(s => s.startsWith('- [x] '))\n    .map(s => s.slice(6)));\n  return checklist.filter(item => done.has(item)).length;\n}\nconsole.log(activities.map(a => a.name + ':' + kind(a)).join(','));\nconsole.log('review:' + completed(description) + '/' + checklist.length);",
      "partA": {
        "ask": "What does this print? Give every output line in order, separated by line breaks.",
        "accepted": [
          "lint-rules:SAST,probe-staging:DAST,trace-taint:SAST\nreview:3/4"
        ]
      },
      "partB": {
        "ask": "What should the pottery team do with an automated scanner finding before fixing code?",
        "options": [
          "Treat the scanner reported severity as proof that the application exposes the vulnerable behavior.",
          "Validate the affected code path and investigate whether the finding applies in context.",
          "Rank the issue using the scanner report length and the number of matching files.",
          "Close the issue when another scanner does not report the same location or route."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-threats-l2-s3-q01",
      "topicId": "ws-threats",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst bakery = { owner: 'baker-a', total: 12 };\nconst operations = ['SELECT orders', 'UPDATE orders', 'DROP orders', 'CREATE users'];\n// Models this route's exact operations and trusted session identity; no real DB or browser.\nfunction needed(ops) {\n  return ops.filter(op => ['SELECT orders', 'UPDATE orders'].includes(op));\n}\nfunction server(req) {\n  if (!req.session) return 'unauthenticated';\n  if (req.session.user !== bakery.owner) return 'forbidden';\n  if (!Number.isInteger(req.total) || req.total < 1) return 'invalid-total';\n  return 'updated';\n}\nconst direct = { session: { user: 'baker-a' }, total: 0, browserApproved: true };\nassert.equal(typeof direct.total, 'number');\nconsole.log(needed(operations).join(','));\nconsole.log(server(direct));\nconsole.log(server({ ...direct, session: { user: 'baker-b' }, total: 4 }));\nconsole.log(server({ ...direct, total: 4, browserApproved: false }));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "SELECT orders,UPDATE orders\ninvalid-total\nforbidden\nupdated"
        ]
      },
      "partB": {
        "ask": "Why separate the bakery application’s database account from a migration account?",
        "options": [
          "It lets browser validation replace permission checks for database writes.",
          "It makes database encryption serve as a substitute for permission checks.",
          "It limits the damage a compromised application can do to database objects.",
          "It makes database backups responsible for rejecting unauthorized updates."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `needed` and `server` protect the bakery and why the direct requests get their results.",
        "keyPoints": [
          "`needed` keeps `SELECT orders` and `UPDATE orders`, excluding schema privileges.",
          "`server` checks the trusted session owner before validating `total`.",
          "`total` must be a positive integer even when `browserApproved` is true.",
          "`browserApproved` grants no authority; the final valid request succeeds."
        ],
        "modelAnswer": "`needed` selects the two database operations this route requires and leaves out schema changes. `server` checks the session identity before accepting a positive integer for `total`. The first request fails validation, and the second fails the ownership check. The final request succeeds because the server checks pass, even though `browserApproved` is false."
      }
    },
    {
      "id": "ws-sop-cors-l2-s3-q02",
      "topicId": "ws-sop-cors",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport { URL } from 'node:url';\nconst ticketOrigin = 'https://ticket-desk.test';\nconst origins = ['https://ticket-desk.test', 'https://ticket-desk.test:8443', 'https://outside-booth.test'];\n// Models simple credentialless GETs with no preflight; no auth/network. Fix reflection with an exact origin allowlist.\nfunction wronglyAllowed(list) {\n  return list.filter(origin => {\n    const echoed = origin;\n    return echoed === origin && new URL(origin).origin !== ticketOrigin;\n  });\n}\nfunction route(client, origin, allowOrigin) {\n  const readable = client !== 'browser' || origin === ticketOrigin || allowOrigin === origin;\n  return 'reached=true readable=' + readable;\n}\nconsole.log(wronglyAllowed(origins).join(','));\nconsole.log(route('browser', origins[2], ticketOrigin));\nconsole.log(route('node', origins[2], ticketOrigin));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "https://ticket-desk.test:8443,https://outside-booth.test\nreached=true readable=false\nreached=true readable=true"
        ]
      },
      "partB": {
        "ask": "Which statement describes the purpose of a CORS preflight request?",
        "options": [
          "It asks whether the browser may send a proposed cross-origin request.",
          "It checks whether the remote server has a certificate trusted by Node.",
          "It proves that the browser user has permission to modify route data.",
          "It negotiates a session cookie shared across unrelated web domains."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-https-l2-s3-q03",
      "topicId": "ws-https",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport { URL } from 'node:url';\nconst libraryCookie = { host: 'library-lantern.test', secure: true };\n// Host-only session cookie at /; no expiry, SameSite, localhost exceptions, or HSTS upgrades.\nfunction sent(cookie, address) {\n  const u = new URL(address);\n  return u.hostname === cookie.host && (!cookie.secure || u.protocol === 'https:');\n}\n// Checks header requirements on HTTPS, not certificate, redirect, DNS, or actual list inclusion.\nfunction preloadHeader(address, text) {\n  const d = Object.fromEntries(text.split(';').map(s => s.trim().toLowerCase().split('=')));\n  return new URL(address).protocol === 'https:' && /^\\d+$/.test(d['max-age'] ?? '') &&\n    Number(d['max-age']) >= 31536000 && 'includesubdomains' in d && 'preload' in d;\n}\nconst base = 'https://library-lantern.test/';\nconst header = 'max-age=31536000; includeSubDomains; preload';\nconsole.log(['http://library-lantern.test/', base].map(u => sent(libraryCookie, u)).join(','));\nconsole.log([preloadHeader(base, header), preloadHeader(base, 'max-age=63072000; preload'),\n  preloadHeader('http://library-lantern.test/', header)].join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "false,true\ntrue,false,false"
        ]
      },
      "partB": {
        "ask": "What does successful certificate hostname validation establish during HTTPS?",
        "options": [
          "The page content has passed a security review by the certificate issuer.",
          "The browser user has been authenticated to the site named in the URL.",
          "The server application has patched dependencies at certificate renewal.",
          "The certificate covers the requested host under the client trust rules."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-xss-l2-s3-q04",
      "topicId": "ws-xss",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst galleryFlows = [\n  ['form', 'database', 'server-html'],\n  ['query', 'server-html'],\n  ['fragment', 'innerHTML']\n];\n// Raw untrusted writes without sanitization; labels these flows, though stored/reflected and DOM-based can overlap.\nfunction kind(steps) {\n  if (steps.includes('innerHTML')) return 'DOM-based';\n  return steps.includes('database') ? 'stored' : 'reflected';\n}\n// Text-node encoding only, misused below in JS/unquoted contexts; prefer safe DOM text/attribute setters.\nfunction htmlText(s) {\n  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');\n}\nfunction render(s) {\n  const e = htmlText(s);\n  return ['<p>' + e + '</p>', \"const note='\" + e + \"';\", '<input value=' + e + '>'];\n}\nconst value = \"reader's note <b>\";\nassert.equal(galleryFlows.length, 3);\nconsole.log(galleryFlows.map(kind).join(','));\nfor (const line of render(value)) console.log(line);",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "stored,reflected,DOM-based\n<p>reader's note &lt;b&gt;</p>\nconst note='reader's note &lt;b&gt;';\n<input value=reader's note &lt;b&gt;>"
        ]
      },
      "partB": {
        "ask": "What is the practical difference between `textContent` and `innerHTML` for a comment?",
        "options": [
          "`textContent` stores the comment remotely; `innerHTML` stores it locally.",
          "`textContent` inserts literal text; `innerHTML` parses the string as markup.",
          "`textContent` validates comment authors; `innerHTML` validates tag authors.",
          "`textContent` checks the page origin; `innerHTML` checks the loaded script origin."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-csp-l2-s3-q05",
      "topicId": "ws-csp",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport { URL } from 'node:url';\nconst museumPage = 'https://museum-map.test/view';\nconst policy = \"default-src *; script-src 'self' 'unsafe-inline' 'unsafe-eval'; connect-src 'self' https://api.museum-map.test\";\n// One policy, unique directives, no nonces/hashes; exact HTTPS sources without paths or wildcards in connect-src.\n// Harden with narrow sources, remove unsafe script keywords, and set object-src to 'none'.\nfunction parse(s) {\n  return Object.fromEntries(s.split(';').map(d => d.trim().split(/\\s+/)).map(([k, ...v]) => [k, v]));\n}\nfunction weak(d) {\n  const tokens = Object.values(d).flat();\n  return [\"'unsafe-inline'\", \"'unsafe-eval'\", '*'].filter(x => tokens.includes(x))\n    .concat(Object.hasOwn(d, 'object-src') ? [] : ['missing object-src']);\n}\nfunction connects(d, address) {\n  return (d['connect-src'] ?? d['default-src'] ?? ['*']).some(s =>\n    s === '*' || (s === \"'self'\" ? new URL(museumPage).origin : s) === new URL(address).origin);\n}\nconst d = parse(policy);\nconst apis = ['/api', 'https://api.museum-map.test/v1', 'https://api.museum-map.test:8443/v1'];\nconsole.log(weak(d).join(','));\nconsole.log(apis.map(u => connects(d, new URL(u, museumPage).href)).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "'unsafe-inline','unsafe-eval',*,missing object-src\ntrue,true,false"
        ]
      },
      "partB": {
        "ask": "What is the purpose of deploying `Content-Security-Policy-Report-Only` first?",
        "options": [
          "It collects policy violation reports while leaving enforcement disabled.",
          "It encrypts policy violation reports while disabling server certificate checks.",
          "It grants script permissions through reports from the browser console.",
          "It converts policy violations into server authentication requirements."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-csrf-l2-s3-q06",
      "topicId": "ws-csrf",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport { timingSafeEqual } from 'node:crypto';\nconst floristSession = { csrf: 'csrf_test_aaaaaaaa' };\n// Synchronizer-token check for supplied strings; token generation and session lookup are outside this model.\nfunction csrfOK(form, session) {\n  if (typeof form !== 'string' || typeof session !== 'string' || !form || !session) return false;\n  const a = Buffer.from(form), b = Buffer.from(session);\n  return a.length === b.length && timingSafeEqual(a, b);\n}\n// HTTPS response, valid ordinary cookie; models the SameSite=None + Secure acceptance rule only.\nfunction cookieAccepted(line) {\n  const attrs = line.split(';').slice(1).map(s => s.trim().toLowerCase());\n  return !attrs.includes('samesite=none') || attrs.includes('secure');\n}\nconsole.log([csrfOK('csrf_test_aaaaaaaa', floristSession.csrf),\n  csrfOK('', ''), csrfOK('csrf_test_bbbbbbbb', floristSession.csrf)].join(','));\nconsole.log(cookieAccepted('florist_sid=session_test_aaaa; SameSite=None; HttpOnly'));\nconsole.log(cookieAccepted('florist_sid=session_test_aaaa; SameSite=None; HttpOnly; Secure'));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "true,false,false\nfalse\ntrue"
        ]
      },
      "partB": {
        "ask": "Why can a cookie-authenticated application still need protection against CSRF?",
        "options": [
          "A session cookie provides a signature that validates the intended form.",
          "A session cookie tells the server which browser tab initiated a change.",
          "A session cookie identifies a session without proving the user’s intent.",
          "A session cookie binds submitted fields to the source page that displayed them."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the three calls to `csrfOK` differ and why adding `Secure` changes `cookieAccepted`.",
        "keyPoints": [
          "`csrfOK` rejects empty tokens before comparing their bytes.",
          "`timingSafeEqual` is called after checking equal buffer lengths.",
          "The submitted token must match the token in `floristSession`.",
          "`SameSite=None` requires `Secure`; `HttpOnly` does not satisfy that requirement."
        ],
        "modelAnswer": "`csrfOK` first requires two nonempty strings and then compares equal-length buffers using `timingSafeEqual`. The matching fake token passes, while the empty pair and the different token fail. `cookieAccepted` rejects the first cookie because `SameSite=None` lacks `Secure`. Adding `Secure` satisfies the modeled cookie requirement, but the server still needs its token check."
      }
    },
    {
      "id": "ws-headers-l2-s3-q07",
      "topicId": "ws-headers",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport { URL } from 'node:url';\nconst observatoryPage = 'https://observatory-guide.test/map?night=blue#north';\nconst destination = 'https://sky-calendar.test/events';\n// HTTPS-to-HTTPS navigation, no credentials; supports the three named policies, stripping fragments.\nfunction referer(policy, from, to) {\n  const source = new URL(from), target = new URL(to);\n  source.hash = '';\n  if (policy === 'no-referrer') return '(none)';\n  if (policy === 'unsafe-url') return source.href;\n  if (policy === 'strict-origin-when-cross-origin') {\n    if (source.protocol === 'https:' && target.protocol === 'http:') return '(none)';\n    return source.origin === target.origin ? source.href : source.origin + '/';\n  }\n  throw new Error('unsupported policy');\n}\n// Classic script MIME gate for text/plain; absence of nosniff does not promise script execution.\nfunction mimeGate(type, nosniff) {\n  return nosniff && type === 'text/plain' ? 'blocked' : 'not-blocked-by-this-gate';\n}\nfor (const p of ['unsafe-url', 'strict-origin-when-cross-origin', 'no-referrer'])\n  console.log(referer(p, observatoryPage, destination));\nconsole.log(mimeGate('text/plain', false));\nconsole.log(mimeGate('text/plain', true));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "https://observatory-guide.test/map?night=blue\nhttps://observatory-guide.test/\n(none)\nnot-blocked-by-this-gate\nblocked"
        ]
      },
      "partB": {
        "ask": "What does `HttpOnly` on a session cookie contribute to browser security?",
        "options": [
          "It blocks a cross-site form from sending the session cookie with a request.",
          "It prevents page scripts from reading that cookie through `document.cookie`.",
          "It removes the session cookie when the user follows an external hyperlink.",
          "It binds the session cookie to a server certificate instead of a hostname."
        ],
        "correct": 1
      }
    },
    {
      "id": "ws-links-l2-s3-q08",
      "topicId": "ws-links",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport { URL } from 'node:url';\nconst aquariumPage = 'https://aquarium-notes.test/';\nconst html = '<a href=\"/fish\" target=\"_blank\">Fish</a><a href=\"/coral\" target=\"_blank\" rel=\"noopener noreferrer\">Coral</a><a href=\"/visit\" target=\"_self\">Visit</a>';\n// Controlled lowercase HTML with double-quoted attributes, not a general HTML parser.\n// Explicit-noopener style audit; modern _blank links imply noopener without an explicit rel.\nfunction missingExplicitNoopener(markup) {\n  return [...markup.matchAll(/<a\\b([^>]*)>/g)].flatMap(([, attrs]) => {\n    const a = Object.fromEntries([...attrs.matchAll(/([\\w-]+)=\"([^\"]*)\"/g)].map(m => [m[1], m[2]]));\n    return a.target === '_blank' && !(a.rel ?? '').split(/\\s+/).includes('noopener') ? [a.href] : [];\n  });\n}\n// Host-based party labels for supplied external scripts; does not model ownership or inline scripts.\nfunction party(src) {\n  return new URL(src, aquariumPage).hostname === new URL(aquariumPage).hostname ? 'first-party' : 'third-party';\n}\nconst scripts = ['/tank.js', 'https://cdn.aquarium-notes.test/widget.js', 'https://reef-stats.test/count.js'];\nconsole.log(missingExplicitNoopener(html).join(','));\nconsole.log(scripts.map(party).join(','));\nconsole.log(scripts.filter(src => party(src) === 'third-party').length);",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "/fish\nfirst-party,third-party,third-party\n2"
        ]
      },
      "partB": {
        "ask": "What protection does Subresource Integrity add for a downloaded page script?",
        "options": [
          "It grants downloaded scripts fewer DOM privileges than local scripts.",
          "It replaces cross-origin checks with certificate checks for the script.",
          "It verifies that the script publisher has passed a source code review.",
          "It checks the downloaded bytes against a hash supplied by the page."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-injection-l2-s3-q09",
      "topicId": "ws-injection",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst archiveValue = 'monthly; note';\n// Demonstrates unquoted POSIX text/argv boundaries; no shell parsing or process execution.\nfunction commandViews(value) {\n  return { shell: ['archive-tool', '--label', value].join(' '),\n    argv: ['--label', value] };\n}\n// Fixed SQL identifier mapping, not value escaping or query execution.\nfunction sortColumn(field) {\n  const columns = new Map([['date', 'created_at'], ['title', 'display_title']]);\n  return columns.get(field) ?? 'rejected';\n}\nconst views = commandViews(archiveValue);\nassert.equal(views.argv.length, 2);\nconsole.log(views.shell);\nconsole.log(JSON.stringify(views.argv));\nconsole.log(['title', 'date; DROP TABLE shelves'].map(sortColumn).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "archive-tool --label monthly; note\n[\"--label\",\"monthly; note\"]\ndisplay_title,rejected"
        ]
      },
      "partB": {
        "ask": "How do bound query parameters protect a SQL query that accepts search text?",
        "options": [
          "They let supplied text choose table names through the database driver.",
          "They turn supplied text into query syntax after checking its encoding.",
          "They send supplied values separately from the structure of the query.",
          "They authenticate supplied text using permissions from the web browser."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-access-l2-s3-q10",
      "topicId": "ws-access",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst cinemaRules = new Map([\n  ['/screenings', ['member', 'admin']],\n  ['/staff/refunds', ['admin']]\n]);\n// Exact route and trusted-session role matching; no role hierarchy or object-level rules.\nfunction access(session, route) {\n  if (!session) return 'unauthenticated';\n  return cinemaRules.get(route)?.includes(session.role) ? 'allow' : 'deny';\n}\nconst member = { user: 'viewer-a', role: 'member' };\nassert.equal(cinemaRules.size, 2);\nconsole.log(access(member, '/staff/refunds'));\nconsole.log(access({ user: 'staff-a', role: 'admin' }, '/staff/refunds'));\nconsole.log(access({ user: 'staff-a', role: 'admin' }, '/staff/export'));\nconsole.log(access(member, '/screenings'));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "deny\nallow\ndeny\nallow"
        ]
      },
      "partB": {
        "ask": "Which case is an example of horizontal privilege escalation in a web application?",
        "options": [
          "A member reads another member’s private booking by changing its identifier.",
          "A member reaches a staff refund action by bypassing the staff role check.",
          "A guest signs into a member account using the account’s valid credentials.",
          "An administrator changes a screening through the authorized staff console."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-ssrf-l2-s3-q11",
      "topicId": "ws-ssrf",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport { URL } from 'node:url';\nconst parcelDNS = {\n  'parcel-images.test': ['192.0.2.40'],\n  'parcel-cache.test': ['192.0.2.41', '10.9.0.8']\n};\nconst permittedAddresses = new Set(['192.0.2.40', '192.0.2.41']);\n// Offline allowlisted lab inventory: documentation IPs are explicitly permitted, not public IPs.\n// Checks every supplied DNS answer and hop; no DNS lookup, IPv6 classification, or connection pinning.\nfunction allowed(address) {\n  const u = new URL(address), ips = parcelDNS[u.hostname] ?? [];\n  return u.protocol === 'https:' && u.port === '' && !u.username && !u.password &&\n    ips.length > 0 && ips.every(ip => permittedAddresses.has(ip));\n}\nfunction firstRefused(chain) {\n  const i = chain.findIndex(u => !allowed(u));\n  return i < 0 ? 'none' : 'hop ' + (i + 1);\n}\nconst chain = ['https://parcel-images.test/a.png', 'https://parcel-cache.test/b.png',\n  'https://parcel-images.test/c.png'];\nconsole.log(firstRefused(chain));\nconsole.log(allowed('https://parcel-cache.test/preview'));\nconsole.log(allowed('https://parcel-images.test/preview'));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "hop 2\nfalse\ntrue"
        ]
      },
      "partB": {
        "ask": "What distinguishes SSRF from a browser navigating to an attacker-selected URL?",
        "options": [
          "The attacker supplies JavaScript that runs in the visitor’s browser tab.",
          "The application server sends a request to a destination influenced by input.",
          "The visitor’s browser sends a form carrying its stored session cookie.",
          "The application includes database input as part of an executable query."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `firstRefused` and `allowed` handle the redirect chain and the mixed DNS answer. Describe a production safeguard omitted here.",
        "keyPoints": [
          "`firstRefused` checks hops in order and stops at hop 2.",
          "`parcel-cache.test` includes `10.9.0.8`, which is outside `permittedAddresses`.",
          "`allowed` requires every supplied DNS answer to belong to the permitted inventory.",
          "Production code must connect to validated addresses and revalidate redirects to avoid DNS rebinding."
        ],
        "modelAnswer": "`firstRefused` accepts the first address and refuses hop 2. The second host has one permitted address and one private address outside `permittedAddresses`, so `allowed` returns false. Checking just one answer could permit a connection to the unwanted destination. Production code must check redirects and bind connections to validated addresses so a later DNS lookup cannot bypass validation."
      }
    },
    {
      "id": "ws-uploads-l2-s3-q12",
      "topicId": "ws-uploads",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport { posix } from 'node:path';\nconst potteryNames = ['vase.PNG', 'photo.php.png', 'bowl.png.'];\n// Filename policy only: reject trailing dots and multiple dots; no MIME, signature, or image decoding.\nfunction extension(original) {\n  const base = posix.basename(original);\n  if (!/^[A-Za-z0-9_-]+\\.[A-Za-z0-9]+$/.test(base)) return null;\n  const ext = posix.extname(base).toLowerCase();\n  return ['.png', '.jpg'].includes(ext) ? ext : null;\n}\n// Fixed stand-in for a server-generated unique random ID; does not write an upload.\nfunction storedName(original) {\n  const ext = extension(original);\n  return ext ? 'upload_test_aaaaaaaa' + ext : 'rejected';\n}\nconsole.log(storedName('../incoming/vase.PNG'));\nconsole.log(potteryNames.map(n => extension(n) ?? 'rejected').join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "upload_test_aaaaaaaa.png\n.png,rejected,rejected"
        ]
      },
      "partB": {
        "ask": "Why should an upload handler verify file content as well as the client MIME type?",
        "options": [
          "The client MIME type is a signature proving which application made the file.",
          "The client MIME type determines whether the file belongs to the signed-in user.",
          "The client MIME type encrypts the filename without authenticating the contents.",
          "The client MIME type comes from the sender and can misdescribe the file."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-dos-l2-s3-q13",
      "topicId": "ws-dos",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst workshopInputs = ['abc123', 'abcdefg', 'abc!', 'abcdef'];\n// ASCII fixture with an application limit of 6 UTF-16 units; safe regex, not a timing benchmark.\nfunction check(value) {\n  if (value.length > 6) return 'too-long';\n  return /^[a-z0-9]+$/.test(value) ? 'match' : 'no-match';\n}\n// Supplied elapsed times; application policy times out strictly above the limit, with no live cancellation.\nfunction overdue(operations) {\n  return operations.filter(op => op.ms > op.limit).map(op => op.name);\n}\nconst operations = [\n  { name: 'catalog', ms: 80, limit: 100 },\n  { name: 'invoice', ms: 100, limit: 100 },\n  { name: 'preview', ms: 101, limit: 100 }\n];\nassert.equal(operations.length, 3);\nconsole.log(workshopInputs.map(check).join(','));\nconsole.log(overdue(operations).join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "match,too-long,no-match,match\npreview"
        ]
      },
      "partB": {
        "ask": "Why can a per-account rate limit help alongside a per-IP login limit?",
        "options": [
          "Attempts against one account can arrive through several source addresses.",
          "An account identifier proves that a login attempt came from a trusted user.",
          "Shared IP addresses give separate request budgets to separate browser tabs.",
          "Password hashing causes distributed login attempts to share a source address."
        ],
        "correct": 0
      }
    },
    {
      "id": "ws-credentials-l2-s3-q14",
      "topicId": "ws-credentials",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst clinicNow = Date.parse('2026-04-12T12:00:00Z');\nconst resetRecords = [\n  { used: false, expires: '2026-04-12T12:01:00Z' },\n  { used: false, expires: '2026-04-12T12:00:00Z' },\n  { used: true, expires: '2026-04-12T12:01:00Z' }\n];\n// Records already found by securely stored token hash; no token generation or atomic consumption.\nfunction status(r) {\n  return r.used ? 'already-used' : clinicNow >= Date.parse(r.expires) ? 'expired' : 'valid';\n}\n// Closed labeled datasets: reused pairs indicate stuffing, not proof from traffic shape alone.\nfunction pattern(log) {\n  const accounts = new Set(log.map(x => x.account));\n  const passwords = new Set(log.map(x => x.password));\n  if (accounts.size === log.length && log.length > 1 && log.every(x => x.reusedPair)) return 'credential-stuffing';\n  if (accounts.size === 1 && passwords.size > 1) return 'brute-force';\n  return 'insufficient-evidence';\n}\nconst reused = ['patient-a', 'patient-b', 'patient-c'].map((account, i) =>\n  ({ account, password: 'password_test_' + ['aaaa', 'bbbb', 'cccc'][i], reusedPair: true }));\nconst guesses = ['dddd', 'eeee', 'ffff'].map(p => ({ account: 'patient-d', password: 'password_test_' + p }));\nassert.equal(reused.length, 3);\nconsole.log(resetRecords.map(status).join(','));\nconsole.log([pattern(reused), pattern(guesses)].join(','));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "valid,expired,already-used\ncredential-stuffing,brute-force"
        ]
      },
      "partB": {
        "ask": "Which measure helps reduce account takeover when a password has been reused?",
        "options": [
          "Require a longer username when the account is registered for the service.",
          "Return a detailed message identifying which part of the login was correct.",
          "Require an independent authentication factor when evaluating risky logins.",
          "Keep the password field hidden until the browser finishes loading the login script."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-secrets-l2-s3-q15",
      "topicId": "ws-secrets",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst telescopeToken = 'sk_test_aaaaaaaaaaaa';\nconst telescopeHistory = [\n  { id: 'snapshot-a', files: { 'lens.env': 'KEY=' + telescopeToken } },\n  { id: 'snapshot-b', files: { 'lens.env': 'KEY=' } }\n];\n// Supplied reachable commit snapshots, not Git traversal, forks, or remote cache analysis.\nfunction present(commits, secret) {\n  return commits.some(c => Object.values(c.files).some(text => text.includes(secret)));\n}\n// Diagnostic mask for long fake tokens; short values are fully hidden, not made safe for storage.\nfunction mask(token) {\n  return token.length <= 4 ? '[redacted]' : '*'.repeat(token.length - 4) + token.slice(-4);\n}\nassert.equal(telescopeHistory.length, 2);\nconsole.log('latest=' + present(telescopeHistory.slice(-1), telescopeToken));\nconsole.log('history=' + present(telescopeHistory, telescopeToken));\nconsole.log(mask(telescopeToken));\nconsole.log(mask('api_test_bbbbbbbb'));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "latest=false\nhistory=true\n****************aaaa\n*************bbbb"
        ]
      },
      "partB": {
        "ask": "What should a team do first when it confirms that a committed credential was exposed?",
        "options": [
          "Rename the secret’s environment variable and continue using its existing value.",
          "Remove the current source line and keep the existing deployment credential.",
          "Add the secret’s filename to an ignore rule and preserve the current credential.",
          "Revoke or rotate the exposed credential and investigate its possible misuse."
        ],
        "correct": 3
      }
    },
    {
      "id": "ws-supply-l2-s3-q16",
      "topicId": "ws-supply",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst toyPackages = [\n  { name: 'toy-colors', scripts: { test: 'echo fixture' } },\n  { name: 'toy-mesh', scripts: { postinstall: 'echo fixture' } },\n  { name: 'toy-label', scripts: { preinstall: 'echo fixture', install: 'echo fixture' } }\n];\n// Registry packages: explicit install lifecycle hooks, scripts enabled; no git deps or binding.gyp defaults.\nfunction installPackages(packages) {\n  return packages.filter(p => ['preinstall', 'install', 'postinstall'].some(k => p.scripts[k])).map(p => p.name);\n}\n// Exact-version single-dependency fixture; resolution succeeds, defaults allow install to update the lock.\nfunction installOutcome(command, manifest, locked) {\n  const mismatch = manifest.dependencies['toy-colors'] !== locked;\n  return mismatch ? (command === 'ci' ? 'fail' : 'update-lock') : 'use-lock';\n}\nconst manifest = { dependencies: { 'toy-colors': '2.0.0' } };\nconst locked = '1.0.0';\nassert.equal(toyPackages.length, 3);\nconsole.log(installPackages(toyPackages).join(','));\nconsole.log(installOutcome('ci', manifest, locked));\nconsole.log(installOutcome('install', manifest, locked));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "toy-mesh,toy-label\nfail\nupdate-lock"
        ]
      },
      "partB": {
        "ask": "What does pinning a dependency to a fixed version contribute to supply-chain security?",
        "options": [
          "It proves that the dependency version contains no exploitable vulnerabilities.",
          "It makes the selected version explicit so updates can receive a focused review.",
          "It prevents dependency code from accessing application environment variables.",
          "It verifies that the dependency author controls the registry’s signing keys."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `installPackages` finds lifecycle code and why `installOutcome` differs between the two commands.",
        "keyPoints": [
          "`toy-colors` has a test script but no explicit install lifecycle hook.",
          "`toy-mesh` and `toy-label` have install lifecycle hooks, and names print once per package.",
          "`ci` rejects the changed exact dependency because it disagrees with the locked version.",
          "`install` can resolve the changed dependency and update the lockfile under the stated defaults."
        ],
        "modelAnswer": "`installPackages` checks for explicit install lifecycle hooks, so it selects `toy-mesh` and `toy-label` but skips the test script in `toy-colors`. It returns one name per matching package even when two hooks exist. `installOutcome` sees that the manifest requests a version different from the locked version. Under the stated defaults, `ci` fails, while `install` resolves the change and updates the lockfile."
      }
    },
    {
      "id": "ws-logging-l2-s3-q17",
      "topicId": "ws-logging",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst greenhouseRunbook = ['detect', 'contain', 'eradicate', 'recover', 'review'];\n// A supplied local runbook order, not a universal sequence; real response can iterate or overlap.\nfunction order(steps) {\n  return [...steps].sort((a, b) => greenhouseRunbook.indexOf(a) - greenhouseRunbook.indexOf(b));\n}\n// Allowlisted event fields only, using a fixed timestamp; no nested metadata or production log sink.\nfunction log(event) {\n  return JSON.stringify({ time: '2026-05-08T10:00:00Z', action: event.action,\n    user: event.user, result: event.result });\n}\nconst event = { action: 'login', user: 'gardener-a', result: 'denied' };\nassert.equal(greenhouseRunbook.length, 5);\nconsole.log(order(['recover', 'review', 'detect', 'eradicate', 'contain']).join('>'));\nconsole.log(log(event));\nconsole.log(log({ ...event, secret: 'sk_test_cccccccc' }));",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "detect>contain>eradicate>recover>review\n{\"time\":\"2026-05-08T10:00:00Z\",\"action\":\"login\",\"user\":\"gardener-a\",\"result\":\"denied\"}\n{\"time\":\"2026-05-08T10:00:00Z\",\"action\":\"login\",\"user\":\"gardener-a\",\"result\":\"denied\"}"
        ]
      },
      "partB": {
        "ask": "Why include a correlation identifier in security events for a web request?",
        "options": [
          "It lets the event identifier serve as a replacement for authorization checks.",
          "It makes the event identifier verify whether the reported action succeeded.",
          "It helps investigators connect related events across application components.",
          "It lets the event identifier encrypt sensitive fields before logs are stored."
        ],
        "correct": 2
      }
    },
    {
      "id": "ws-testing-l2-s3-q18",
      "topicId": "ws-testing",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — run with plain Node.js 22 or later\nimport assert from 'node:assert/strict';\nconst festivalRoutes = [\n  { path: '/program', public: true, middleware: [] },\n  { path: '/passes', public: false, middleware: ['audit', 'authenticate'] },\n  { path: '/organizer/export', public: false, middleware: ['audit'] }\n];\nconst description = '- [x] Ownership tests\\n- [ ] CSRF tests\\n- [x] Secret scan\\n- [x] Ownership tests';\nconst checklist = ['Ownership tests', 'CSRF tests', 'Secret scan'];\n// Explicit route-level middleware markers; no inherited router middleware or implementation inspection.\nfunction noAuth(routes) {\n  return routes.filter(r => !r.middleware.includes('authenticate')).map(r => r.path);\n}\nfunction exposed(routes) {\n  return routes.filter(r => !r.public && !r.middleware.includes('authenticate')).map(r => r.path);\n}\n// Exact checked Markdown labels, counted once; claims are not evidence of tests running.\nfunction covered(text) {\n  const checked = new Set([...text.matchAll(/^- \\[x\\] (.+)$/gm)].map(m => m[1]));\n  return checklist.filter(item => checked.has(item)).length;\n}\nassert.equal(checklist.length, 3);\nconsole.log(noAuth(festivalRoutes).join(','));\nconsole.log(exposed(festivalRoutes).join(','));\nconsole.log(covered(description) + '/' + checklist.length);",
      "partA": {
        "ask": "What does this print? Give every output line exactly, in order.",
        "accepted": [
          "/program,/organizer/export\n/organizer/export\n2/3"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a negative authorization test for a protected resource?",
        "options": [
          "It checks that a disallowed identity receives a denial for that resource.",
          "It checks that a valid password is accepted for a newly registered identity.",
          "It checks that a resource renders correctly under the expected page layout.",
          "It checks that a denied request can proceed after a browser control is hidden."
        ],
        "correct": 0
      }
    }
  ],
};
