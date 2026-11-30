// REST, level 3 (production): 3 sets of 15 questions (one file of Node code per question, run with Node 22 and Express 5).
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const REST_LEVEL_3: QuestionBank = {
  skillId: "rest",
  level: 3,
  questions: [
      {
        "id": "rest-status-codes-l3-s1-q01",
        "topicId": "rest-status-codes",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst lockers = new Map([['L4', { shelf: 2 }]]);\napp.get('/lockers/:tag', (req, res) => {\n  const locker = lockers.get(req.params.tag);\n  if (!locker) return res.json({ error: 'locker missing' });\n  res.json(locker);\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    const reply = await fetch(root + '/lockers/L9');\n    const payload = await reply.json();\n    console.log(reply.status, reply.ok ? 'stored' : 'failed');\n    console.log(payload.error ?? 'no error');\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200 stored\nlocker missing"
          ]
        },
        "partB": {
          "ask": "A future locker creation endpoint completes its work before replying. Which response contract best supports a client that wants to locate the new resource?",
          "options": [
            "Use 202 with a tracking link because creation has finished before the response is sent.",
            "Use 204 with a JSON representation because clients need the resulting resource address.",
            "Use 201 with a location header identifying the resource created by the request.",
            "Use 206 with a content range because the response represents one newly created resource."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step why the client reports success for the missing locker, then describe a suitable server and client correction.",
          "keyPoints": [
            "`res.json` leaves the default status at 200.",
            "`reply.ok` reflects the status, not `payload.error`.",
            "The missing locker should produce 404 with a stable error body.",
            "The client should branch on status before reporting success."
          ],
          "modelAnswer": "`res.json` sends the error object with the default 200 status. The client uses `reply.ok`, so it reports success before considering the error text. The missing locker should return 404 with a stable error body. The client should check the status and handle that error before reporting success."
        }
      },
      {
        "id": "rest-methods-l3-s1-q02",
        "topicId": "rest-methods",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst samples = ['S1', 'S2', 'S3'];\napp.get('/samples/next', (req, res) => {\n  const removed = samples.shift();\n  res.json({ removed, remaining: [...samples] });\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    for (let attempt = 0; attempt < 2; attempt++) {\n      const reply = await fetch(root + '/samples/next');\n      const payload = await reply.json();\n      console.log(payload.remaining.join(',') || 'empty');\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "S2,S3\nS3"
          ]
        },
        "partB": {
          "ask": "The replacement removal API must tolerate a lost response. Which design gives a retry the same intended effect?",
          "options": [
            "Delete a sample at its stable resource URL, treating its absence as the desired final state.",
            "Post to the queue advancement URL, treating a repeated request as the next removal.",
            "Patch the queue with a decrement command, treating the command as a replacement value.",
            "Put a removal command at the queue URL, treating the method name as a retry guarantee."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-json-shapes-l3-s1-q03",
        "topicId": "rest-json-shapes",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst draft = { title: 'Harbor', subtitle: undefined };\napp.get('/drafts/current', (req, res) => {\n  res.json({ draft, fields: Object.keys(draft) });\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    const reply = await fetch(root + '/drafts/current');\n    const payload = await reply.json();\n    console.log(payload.fields.join(','));\n    console.log(Object.hasOwn(payload.draft, 'subtitle'));\n    console.log(JSON.stringify({ subtitle: payload.draft.subtitle ?? null }));\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "title,subtitle\nfalse\n{\"subtitle\":null}"
          ]
        },
        "partB": {
          "ask": "A related draft PATCH contract must distinguish clearing `subtitle` from leaving it unchanged. Which contract expresses that distinction?",
          "options": [
            "Treat an omitted `subtitle` as clearing and a `null` `subtitle` as an unchanged value.",
            "Treat an empty string as a missing field and infer removal from the field display order.",
            "Treat an empty `subtitle` as deletion and a missing `subtitle` as a request for the default.",
            "Treat an omitted `subtitle` as unchanged and an explicit `null` as a request to clear it."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-caching-l3-s1-q04",
        "topicId": "rest-caching",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/benefits', (req, res) => {\n  res.set('Cache-Control', 'public, max-age=120');\n  res.json({ member: req.get('X-Member'), credits: 7 });\n});\nconst shared = new Map();\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    for (const member of ['M7', 'M8']) {\n      let entry = shared.get('/benefits');\n      if (!entry) {\n        const reply = await fetch(root + '/benefits', { headers: { 'X-Member': member } });\n        const policy = reply.headers.get('cache-control');\n        entry = { policy, payload: await reply.json() };\n        if (policy.includes('public')) shared.set('/benefits', entry);\n      }\n      console.log(entry.policy, member + '->' + entry.payload.member);\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "public, max-age=120 M7->M7\npublic, max-age=120 M8->M7"
          ]
        },
        "partB": {
          "ask": "The policy review also considers private caching. Which description correctly separates private storage from a ban on storage?",
          "options": [
            "Private permits shared storage after validation, while no-store permits fresh browser storage.",
            "Private permits browser storage; no-store prohibits storage of the response in caches.",
            "Private encrypts browser storage, while no-store removes validators from later requests.",
            "Private requires a validator for storage, while no-store replaces freshness with validation."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-fetch-client-l3-s1-q05",
        "topicId": "rest-fetch-client",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/oven/reservation', (req, res) => {\n  res.status(500).json({ error: 'heater offline', reservation: null });\n});\nasync function reserve(root) {\n  const reply = await fetch(root + '/oven/reservation');\n  return reply.json();\n}\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    try {\n      const booking = await reserve(root);\n      console.log('confirmed', booking.reservation ?? 'missing');\n    } catch {\n      console.log('reservation failed');\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "confirmed missing"
          ]
        },
        "partB": {
          "ask": "After fixing status handling, the reservation helper also needs a time limit. Which approach bounds the wait without claiming the server has undone its work?",
          "options": [
            "Race a call against a timer and assume losing the race closes the server transaction.",
            "Pass a timeout abort signal to the request and handle cancellation as an uncertain outcome.",
            "Set a timeout request header and treat its presence as cancellation of the remote processing.",
            "Close the response body reader and treat its event as proof that the reservation was rolled back."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-http-basics-l3-s1-q06",
        "topicId": "rest-http-basics",
        "set": 1,
        "environment": "node",
        "code": "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  console.log(req.method + ' ' + req.url + ' HTTP/' + req.httpVersion);\n  console.log(req.headers['x-route']);\n  res.end('ok');\n});\nserver.listen(0, async () => {\n  try {\n    const target = new URL('http://127.0.0.1:' + server.address().port + '/maps/a%2Fb?tag=red+blue&tag=green#legend');\n    console.log(target.pathname);\n    console.log(target.searchParams.getAll('tag').join('|'));\n    console.log(target.hash);\n    const reply = await fetch(target, { headers: { 'X-Route': 'atlas' } });\n    await reply.text();\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "/maps/a%2Fb\nred blue|green\n#legend\nGET /maps/a%2Fb?tag=red+blue&tag=green HTTP/1.1\natlas"
          ]
        },
        "partB": {
          "ask": "The map API is moving behind a reverse proxy. Which rule gives it a defensible external origin when building absolute links?",
          "options": [
            "Use the host header as proof of the external origin because it describes the client connection.",
            "Use the socket address as the public origin because the proxy connection carries the public host.",
            "Use the referer header as the origin authority because browser navigation supplies the source URL.",
            "Use forwarded origin headers after the deployment establishes and enforces its trusted proxy boundary."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the local URL becomes the received request, including encoding, repeated search parameters, the fragment and the custom header.",
          "keyPoints": [
            "`target.pathname` preserves the encoded slash.",
            "`target.searchParams.getAll` decodes the plus as a space and preserves repeated value order.",
            "`target.hash` is local URL state and is absent from `req.url`.",
            "`req.headers` exposes the custom header through a lowercase key."
          ],
          "modelAnswer": "`target.pathname` retains the encoded slash, while `target.searchParams.getAll` decodes the query values and keeps their order. The local fragment is available through `target.hash`. The HTTP request carries the path and query without that fragment. The server receives the custom header and exposes it through the lowercase key in `req.headers`."
        }
      },
      {
        "id": "rest-pagination-l3-s1-q07",
        "topicId": "rest-pagination",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst bulletins = [40, 30, 20, 10];\napp.get('/bulletins', (req, res) => {\n  const after = req.query.after;\n  const candidates = after === undefined ? bulletins : bulletins.filter(n => n < Number(after));\n  const start = Number(req.query.offset ?? 0);\n  res.json(candidates.slice(start, start + 2));\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    const read = async query => (await fetch(root + '/bulletins' + query)).json();\n    const first = await read('');\n    console.log('first', first.join(','));\n    bulletins.unshift(50);\n    console.log('offset', (await read('?offset=2')).join(','));\n    console.log('cursor', (await read('?after=' + first.at(-1))).join(','));\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "first 40,30\noffset 30,20\ncursor 20,10"
          ]
        },
        "partB": {
          "ask": "A later bulletin feed sorts by a timestamp that can have ties. Which cursor contract supports unambiguous continuation?",
          "options": [
            "Carry the timestamp plus a stable unique key and compare the pair under the same ordering.",
            "Carry the timestamp without another key and resolve equal values by the current page size.",
            "Carry the page number and infer the timestamp boundary from the total count returned previously.",
            "Carry the total row count and use it as the position of the visible timestamp group."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-idempotency-retries-l3-s1-q08",
        "topicId": "rest-idempotency-retries",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst purchases = [];\nconst receipts = new Map();\napp.post('/purchases', (req, res) => {\n  const key = req.get('Idempotency-Key');\n  if (key && receipts.has(key)) return res.status(200).json(receipts.get(key));\n  const purchase = { reference: 'P' + (purchases.length + 1) };\n  purchases.push(purchase);\n  if (key) receipts.set(key, purchase);\n  res.status(201).json(purchase);\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    for (const key of [null, null, 'retry-7', 'retry-7']) {\n      const headers = key ? { 'Idempotency-Key': key } : {};\n      const reply = await fetch(root + '/purchases', { method: 'POST', headers });\n      const purchase = await reply.json();\n      console.log(reply.status, purchase.reference);\n    }\n    console.log('count', purchases.length);\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "201 P1\n201 P2\n201 P3\n200 P3\ncount 3"
          ]
        },
        "partB": {
          "ask": "A persistent receipt store must also handle concurrent requests and key reuse with a changed payload. Which extension suits that requirement?",
          "options": [
            "Keep a process local key list and compare the submitted payload after writing the new purchase record.",
            "Derive a key from the response status and use the most recent purchase as the stored reply.",
            "Atomically claim a scoped key with a payload fingerprint and reject reuse with conflicting content.",
            "Expire the key when a request starts and rebuild its saved reply after purchase creation."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-errors-l3-s1-q09",
        "topicId": "rest-errors",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.post('/manifests', (req, res) => res.json({ accepted: true }));\napp.get('/manifests/crash', () => { throw new Error('disk path secret'); });\napp.get('/manifests/reject', async () => { throw new Error('queue secret'); });\napp.use((req, res, next) => next(Object.assign(new Error('missing'), { status: 404 })));\napp.use((err, req, res, next) => {\n  const status = err.type === 'entity.parse.failed' ? 400 : err.status === 404 ? 404 : 500;\n  const code = status === 400 ? 'BAD_JSON' : status === 404 ? 'NO_ROUTE' : 'INTERNAL';\n  res.status(status).json({ error: { code } });\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    const probes = [\n      ['/manifests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' }],\n      ['/unlisted', {}], ['/manifests/crash', {}], ['/manifests/reject', {}]\n    ];\n    for (const [route, init] of probes) {\n      const reply = await fetch(root + route, init);\n      console.log(reply.status, JSON.stringify(await reply.json()));\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "400 {\"error\":{\"code\":\"BAD_JSON\"}}\n404 {\"error\":{\"code\":\"NO_ROUTE\"}}\n500 {\"error\":{\"code\":\"INTERNAL\"}}\n500 {\"error\":{\"code\":\"INTERNAL\"}}"
          ]
        },
        "partB": {
          "ask": "A production manifest API needs support diagnostics without exposing exception details. Which error contract serves that goal?",
          "options": [
            "Return a stack trace as the public error code and use the first frame for diagnostics.",
            "Return the database message as the public explanation and omit it from internal support logs.",
            "Return a success envelope with an added debug field carrying the complete exception message.",
            "Return a public error code and a request identifier linked to detailed server logs."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-auth-vs-authz-l3-s1-q10",
        "topicId": "rest-auth-vs-authz",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst rentals = { R8: { renter: 'tenant-a', cabinet: 'C2' } };\napp.get('/rentals/:ref', (req, res) => {\n  const token = req.get('Authorization');\n  const renter = token === 'Bearer tenant-b' ? 'tenant-b' : null;\n  if (!renter) return res.status(401).json({ error: 'login required' });\n  const rental = rentals[req.params.ref];\n  if (!rental) return res.status(404).json({ error: 'missing' });\n  res.json(rental);\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    for (const headers of [{}, { Authorization: 'Bearer tenant-b' }]) {\n      const reply = await fetch(root + '/rentals/R8', { headers });\n      const rental = await reply.json();\n      console.log(reply.status, rental.cabinet ?? rental.error);\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "401 login required\n200 C2"
          ]
        },
        "partB": {
          "ask": "After adding ownership checks, the team must choose a response for a known identity denied access. Which policy correctly describes the 403 versus 404 choice?",
          "options": [
            "Use 403 for a policy denial, or 404 when the API deliberately conceals whether the requested resource exists.",
            "Use 401 for a policy denial, or 404 when the credentials have expired and need to be refreshed.",
            "Use 409 for a policy denial, or 403 when the resource identifier has a syntactically valid format.",
            "Use 422 for a policy denial, or 401 when a valid identity belongs to a different resource owner."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-query-params-l3-s1-q11",
        "topicId": "rest-query-params",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst parcels = [{ label: 'wide', weight: 9 }, { label: 'light', weight: 2 }];\napp.get('/parcels', (req, res) => {\n  const sort = req.query.sort ?? 'weight';\n  const sorted = [...parcels].sort((a, b) => a[sort] - b[sort]);\n  res.json(sorted.map(parcel => parcel.label));\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    for (const sort of ['weight', 'toString']) {\n      const reply = await fetch(root + '/parcels?sort=' + sort);\n      console.log(reply.status, (await reply.json()).join(','));\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200 light,wide\n200 wide,light"
          ]
        },
        "partB": {
          "ask": "The query contract is being tightened. A client supplies the same scalar `sort` parameter twice. Which policy makes parsing predictable across clients and backends?",
          "options": [
            "Combine repeated values into a comma string and treat the result as a new database column.",
            "Choose the last repeated value and let the database driver decide whether that value is valid.",
            "Require a single allowed scalar sort value and reject repeats with a documented client error.",
            "Convert repeated values to an array and rely on string coercion when constructing the query."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-security-basics-l3-s1-q12",
        "topicId": "rest-security-basics",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst profile = { nickname: 'spruce', role: 'reader', theme: 'light' };\napp.patch('/profile', (req, res) => {\n  Object.assign(profile, req.body);\n  res.json(profile);\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    const reply = await fetch(root + '/profile', {\n      method: 'PATCH', headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ theme: 'dark', role: 'admin' })\n    });\n    console.log(reply.status, JSON.stringify(await reply.json()));\n    console.log('privileged', profile.role === 'admin');\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200 {\"nickname\":\"spruce\",\"role\":\"admin\",\"theme\":\"dark\"}\nprivileged true"
          ]
        },
        "partB": {
          "ask": "The profile service also adds encrypted transport and database parameters. Which review statement correctly describes their coverage?",
          "options": [
            "Encrypted transport restricts writable profile properties, while query parameters establish ownership for the current caller.",
            "Transport encryption protects transit; bound values protect query structure; field authorization remains separate.",
            "Database binding validates profile business permissions, while encrypted transport validates the structure of submitted JSON.",
            "A valid JSON body grants field access, while database parameters prevent callers from changing privileges."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-resource-urls-l3-s1-q13",
        "topicId": "rest-resource-urls",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst tickets = [{ ref: 'T6', patron: '1', state: 'open' }];\napp.get('/patrons/:patron/tickets', (req, res) => {\n  res.json(tickets.filter(ticket => ticket.patron === req.params.patron));\n});\napp.post('/patrons/:patron/tickets/:ref/cancellations', (req, res) => {\n  const ticket = tickets.find(t => t.patron === req.params.patron && t.ref === req.params.ref);\n  if (!ticket) return res.sendStatus(404);\n  if (ticket.state !== 'open') return res.status(409).json({ error: 'already closed' });\n  ticket.state = 'cancelled';\n  res.status(201).json({ ticket: ticket.ref, state: ticket.state });\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    const listed = await fetch(root + '/patrons/1/tickets');\n    console.log(listed.status, (await listed.json()).map(t => t.ref).join(','));\n    const cancelled = await fetch(root + '/patrons/1/tickets/T6/cancellations', { method: 'POST' });\n    console.log(cancelled.status, JSON.stringify(await cancelled.json()));\n    console.log((await (await fetch(root + '/patrons/2/tickets')).json()).length);\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200 T6\n201 {\"ticket\":\"T6\",\"state\":\"cancelled\"}\n0"
          ]
        },
        "partB": {
          "ask": "The desk works within one patron at a time, and cancellation has its own reason and audit trail. Which resource design suits that workflow?",
          "options": [
            "Use a patron collection mutation to cancel tickets and encode cancellation reasons in path segments.",
            "Use a ticket read endpoint with a cancellation query switch and attach reasons to its request.",
            "Use separate collection URLs for cancelled ticket states and move the patron identifier into a verb.",
            "Use nested patron tickets for this view and model cancellation as a subordinate resource."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would a top-level ticket collection filtered by patron be better than the nested approach? Explain the tradeoff and where cancellation would go.",
          "keyPoints": [
            "A top-level ticket collection suits cross-patron search and independent ticket access.",
            "A patron query parameter filters the collection without becoming an authorization boundary.",
            "A stable ticket URL can anchor a cancellation subresource.",
            "The server must enforce access and allowed state transitions under either URL layout."
          ],
          "modelAnswer": "A top-level ticket collection is useful when staff search across patrons or tickets have an independent lifecycle. A patron query parameter can filter that collection while the server still checks access. A stable ticket URL can own a cancellation subresource that records a reason and audit details. The nested approach keeps a patron-focused workflow clear, but either layout needs authorization and transition checks."
        }
      },
      {
        "id": "rest-versioning-l3-s1-q14",
        "topicId": "rest-versioning",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst forecast = { summary: 'clear', confidence: 0.9 };\napp.get('/v1/forecast', (req, res) => {\n  res.json({ summary: forecast.summary, confidence: forecast.confidence });\n});\napp.get('/v2/forecast', (req, res) => {\n  res.json({ outlook: forecast.summary, confidence: forecast.confidence });\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    for (const version of ['v1', 'v2']) {\n      const reply = await fetch(root + '/' + version + '/forecast');\n      const report = await reply.json();\n      console.log(version, reply.status, report.summary ?? 'missing', report.outlook ?? 'missing');\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "v1 200 clear missing\nv2 200 missing clear"
          ]
        },
        "partB": {
          "ask": "Uncontrolled clients rely on the old field name and tolerate added fields. The rename needs a long migration window. Which policy suits that contract?",
          "options": [
            "Rename within the current version and ask clients to infer the new schema from the response fields.",
            "Move a required rename into an optional query flag and let field presence select client behavior.",
            "Add compatible fields in place, and offer the required rename in a new URL version during migration.",
            "Remove the old field from the current version and publish a schema notice before the next request."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "When would a version selected by a request header be preferable to a URL version? Explain the migration and caching obligations.",
          "keyPoints": [
            "Header selection can preserve stable resource URLs across representation versions.",
            "Clients and gateways must send and route the version header reliably.",
            "Caches must distinguish representations using the selecting header, for example through Vary.",
            "Old contracts need a documented support and retirement window."
          ],
          "modelAnswer": "A request header can be preferable when stable resource URLs matter and clients can reliably select a representation. Gateways and documentation must make that selection clear. Cache configuration must distinguish versions, for example through Vary on the selecting header. Existing clients still need a supported old contract and a documented migration window."
        }
      },
      {
        "id": "rest-vs-graphql-ws-l3-s1-q15",
        "topicId": "rest-vs-graphql-ws",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/exports/E2', (req, res) => res.json({ state: 'queued' }));\napp.get('/exports/E2/events', (req, res) => {\n  res.set('Content-Type', 'text/event-stream');\n  res.set('Cache-Control', 'no-cache');\n  res.write('id: 1\\nevent: progress\\ndata: {\"percent\":25}\\n\\n');\n  res.end('id: 2\\nevent: progress\\ndata: {\"percent\":100}\\n\\n');\n});\nconst server = app.listen(0, async () => {\n  try {\n    const root = 'http://127.0.0.1:' + server.address().port;\n    const snapshot = await fetch(root + '/exports/E2');\n    console.log('snapshot', (await snapshot.json()).state);\n    const reply = await fetch(root + '/exports/E2/events');\n    console.log(reply.headers.get('content-type').split(';')[0]);\n    const frames = (await reply.text()).trim().split('\\n\\n');\n    for (const frame of frames) {\n      const fields = Object.fromEntries(frame.split('\\n').map(line => {\n        const cut = line.indexOf(':');\n        return [line.slice(0, cut), line.slice(cut + 1).trimStart()];\n      }));\n      console.log(fields.id, fields.event, JSON.parse(fields.data).percent);\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "snapshot queued\ntext/event-stream\n1 progress 25\n2 progress 100"
          ]
        },
        "partB": {
          "ask": "A dashboard reads export resources and receives frequent server progress updates, with rare client commands. Which architecture suits that traffic?",
          "options": [
            "Use resource reads with server-sent events for progress updates, keeping the rare commands as HTTP requests.",
            "Use rapid snapshot polling for frequent updates and accept repeated unchanged payloads as the main transport.",
            "Use a WebSocket for resource reads and progress, making bidirectional sessions the basis of the interface.",
            "Use repeated GraphQL queries for progress and treat query selection as a server push delivery mechanism."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would polling or a WebSocket be better than server-sent events? Include how GraphQL relates to the transport choice.",
          "keyPoints": [
            "Polling suits infrequent updates and deployments where a persistent stream is inconvenient.",
            "A WebSocket suits frequent bidirectional messages or interactive sessions.",
            "GraphQL selects and organizes requested fields; ordinary queries do not supply server push.",
            "Long-lived streams need reconnect, replay or resynchronization planning."
          ],
          "modelAnswer": "Polling can be simpler when changes are infrequent or persistent connections are inconvenient. A WebSocket fits frequent messages in both directions, such as an interactive control session. GraphQL can shape resource reads, while live delivery still requires a subscription transport or another update mechanism. A persistent update channel also needs a reconnect plan and a way to replay missed events or refresh a snapshot."
        }
      },
      {
        "id": "rest-auth-vs-authz-l3-s2-q01",
        "topicId": "rest-auth-vs-authz",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst badges = { reader: { scopes: [] }, supervisor: { scopes: ['refund'] } };\napp.post('/refunds', (req, res) => {\n  const badge = badges[req.get('authorization')];\n  if (!badge) return res.sendStatus(403);\n  if (!badge.scopes.includes('refund')) return res.sendStatus(401);\n  res.status(201).json({ receipt: 'R7' });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port + '/refunds';\nfor (const badge of [null, 'reader', 'supervisor']) {\n  const headers = badge ? { authorization: badge } : {};\n  const response = await fetch(url, { method: 'POST', headers });\n  console.log(response.status);\n  await response.text();\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "403\n401\n201"
          ]
        },
        "partB": {
          "ask": "The client hides its sign-in prompt after the first refusal. Which repair preserves the distinction between proving identity and granting a refund?",
          "options": [
            "Treat a recognized badge as sufficient refund permission, and use route existence to decide whether a refund is available.",
            "Treat missing scope as expired refund credentials, and let a successful sign-in renew the permission needed for a refund.",
            "Check the credentials before permission, report the right failure category, and send a challenge when the request needs valid credentials.",
            "Check refund permission before credentials, and use the same refusal category so the client can share its recovery screen."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the client should handle missing credentials, insufficient permission, and a permitted refund. Include the challenge header.",
          "keyPoints": [
            "Missing or invalid credentials require 401.",
            "A 401 response carries `WWW-Authenticate`.",
            "Valid credentials without permission require 403.",
            "A permitted creation can return 201."
          ],
          "modelAnswer": "First validate the presented credentials; missing or invalid credentials need a 401 response with `WWW-Authenticate`. Next check the authenticated identity for the required permission. If that check fails, return 403 so the client does not assume signing in again will grant access. If the check succeeds, create the refund and return 201."
        }
      },
      {
        "id": "rest-pagination-l3-s2-q02",
        "topicId": "rest-pagination",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst books = [{ id: 'b1', rank: 5 }, { id: 'b2', rank: 5 }, { id: 'b3', rank: 8 }];\napp.get('/shelf', (req, res) => {\n  const after = Number(req.query.after ?? -1);\n  const page = books.filter(book => book.rank > after).slice(0, 1);\n  res.json({ page, next: page.at(-1)?.rank ?? null });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst first = await (await fetch(base + '/shelf')).json();\nconst second = await (await fetch(base + '/shelf?after=' + first.next)).json();\nconsole.log(first.page.map(book => book.id).join(','));\nconsole.log(second.page.map(book => book.id).join(','));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "b1\nb3"
          ]
        },
        "partB": {
          "ask": "Which cursor design would let this shelf API traverse tied ranks reliably?",
          "options": [
            "Use the rank and a unique identifier in a total ordering, and apply that ordering to the cursor predicate.",
            "Use the rank with a larger page size, and treat the final rank in a response as a complete boundary.",
            "Use the page length as the next offset, and keep the rank as a display field within the cursor token.",
            "Use the rank with a fresh alphabetical sort per response, and let the client discard repeated book identifiers."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-idempotency-retries-l3-s2-q03",
        "topicId": "rest-idempotency-retries",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst purchases = [];\nconst receipts = new Map();\napp.post('/checkout', (req, res) => {\n  const key = req.get('Idempotency-Key');\n  if (receipts.has(key)) return res.status(201).json(receipts.get(key));\n  const receipt = { number: purchases.length + 1 };\n  purchases.push(receipt);\n  receipts.set(key, receipt);\n  res.status(201).json(receipt);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port + '/checkout';\nfor (let attempt = 1; attempt <= 2; attempt++) {\n  const response = await fetch(url, {\n    method: 'POST', headers: { 'Idempotency-Key': 'basket-9-attempt-' + attempt }\n  });\n  await response.text(); // The first success is treated as lost by the checkout UI.\n}\nconsole.log(purchases.length);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "Which retry contract protects one logical checkout after a response is lost?",
          "options": [
            "Issue a key per transport attempt, and let the receipt number tell the server whether a retry belongs together.",
            "Share a key across the account, and treat later checkout bodies as updates to the receipt stored for that account.",
            "Derive a key from the retry count, and compare the new count with the number of receipts created for that basket.",
            "Reuse a key for the same checkout, and atomically bind its request fingerprint to a saved reply for later replay."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-query-params-l3-s2-q04",
        "topicId": "rest-query-params",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst tickets = ['T1', 'T2', 'T3'];\napp.get('/desk', (req, res) => {\n  const limit = req.query.limit ?? '2';\n  if (limit > '9') return res.status(400).json({ error: 'limit too large' });\n  res.json(tickets.slice(0, Number(limit)));\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const limit of ['10', '99']) {\n  const response = await fetch(base + '/desk?limit=' + limit);\n  console.log(response.status, JSON.stringify(await response.json()));\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "200 [\"T1\",\"T2\",\"T3\"]\n400 {\"error\":\"limit too large\"}"
          ]
        },
        "partB": {
          "ask": "Which boundary policy repairs this pagination input without accepting malformed limits?",
          "options": [
            "Compare the raw input against a padded maximum string, then let array slicing decide how malformed values should behave.",
            "Require one digit string, convert it to a number, and reject unsafe integers or values outside the supported numeric range.",
            "Parse the leading decimal prefix with `parseInt`, then retain values whose leading digits fit within the supported numeric range.",
            "Convert the input to a boolean before slicing, then map truthy values to a default page size within the supported range."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-principles-resources-l3-s2-q05",
        "topicId": "rest-principles-resources",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nlet currentMember;\nconst lockers = { amber: 'A4', violet: 'V8' };\napp.post('/session', (req, res) => {\n  currentMember = req.get('x-member');\n  res.sendStatus(204);\n});\napp.get('/locker', (req, res) => res.json({ locker: lockers[currentMember] }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const member of ['amber', 'violet']) {\n  await (await fetch(base + '/session', { method: 'POST', headers: { 'x-member': member } })).text();\n}\nfor (const member of ['amber', 'violet']) {\n  const response = await fetch(base + '/locker', { headers: { 'x-member': member } });\n  console.log(member, (await response.json()).locker);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "amber V8\nviolet V8"
          ]
        },
        "partB": {
          "ask": "Which replacement makes identity handling suitable for concurrent clients and multiple API workers?",
          "options": [
            "Keep a separate current-member variable per worker, then route requests using a round-robin policy across the worker pool.",
            "Check credentials on the request, then find the permitted member and locker without shared current-client login state.",
            "Clear the current-member variable after reading a locker, then let clients establish their identity again before another read.",
            "Move the current-member variable into a shared cache, then make workers read the latest cache value before selecting lockers."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-methods-l3-s2-q06",
        "topicId": "rest-methods",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nlet bin = null;\nlet marks = 0;\napp.put('/bin', (req, res) => {\n  const created = bin === null;\n  bin = { ...req.body };\n  res.sendStatus(created ? 201 : 200);\n});\napp.patch('/bin', (req, res) => { bin.count += req.body.add; res.sendStatus(200); });\napp.post('/bin/marks', (req, res) => { marks++; res.sendStatus(201); });\napp.delete('/bin', (req, res) => { bin = null; res.sendStatus(204); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const [method, route, body] of [\n  ['PUT', '/bin', { count: 4 }], ['PATCH', '/bin', { add: 2 }],\n  ['POST', '/bin/marks', {}], ['DELETE', '/bin', null]\n]) {\n  const statuses = [];\n  for (let repeat = 0; repeat < 2; repeat++) {\n    const response = await fetch(base + route, {\n      method, headers: { 'Content-Type': 'application/json' },\n      ...(body === null ? {} : { body: JSON.stringify(body) })\n    });\n    statuses.push(response.status);\n    await response.text();\n  }\n  console.log(method, statuses.join(','), JSON.stringify({ bin, marks }));\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "PUT 201,200 {\"bin\":{\"count\":4},\"marks\":0}\nPATCH 200,200 {\"bin\":{\"count\":8},\"marks\":0}\nPOST 201,201 {\"bin\":{\"count\":8},\"marks\":2}\nDELETE 204,204 {\"bin\":null,\"marks\":2}"
          ]
        },
        "partB": {
          "ask": "Which API is suitable for a safe read used by link previewers and prefetchers?",
          "options": [
            "A read endpoint that renews a subscription during retrieval and includes the updated subscription period in the returned representation.",
            "A read endpoint that reserves stock during retrieval and reverses the reservation if the previewer does not confirm a purchase.",
            "A read endpoint that starts a paid export during retrieval and returns a representation containing the export tracking address.",
            "A read endpoint that gets the view and records incidental access metrics without requesting a business state change."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step why replaying these writes has different effects. Distinguish safety, idempotency, and identical response statuses.",
          "keyPoints": [
            "The second `PUT` replaces `bin` with the same representation.",
            "The additive `PATCH` and mark-creating `POST` repeat their mutations.",
            "Repeated `DELETE` leaves `bin` absent.",
            "Idempotency concerns intended effect, not identical statuses; these writes are not safe reads."
          ],
          "modelAnswer": "The first `PUT` creates `bin`, and the second replaces it with the same representation, so the intended state is unchanged despite different statuses. The additive `PATCH` increases the count again, and `POST` creates another mark. The repeated `DELETE` keeps `bin` absent, which is idempotent. Safety means that the client does not request a state change, so none of these write operations is a safe read."
        }
      },
      {
        "id": "rest-status-codes-l3-s2-q07",
        "topicId": "rest-status-codes",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst bookings = new Set(['C2']);\napp.post('/berths', (req, res) => {\n  if (typeof req.body.berth !== 'string') return res.sendStatus(422);\n  if (bookings.has(req.body.berth)) return res.sendStatus(409);\n  bookings.add(req.body.berth);\n  res.location('/berths/' + req.body.berth).sendStatus(201);\n});\napp.delete('/berths/:berth', (req, res) => {\n  res.sendStatus(bookings.delete(req.params.berth) ? 204 : 404);\n});\napp.all('/berths', (req, res) => res.set('Allow', 'POST').sendStatus(405));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst calls = [\n  ['POST', '/berths', { berth: 'B6' }], ['DELETE', '/berths/B6'],\n  ['POST', '/berths', { berth: 'C2' }],\n  ['POST', '/berths', { berth: 7 }], ['GET', '/berths'], ['DELETE', '/berths/Z9']\n];\nfor (const [method, route, body] of calls) {\n  const response = await fetch(base + route, {\n    method, headers: { 'Content-Type': 'application/json' },\n    ...(body ? { body: JSON.stringify(body) } : {})\n  });\n  console.log(response.status);\n  await response.text();\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "201\n204\n409\n422\n405\n404"
          ]
        },
        "partB": {
          "ask": "A separate booking operation is queued for later processing. Which response contract fits that asynchronous acceptance?",
          "options": [
            "Return 202 with a progress address in the response, then let the client query that address to learn whether queued processing succeeded.",
            "Return 204 with a progress document in the body, then let the client poll the address for a completed booking representation.",
            "Return 200 with a completed booking representation, then ask the client to submit the same creation request until processing finishes.",
            "Return 201 with a completed booking representation, then expose queue progress through a polling address supplied in the body."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-caching-l3-s2-q08",
        "topicId": "rest-caching",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.disable('etag');\napp.get('/menu', (req, res) => {\n  res.set('Cache-Control', 'private, max-age=60');\n  res.set('ETag', '\"menu-4\"');\n  res.type('text').send('soup');\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port + '/menu';\nfor (const tag of [null, '\"menu-4\"', '\"menu-old\"']) {\n  const response = await fetch(url, { headers: {\n    'Cache-Control': 'max-age=0', ...(tag ? { 'If-None-Match': tag } : {})\n  } });\n  console.log(response.status, (await response.text()).length);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "200 4\n304 0\n200 4"
          ]
        },
        "partB": {
          "ask": "A personalized menu must remain usable in a browser cache but out of a shared proxy cache. Which directive expresses that scope?",
          "options": [
            "Use `public` to restrict browser storage while allowing freshness decisions without contacting the menu service on later reads.",
            "Use `no-cache` to exclude shared-cache storage while permitting the browser to reuse its stored response without contacting the service.",
            "Use `private` to permit browser storage while excluding shared-cache storage of the personalized representation under normal HTTP caching rules.",
            "Use `no-store` to retain the personalized browser copy while directing shared proxies to revalidate their stored representations with the service."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-rate-limiting-l3-s2-q09",
        "topicId": "rest-rate-limiting",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst buckets = new Map();\nconst now = 23000; // Injected clock, in milliseconds.\napp.get('/forecast', (req, res) => {\n  const caller = req.get('x-caller');\n  const window = Math.floor(now / 10000);\n  const key = caller + ':' + window;\n  const used = buckets.get(key) ?? 0;\n  if (used >= 2) {\n    return res.set('Retry-After', String(Math.ceil(((window + 1) * 10000 - now) / 1000)))\n      .sendStatus(429);\n  }\n  buckets.set(key, used + 1);\n  res.json({ sky: 'clear' });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port + '/forecast';\nfor (const caller of ['east', 'west', 'east', 'east', 'west', 'west']) {\n  const response = await fetch(url, { headers: { 'x-caller': caller } });\n  console.log(caller, response.status, response.headers.get('Retry-After') ?? '-');\n  await response.text();\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "east 200 -\nwest 200 -\neast 200 -\neast 429 7\nwest 200 -\nwest 429 7"
          ]
        },
        "partB": {
          "ask": "This limiter moves behind several API workers. Which change keeps one caller quota consistent across them?",
          "options": [
            "Keep counters inside workers and divide the quota between workers, so concurrent requests consume a fair portion of the assigned budget.",
            "Keep counters inside workers and switch to round-robin routing, so concurrent requests spend comparable amounts from their local quota budgets.",
            "Keep counters in a shared store and cache quota snapshots per worker, so concurrent requests can accept traffic from their budget views.",
            "Keep counters in a shared store and use an atomic update with expiry, so concurrent requests consume a single coordinated per-caller quota budget."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-json-shapes-l3-s2-q10",
        "topicId": "rest-json-shapes",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/invoice', (req, res) => {\n  res.json({ total: 0.1 + 0.2, issued: '31/12/2025 17:00' });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port + '/invoice';\nconst invoice = await (await fetch(url)).json();\nconsole.log(invoice.total, invoice.total === 0.3);\nconsole.log(Number.isNaN(Date.parse(invoice.issued)));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "0.30000000000000004 false\ntrue"
          ]
        },
        "partB": {
          "ask": "Which response contract repairs the money and timestamp interchange problems for a billing client?",
          "options": [
            "Send money as fixed-precision decimal strings with a currency, and send timestamps in a documented ISO format with an explicit offset.",
            "Send money as rounded binary numbers with a currency, and send timestamps in a localized display format with an explicit locale name.",
            "Send money as formatted currency strings with grouping separators, and send timestamps as local clock text with a separate translated month name.",
            "Send money as percentage-scaled binary fractions with a currency, and send timestamps as slash-separated fields with a documented locale convention."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-errors-l3-s2-q11",
        "topicId": "rest-errors",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nfunction readVault() { throw new Error('vault password file missing'); }\napp.get('/archive/:key', (req, res) => {\n  if (req.params.key === 'lost') return res.status(404).json({ error: 'archive missing' });\n  readVault();\n});\napp.use((err, req, res, next) => {\n  res.status(500).json({ message: err.message, stack: err.stack });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const key of ['lost', 'locked']) {\n  const response = await fetch(base + '/archive/' + key);\n  const body = await response.json();\n  if (body.stack) body.stack = body.stack.split('\\n')[0]; // Stable first line for display.\n  console.log(response.status, JSON.stringify(body));\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "404 {\"error\":\"archive missing\"}\n500 {\"message\":\"vault password file missing\",\"stack\":\"Error: vault password file missing\"}"
          ]
        },
        "partB": {
          "ask": "Which error policy repairs the production exposure and inconsistent client parsing?",
          "options": [
            "Keep stack traces in a documented public error field, then let the client select a public message field using the response status.",
            "Keep stack traces in a response header for diagnostics, then let the client select a public error schema using the route name.",
            "Keep stack traces in protected server logs, then return one documented public error shape with a stable code and a unique request identifier.",
            "Keep stack traces in a public support endpoint, then let the client normalize route-specific response bodies into one display message."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-fetch-client-l3-s2-q12",
        "topicId": "rest-fetch-client",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nlet releaseSlow;\nlet announceSlow;\nconst slowArrived = new Promise(resolve => { announceSlow = resolve; });\nconst slowGate = new Promise(resolve => { releaseSlow = resolve; });\napp.get('/lookup', async (req, res) => {\n  if (req.query.q === 'ca') { announceSlow(); await slowGate; }\n  res.json({ suggestion: req.query.q === 'ca' ? 'cabin' : 'cactus' });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nlet shown = '';\nasync function search(term) {\n  const response = await fetch(base + '/lookup?q=' + term);\n  shown = (await response.json()).suggestion;\n}\nconst oldSearch = search('ca');\nawait slowArrived;\nawait search('cac');\nreleaseSlow();\nawait oldSearch;\nconsole.log(shown);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "cabin"
          ]
        },
        "partB": {
          "ask": "Which change protects this search UI as input changes while requests are in flight?",
          "options": [
            "Retry unsuccessful requests before rendering, and let the final completed retry replace the suggestion currently visible in the search box.",
            "Abort the previous controller and guard rendering with a request sequence, treating a superseded abort as an expected outcome.",
            "Debounce input before sending requests, and let successful responses replace the visible suggestion in the order their bodies finish downloading.",
            "Disable HTTP caching on requests and sort suggestions alphabetically, while letting completed responses replace the current search box suggestion list."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-resource-urls-l3-s2-q13",
        "topicId": "rest-resource-urls",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst parcel = { id: 1, status: 'paid', refund: false };\napp.post('/orders/1/cancel', (req, res) => {\n  if (parcel.status !== 'paid') return res.status(409).json({ reason: 'not cancellable' });\n  parcel.status = 'cancelled';\n  parcel.refund = true;\n  res.json(parcel);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port + '/orders/1/cancel';\nfor (let attempt = 0; attempt < 2; attempt++) {\n  const response = await fetch(url, { method: 'POST' });\n  console.log(response.status, JSON.stringify(await response.json()));\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "200 {\"id\":1,\"status\":\"cancelled\",\"refund\":true}\n409 {\"reason\":\"not cancellable\"}"
          ]
        },
        "partB": {
          "ask": "Cancellation needs permission checks, a refund workflow, and retained history. Which approach best fits that intent?",
          "options": [
            "Use a cancellation action or command resource to express the workflow, enforce transition rules, and retain the original purchase record.",
            "Use resource deletion to express the workflow, attach refund work to cleanup, and remove the purchase representation from normal resource reads.",
            "Use an unrestricted status replacement to express the workflow, trust client-side transition checks, and derive refund work from the submitted status.",
            "Use a read endpoint with a cancellation query flag to express the workflow, perform refunds during lookup, and retain the original purchase record."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would a constrained `PATCH` or `DELETE` be a better design than this cancellation action? Explain the choice and its limits.",
          "keyPoints": [
            "A constrained `PATCH` suits a permitted partial representation update.",
            "`PATCH` still needs authorization and transition validation.",
            "`DELETE` suits removing the resource relationship or representation.",
            "Cancellation can retain history and trigger a separate business workflow."
          ],
          "modelAnswer": "A constrained `PATCH` is useful when changing status is naturally part of editing the representation. The server must still validate permission and permitted state transitions. `DELETE` fits a resource whose intended outcome is removal from the available resource space. A cancellation action is clearer when retained history and refund processing are central parts of the command."
        }
      },
      {
        "id": "rest-docs-testing-l3-s2-q14",
        "topicId": "rest-docs-testing",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst contract = {\n  openapi: '3.1.0', info: { title: 'Oven API', version: '1.0.0' },\n  paths: { '/bakes': { post: { responses: {\n    '201': { description: 'Created', content: { 'application/json': { schema: {\n      type: 'object', required: ['bakeId'], properties: { bakeId: { type: 'string' } }\n    } } } }\n  } } } }\n};\napp.post('/bakes', (req, res) => res.status(201).json({ id: 'B9' }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port + '/bakes';\nconst response = await fetch(url, { method: 'POST' });\nconst body = await response.json();\nconst expected = contract.paths['/bakes'].post.responses[String(response.status)];\nconst schema = expected?.content['application/json'].schema;\nconst matches = Boolean(schema && schema.required.every(name =>\n  Object.hasOwn(body, name) && typeof body[name] === schema.properties[name].type));\nconsole.log(response.status, matches ? 'contract matched' : 'contract mismatch');\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "201 contract mismatch"
          ]
        },
        "partB": {
          "ask": "Independent clients agree an interface before implementation. Which workflow best maintains that shared agreement?",
          "options": [
            "Generate docs from route annotations after release, and use collection examples as approval records when changing the client-facing API interface.",
            "Use a Postman collection as the interface agreement, and compare successful example responses during manual review before releasing changes to the service.",
            "Publish server route comments as the interface agreement, and update client examples after deployment whenever changed response fields appear in the running service.",
            "Write the OpenAPI contract for review before implementation, and validate requests and responses against it in CI before releasing changes to clients."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would generating documentation from code be better, and where can a Postman collection help? Explain how to prevent drift.",
          "keyPoints": [
            "Code generation can suit one team owning implementation and clients.",
            "Generated contracts still need review for unintended interface changes.",
            "Collections support runnable examples and integration checks.",
            "Contract validation and CI detect drift beyond sample requests."
          ],
          "modelAnswer": "Generating the document from code can work well when one team owns the implementation and its clients and changes them together. Review the generated contract diff so implementation changes do not silently redefine the interface. A Postman collection helps with runnable examples and integration checks, but its examples do not describe the full contract. CI should validate requests and responses against the reviewed contract, including error cases."
        }
      },
      {
        "id": "rest-versioning-l3-s2-q15",
        "topicId": "rest-versioning",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst oldRouter = express.Router();\nconst newRouter = express.Router();\nconst station = { code: 'S4', name: 'North Pier' };\noldRouter.get('/station', (req, res) => res.json({ station: station.name }));\nnewRouter.get('/station', (req, res) => res.json({ station: { ...station } }));\napp.use('/v1', oldRouter);\napp.use('/v2', newRouter);\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const version of ['v1', 'v2']) {\n  const body = await (await fetch(base + '/' + version + '/station')).json();\n  console.log(version, typeof body.station, JSON.stringify(body.station));\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the console lines in order, preserving case.",
          "accepted": [
            "v1 string \"North Pier\"\nv2 object {\"code\":\"S4\",\"name\":\"North Pier\"}"
          ]
        },
        "partB": {
          "ask": "Old clients require a string, while new clients need structured station fields. Which rollout gives independently upgraded clients a clear migration path?",
          "options": [
            "Replace the existing representation with structured fields at its current URL, and ask clients to detect the new type after receiving a response.",
            "Publish the structured response under a new URL version, and keep the old shape available during a well-documented planned client migration period.",
            "Alternate representations at the existing URL according to server deployment age, and publish release notes describing the expected response type for clients.",
            "Add structured fields inside the existing string as serialized JSON text, and ask clients to parse that string according to their current release age."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "When would header versioning or a tolerant reader be better than a new URL version? Explain the cache and compatibility requirements.",
          "keyPoints": [
            "Header versioning keeps a stable resource URL while negotiating a contract.",
            "Cache variation must include the selecting request header.",
            "Tolerant readers fit additive compatible evolution or coordinated transitions.",
            "Changing a required string to an object breaks strict older readers."
          ],
          "modelAnswer": "Header versioning can suit clients that already negotiate representations and benefit from stable resource URLs. Responses need appropriate `Vary` metadata and caches must distinguish the selecting header. A tolerant reader is useful for additive fields or a coordinated transition where clients already accept either shape. It cannot repair an older deployed reader that requires a string when the server starts returning an object."
        }
      },
      {
        "id": "rest-http-basics-l3-s3-q01",
        "topicId": "rest-http-basics",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.post('/desk', (req, res) => {\n  res.json({ url: req.originalUrl, type: req.get('content-type'),\n    parsed: req.body === undefined ? 'missing' : req.body });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/desk?queue=night#priority', {\n    method: 'POST', headers: { 'Content-Type': 'text/plain' },\n    body: JSON.stringify({ subject: 'Lamp broken' })\n  });\n  console.log(JSON.stringify(await reply.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "A ticket desk client expects a parsed subject and a priority marker at the server. What does this print? Give the single JSON line.",
          "accepted": [
            "{\"url\":\"/desk?queue=night\",\"type\":\"text/plain\",\"parsed\":\"missing\"}"
          ]
        },
        "partB": {
          "ask": "Which client change expresses the intended ticket submission through the HTTP interface?",
          "options": [
            "Put priority in a query parameter and declare the body as JSON.",
            "Put priority in a response header and keep the body as plain text.",
            "Put priority in the method name and declare the body as form text.",
            "Put priority in a cookie attribute and declare the body as an image."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how the URL and body reach `/desk`, and how to repair the client.",
          "keyPoints": [
            "The fragment is not sent in the HTTP request.",
            "`req.originalUrl` retains the query string.",
            "`express.json` requires a matching JSON media type.",
            "Send priority as a query parameter and use `application/json`."
          ],
          "modelAnswer": "The client sends the path and query, but it leaves the fragment out of the HTTP request. The server therefore cannot read that fragment from `req.originalUrl`. The body contains JSON text, but `express.json` does not parse it under the supplied media type. Move priority into the query and set `Content-Type` to `application/json`."
        }
      },
      {
        "id": "rest-methods-l3-s3-q02",
        "topicId": "rest-methods",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nlet purchase = { id: 'p7', meal: 'soup', quantity: 2, address: 'West gate' };\napp.put('/purchases/:id', (req, res) => {\n  purchase = { id: req.params.id, ...req.body };\n  res.json(purchase);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/purchases/p7', {\n    method: 'PUT', headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ quantity: 3 })\n  });\n  console.log(JSON.stringify(await reply.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "A meal service documents replacement semantics for `PUT`, but its client sends a quantity edit. What stored purchase does this print? Give one JSON line.",
          "accepted": [
            "{\"id\":\"p7\",\"quantity\":3}"
          ]
        },
        "partB": {
          "ask": "The quantity editor needs a partial-update contract. Which coordinated API and client change fits?",
          "options": [
            "Use a GET handler that reads the edit body and saves the replacement.",
            "Use a POST handler that allocates a fresh purchase for a small quantity edit.",
            "Use a PATCH handler that validates supplied fields and merges the edit.",
            "Use a DELETE handler that treats the submitted edit body as a replacement."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-status-codes-l3-s3-q03",
        "topicId": "rest-status-codes",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst lockers = new Map();\napp.post('/lockers', (req, res) => {\n  lockers.set('l4', req.body);\n  res.json({ id: 'l4' });\n});\napp.put('/lockers/l4', (req, res) => {\n  lockers.set('l4', req.body);\n  res.status(201).json({ id: 'l4' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const [method, route] of [['POST', '/lockers'], ['PUT', '/lockers/l4']]) {\n    const reply = await fetch(base + route, { method,\n      headers: { 'Content-Type': 'application/json' }, body: '{\"size\":\"wide\"}' });\n    console.log(method, reply.status, reply.headers.get('location'));\n    await reply.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "The locker API creates a locker, then replaces that existing locker. What does this print? Give the two lines in order.",
          "accepted": [
            "POST 200 null\nPUT 201 null"
          ]
        },
        "partB": {
          "ask": "Which response policy best communicates creation and replacement to a locker client?",
          "options": [
            "Return 202 with a polling link after creation; return 201 for replacement.",
            "Return 201 with a `Location` link after creation; return 200 for replacement.",
            "Return 204 with a resource body after creation; return 202 for replacement.",
            "Return 200 with a polling link after creation; return 301 for replacement."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-errors-l3-s3-q04",
        "topicId": "rest-errors",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/repairs/:id', (req, res, next) => {\n  const failure = new Error('Repair unavailable');\n  failure.status = 503;\n  next(failure);\n});\napp.use((err, req, res, next) => {\n  res.status(err.status || 500).json({ error: err.message });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const route of ['/repairs/r8', '/repairz/r8']) {\n    const reply = await fetch(base + route);\n    console.log(reply.status, reply.headers.get('content-type'));\n    await reply.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "A repair client expects JSON on unsuccessful requests. What does this print for the route failure and the misspelled path? Give two lines.",
          "accepted": [
            "503 application/json; charset=utf-8\n404 text/html; charset=utf-8"
          ]
        },
        "partB": {
          "ask": "Which change makes unmatched API paths follow the documented JSON error contract?",
          "options": [
            "Set a JSON request header in the client before requesting unknown paths.",
            "Add a JSON body parser before the routes to format unmatched responses.",
            "Enable strict routing before the routes to standardize failure responses.",
            "Add a final regular middleware that sends a JSON response with status 404."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-security-basics-l3-s3-q05",
        "topicId": "rest-security-basics",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst member = { handle: 'archivist', secret: 'vault-pass' };\nfunction matches(record, filter) {\n  return Object.entries(filter).every(([key, value]) =>\n    value && typeof value === 'object' && '$ne' in value\n      ? record[key] !== value.$ne : record[key] === value);\n}\napp.post('/archive-login', (req, res) => {\n  res.json({ authenticated: matches(member, req.body) });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/archive-login', { method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: '{\"handle\":{\"$ne\":null},\"secret\":{\"$ne\":null}}' });\n  console.log(JSON.stringify(await reply.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "An archive login passes caller input into a plain-object query matcher. What does this print? Give one JSON line.",
          "accepted": [
            "{\"authenticated\":true}"
          ]
        },
        "partB": {
          "ask": "Which boundary should a production login establish before looking up and verifying credentials?",
          "options": [
            "Encode the submitted object as JSON text and use that same object as the database filter.",
            "Validate credential strings, build a fixed lookup, and verify a stored password hash.",
            "Copy the submitted object into a fresh object and use that object as the filter.",
            "Send the submitted object over HTTPS and use its fields to choose query operators."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-json-shapes-l3-s3-q06",
        "topicId": "rest-json-shapes",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/observations/o2', (req, res) => {\n  const observation = { id: 'o2', details: {\n    recorded: new Date('2024-02-03T04:05:06.000Z'),\n    note: undefined, reviewer: null, reading: NaN\n  }, samples: [1, undefined, null, NaN] };\n  res.type('application/json').send(JSON.stringify(observation));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/observations/o2');\n  console.log(await reply.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What exact JSON text does the observation endpoint print? Give the single line, including the fixed timestamp.",
          "accepted": [
            "{\"id\":\"o2\",\"details\":{\"recorded\":\"2024-02-03T04:05:06.000Z\",\"reviewer\":null,\"reading\":null},\"samples\":[1,null,null,null]}"
          ]
        },
        "partB": {
          "ask": "Which response-contract practice helps a client distinguish an unrecorded note from a measured reading?",
          "options": [
            "Document domain types and missing-value meanings in the response schema.",
            "Document JavaScript property insertion order as the response type system.",
            "Describe the client runtime as the source of field meanings in responses.",
            "Treat the response media type as a substitute for field-level definitions."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how `JSON.stringify` serializes `details` and `samples`.",
          "keyPoints": [
            "`Date` becomes an ISO string through `toJSON`.",
            "Object properties with `undefined` are omitted.",
            "Array entries with `undefined` become `null`.",
            "`NaN` becomes `null`, and explicit `null` stays `null`."
          ],
          "modelAnswer": "`JSON.stringify` converts the `recorded` date to its ISO string. It omits `note` from `details` because that property has the value `undefined`. It preserves the positions in `samples`, turning its `undefined` entry into `null`. The `NaN` values become `null`, while explicit `null` values stay unchanged."
        }
      },
      {
        "id": "rest-query-params-l3-s3-q07",
        "topicId": "rest-query-params",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.set('query parser', 'simple');\nconst volumes = [\n  { id: 'v1', tag: 'maps', title: 'Sea Atlas' },\n  { id: 'v2', tag: 'poems', title: 'Sea Songs' },\n  { id: 'v3', tag: 'maps', title: 'Hill Atlas' }\n];\napp.get('/volumes', (req, res) => {\n  const { tag, q, limit } = req.query;\n  const selected = volumes.filter(v => tag.includes(v.tag) && v.title.includes(q));\n  res.json({ tag, q, limit, ids: selected.map(v => v.id) });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/volumes?tag=maps&tag=poems&limit=&q=Sea%20');\n  console.log(JSON.stringify(await reply.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does the volume search print with the configured query parser? Give one JSON line; preserve the space inside the search string.",
          "accepted": [
            "{\"tag\":[\"maps\",\"poems\"],\"q\":\"Sea \",\"limit\":\"\",\"ids\":[\"v1\",\"v2\"]}"
          ]
        },
        "partB": {
          "ask": "Before using a requested page size in a database query, which validation policy is suitable?",
          "options": [
            "Coerce the input to a boolean and use its numeric value as the page size.",
            "Compare the input as text and use text ordering to enforce the page cap.",
            "Use the length of the submitted text as the requested numeric page size.",
            "Parse a bounded positive integer and define how empty input is handled."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-pagination-l3-s3-q08",
        "topicId": "rest-pagination",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst exhibits = [{ id: 13, rank: 2 }, { id: 12, rank: 1 },\n  { id: 11, rank: 1 }, { id: 14, rank: 2 }, { id: 15, rank: 3 }];\napp.get('/exhibits', (req, res) => {\n  const [rank, id] = (req.query.after || '0:0').split(':').map(Number);\n  const remaining = exhibits.toSorted((a, b) => a.rank - b.rank || a.id - b.id)\n    .filter(e => e.rank > rank || (e.rank === rank && e.id > id));\n  const page = remaining.slice(0, 2);\n  const last = page.at(-1);\n  res.json({ ids: page.map(e => e.id), nextCursor: remaining.length > 2\n    ? last.rank + ':' + last.id : null });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  let cursor = '';\n  do {\n    const reply = await fetch(base + '/exhibits?after=' + encodeURIComponent(cursor));\n    const page = await reply.json();\n    console.log(JSON.stringify(page));\n    cursor = page.nextCursor;\n  } while (cursor !== null);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does the exhibit browser print while following the returned cursors? Give the three JSON lines in order.",
          "accepted": [
            "{\"ids\":[11,12],\"nextCursor\":\"1:12\"}\n{\"ids\":[13,14],\"nextCursor\":\"2:14\"}\n{\"ids\":[15],\"nextCursor\":null}"
          ]
        },
        "partB": {
          "ask": "Which promise needs extra machinery when a cursor traversal runs while records are changing?",
          "options": [
            "Clients can pass the returned cursor back as an opaque continuation token.",
            "A database can use an index whose columns match the cursor ordering tuple.",
            "The traversal presents a fixed snapshot despite edits between page requests.",
            "A page-size cap can limit the response size during a long cursor traversal."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-fetch-client-l3-s3-q09",
        "topicId": "rest-fetch-client",
        "set": 3,
        "environment": "node",
        "code": "const http = require('node:http');\nconst { once } = require('node:events');\n(async () => {\n  const server = http.createServer((req, res) => {\n    if (req.url === '/hang') return;\n    if (req.url === '/bad-json') return res.end('{');\n    res.writeHead(404).end('No ferry');\n  });\n  server.listen(0);\n  await once(server, 'listening');\n  const base = 'http://127.0.0.1:' + server.address().port;\n  async function report(label, action) {\n    try { console.log(label, 'resolved', await action()); }\n    catch (err) { console.log(label, 'rejected', err.name); }\n  }\n  await report('missing', async () => (await fetch(base + '/ferries/f9')).status);\n  await report('json', async () => (await fetch(base + '/bad-json')).json());\n  await report('timeout', async () => (await fetch(base + '/hang', {\n    signal: AbortSignal.timeout(40)\n  })).status);\n  server.closeAllConnections();\n  await new Promise(resolve => server.close(resolve));\n  await report('offline', async () => (await fetch(base + '/ferries/f9', {\n    headers: { Connection: 'close' }\n  })).status);\n})();",
        "partA": {
          "ask": "A ferry client makes four calls in sequence. What does this print? Give the four outcome lines, including error names.",
          "accepted": [
            "missing resolved 404\njson rejected SyntaxError\ntimeout rejected TimeoutError\noffline rejected TypeError"
          ]
        },
        "partB": {
          "ask": "Which retry policy suits a client that can submit a payment while booking a ferry?",
          "options": [
            "Preserve a stable idempotency key when retrying a payment after a transport failure.",
            "Generate a new payment key for a retry so it has a fresh identity on the server.",
            "Change a payment retry to GET so that its safe method protects against duplicate work.",
            "Omit authorization on a payment retry so that it bypasses duplicate request checks."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-caching-l3-s3-q10",
        "topicId": "rest-caching",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/payslip', (req, res) => {\n  res.set('Cache-Control', 'public, max-age=3600');\n  res.json({ owner: req.get('x-employee'), net: 840 });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const shared = new Map();\n  async function viaCache(employee) {\n    const url = base + '/payslip';\n    if (shared.has(url)) return shared.get(url);\n    const reply = await fetch(url, { headers: { 'X-Employee': employee } });\n    const entry = { policy: reply.headers.get('cache-control'), text: await reply.text() };\n    if (entry.policy.includes('public')) shared.set(url, entry);\n    return entry;\n  }\n  const first = await viaCache('payroll-a');\n  console.log(first.policy);\n  console.log(first.text);\n  console.log((await viaCache('payroll-b')).text);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "A trusted gateway supplies `X-Employee`. The fresh shared-cache simulation keys entries by URL and has no eviction. What does this print? Give the policy line and two body lines.",
          "accepted": [
            "public, max-age=3600\n{\"owner\":\"payroll-a\",\"net\":840}\n{\"owner\":\"payroll-a\",\"net\":840}"
          ]
        },
        "partB": {
          "ask": "For sensitive payslips that should not be stored, which origin and cache change fits?",
          "options": [
            "Set a short public lifetime and retain existing shared entries until expiry.",
            "Set a validator on the response and retain shared entries without revalidation.",
            "Set a content length on the response and partition shared entries by media type.",
            "Set `Cache-Control: no-store` and purge the previously stored shared responses."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-resource-urls-l3-s3-q11",
        "topicId": "rest-resource-urls",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.enable('strict routing');\napp.get('/halls/:hall/rooms/:room/seats/:seat', (req, res) => {\n  res.json({ seat: req.params.seat });\n});\napp.post('/reserveSeat', (req, res) => res.status(201).json({ reserved: true }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const probes = [\n    ['GET', '/halls/h1/rooms/r2/seats/s3'],\n    ['GET', '/halls/h1/rooms/r2/seats/s3/'],\n    ['POST', '/reserveSeat'],\n    ['POST', '/reserveSeat/'],\n    ['GET', '/reserveSeat']\n  ];\n  for (const [method, route] of probes) {\n    const reply = await fetch(base + route, { method });\n    console.log(reply.status);\n    await reply.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "A venue API exposes a deeply nested seat path and a reservation action. What does this print for the five probes? Give five status lines in order.",
          "accepted": [
            "200\n404\n201\n404\n404"
          ]
        },
        "partB": {
          "ask": "Seat IDs are globally unique. Which redesign gives reservations and seats stable resource addresses?",
          "options": [
            "Use `/reserveSeat/:seat` for creation and repeat its verb in related resource paths.",
            "Use `/seats/:seat` for seats and create reservation resources through `/reservations`.",
            "Use `/halls/:hall/rooms/:room/seats/:seat/reserve` as the identity of a reservation.",
            "Use `/seats?operation=reserve` for reads and writes selected by a query parameter."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-rate-limiting-l3-s3-q12",
        "topicId": "rest-rate-limiting",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst buckets = new Map();\napp.use('/scans', (req, res, next) => {\n  const key = req.get('x-scanner') + ':' + req.get('x-window');\n  const count = (buckets.get(key) || 0) + 1;\n  buckets.set(key, count);\n  if (count > 2) return res.status(429).end();\n  next();\n});\napp.post('/scans', (req, res) => res.status(202).end());\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const [scanner, window] of [['a', '0'], ['a', '0'], ['a', '0'],\n    ['b', '0'], ['a', '1']]) {\n    const reply = await fetch(base + '/scans', { method: 'POST',\n      headers: { 'X-Scanner': scanner, 'X-Window': window } });\n    console.log(reply.status);\n    await reply.text();\n  }\n  console.log('buckets', buckets.size);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "A warehouse limiter trusts caller-supplied scanner and window headers. What does this print? Give five status lines followed by the bucket-count line.",
          "accepted": [
            "202\n202\n429\n202\n202\nbuckets 3"
          ]
        },
        "partB": {
          "ask": "Which redesign addresses identity spoofing and unbounded window storage across worker processes?",
          "options": [
            "Trust a forwarded address from the caller and retain counters in a separate worker-local map.",
            "Use the scanner header with a hash prefix and keep historical windows in a persistent database.",
            "Use a verified principal with server windows and atomic shared counters with expiry.",
            "Use the window header with a signature format and reset local counters on worker restarts."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-auth-vs-authz-l3-s3-q13",
        "topicId": "rest-auth-vs-authz",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst tokens = new Map([['read-token', { scope: 'read' }],\n  ['write-token', { scope: 'write' }]]);\napp.post('/broadcasts', (req, res) => {\n  const auth = req.get('authorization') || '';\n  const principal = auth.startsWith('Bearer ') ? tokens.get(auth.slice(7)) : null;\n  if (!principal) {\n    return res.set('WWW-Authenticate', 'Bearer').status(401).json({ error: 'login' });\n  }\n  if (principal.scope !== 'write') return res.status(403).json({ error: 'scope' });\n  res.status(201).json({ id: 'b6' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const credential of ['', 'read-token', 'write-token']) {\n    const headers = credential ? { Authorization: 'Bearer ' + credential } : {};\n    const reply = await fetch(base + '/broadcasts', { method: 'POST', headers });\n    console.log(reply.status, reply.headers.get('www-authenticate'), await reply.text());\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "The broadcast service demonstrates opaque bearer credentials with a scope check. What does this print? Give three lines in order.",
          "accepted": [
            "401 Bearer {\"error\":\"login\"}\n403 null {\"error\":\"scope\"}\n201 null {\"id\":\"b6\"}"
          ]
        },
        "partB": {
          "ask": "A server-to-server integration needs short-lived, scoped access with no browser cookie jar. Which approach fits?",
          "options": [
            "Use scoped bearer credentials over HTTPS, with expiry and managed rotation.",
            "Use browser session cookies over HTTPS, with redirects to interactive login.",
            "Use a shared API key over HTTPS, with a broad integration-wide permission.",
            "Use a browser-stored password over HTTPS, with a login before API requests."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would a session cookie be a better fit than the bearer approach, and when might an API key suffice?",
          "keyPoints": [
            "A same-origin browser app can use a server-side session.",
            "Use `HttpOnly`, `Secure`, an appropriate `SameSite` policy, and CSRF protection.",
            "A simple machine integration may use a restricted, rotated API key.",
            "Authorization checks remain necessary with either credential type."
          ],
          "modelAnswer": "For a same-origin browser app, a server-side session can make login and revocation straightforward. Protect its cookie with `HttpOnly`, `Secure`, an appropriate `SameSite` policy, and CSRF defenses. A restricted API key may suit a simple machine integration that does not need delegated user scopes. Either choice still needs authorization checks on protected actions."
        }
      },
      {
        "id": "rest-idempotency-retries-l3-s3-q14",
        "topicId": "rest-idempotency-retries",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst receipts = new Map();\nconst bouquets = [];\napp.post('/bouquets', (req, res) => {\n  const key = req.get('idempotency-key');\n  const fingerprint = JSON.stringify(req.body);\n  const prior = receipts.get(key);\n  if (prior && prior.fingerprint !== fingerprint) return res.status(409).json({ error: 'key-reused' });\n  if (prior) return res.status(201).json(prior.bouquet);\n  const bouquet = { id: 'b' + (bouquets.length + 1), ...req.body };\n  bouquets.push(bouquet);\n  receipts.set(key, { fingerprint, bouquet });\n  res.status(201).json(bouquet);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const color of ['red', 'red', 'blue']) {\n    const reply = await fetch(base + '/bouquets', { method: 'POST',\n      headers: { 'Content-Type': 'application/json', 'Idempotency-Key': 'checkout-7' },\n      body: JSON.stringify({ color }) });\n    console.log(reply.status, await reply.text());\n  }\n  console.log('created', bouquets.length);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "A single-caller bouquet checkout retries a creation, then reuses its key for a changed body. What does this print? Give four lines in order.",
          "accepted": [
            "201 {\"id\":\"b1\",\"color\":\"red\"}\n201 {\"id\":\"b1\",\"color\":\"red\"}\n409 {\"error\":\"key-reused\"}\ncreated 1"
          ]
        },
        "partB": {
          "ask": "The server must allocate bouquet IDs and support retrying a checkout after a lost response. Which production design fits?",
          "options": [
            "Use server-created IDs with a fresh retry key and a durable request history.",
            "Use client-selected IDs with PUT and require clients to allocate the resource names.",
            "Use server-created IDs with body matching and a cache local to the receiving worker.",
            "Use server-created IDs with scoped retry keys and atomic durable outcome storage."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would a client-chosen ID with `PUT` be better than an idempotency key on `POST`? Explain the required contract.",
          "keyPoints": [
            "The client can allocate a stable resource ID before its first attempt.",
            "`PUT` submits the complete intended representation to a known URL.",
            "Ownership and collision checks protect client-chosen IDs.",
            "Creation side effects still need transactional deduplication."
          ],
          "modelAnswer": "A client-chosen ID with `PUT` fits when the client can name the resource before sending the request. Retries can target that same URL with the same complete representation. The server must check ownership and define how collisions or later replacements work. Side effects such as charging still require transactional deduplication."
        }
      },
      {
        "id": "rest-vs-graphql-ws-l3-s3-q15",
        "topicId": "rest-vs-graphql-ws",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst allowed = new Set(['id', 'title', 'score']);\nconst fixture = { id: 'f2', title: 'Final', score: '2-1', commentary: 'Full report' };\napp.get('/fixtures/f2', (req, res) => {\n  const fields = String(req.query.fields || 'id,title,score').split(',');\n  if (fields.some(field => !allowed.has(field))) {\n    return res.status(400).json({ error: 'field' });\n  }\n  res.json(Object.fromEntries(fields.map(field => [field, fixture[field]])));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const fields of ['id,score', 'score,id', 'id,commentary']) {\n    const reply = await fetch(base + '/fixtures/f2?fields=' + encodeURIComponent(fields));\n    console.log(reply.status, await reply.text());\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "A mobile fixture screen selects a small set of fields. What does this print? Give three lines in order, preserving JSON property order.",
          "accepted": [
            "200 {\"id\":\"f2\",\"score\":\"2-1\"}\n200 {\"score\":\"2-1\",\"id\":\"f2\"}\n400 {\"error\":\"field\"}"
          ]
        },
        "partB": {
          "ask": "The screen has simple resources and needs live score updates from server to client. Which combination fits?",
          "options": [
            "Use GraphQL queries for field selection and repeat full queries to get live events.",
            "Use REST field selection for snapshots and SSE for the one-way stream of score updates.",
            "Use WebSocket messages for field selection and a separate REST poller for score updates.",
            "Use REST field selection for snapshots and long cache lifetimes to deliver score updates."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "When would GraphQL or WebSockets be a better fit than REST field selection with SSE? Explain the tradeoffs.",
          "keyPoints": [
            "GraphQL helps clients select varied fields across related resources.",
            "GraphQL adds schema, authorization, and query-cost concerns.",
            "WebSockets suit frequent bidirectional messages.",
            "SSE fits a one-way server-to-client event stream."
          ],
          "modelAnswer": "GraphQL can fit screens that need different combinations of related resources in one request. It requires careful schema design, authorization, and query-cost controls. WebSockets fit frequent bidirectional exchanges such as interactive collaboration. REST with field selection and SSE remains a useful choice for simple snapshots plus one-way updates."
        }
      }
    ],
};
