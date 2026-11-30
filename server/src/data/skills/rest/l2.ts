// REST, level 2 (intermediate): 3 sets of 18 questions (one file of Node code per question, run with Node 22 and Express 5).
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const REST_LEVEL_2: QuestionBank = {
  skillId: "rest",
  level: 2,
  questions: [
      {
        "id": "rest-http-basics-l2-s1-q01",
        "topicId": "rest-http-basics",
        "set": 1,
        "environment": "node",
        "code": "const http = require('node:http');\nconst target = new URL('/parcels/4?view=label#stamp', 'http://example.test');\nconsole.log(target.pathname, target.search, target.hash);\nconst server = http.createServer((req, res) => {\n  console.log(req.method + ' ' + req.url, req.headers['x-depot']);\n  res.end('received');\n});\nserver.listen(0, async () => {\n  target.host = '127.0.0.1:' + server.address().port;\n  const reply = await fetch(target, { headers: { 'X-Depot': 'north' } });\n  await reply.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "/parcels/4 ?view=label #stamp\nGET /parcels/4?view=label north"
          ]
        },
        "partB": {
          "ask": "Which statement describes an HTTP response header?",
          "options": [
            "An HTTP response header carries metadata about the response.",
            "An HTTP response header supplies path segments for routing.",
            "An HTTP response header stores the server implementation code.",
            "An HTTP response header defines client JavaScript variable names."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how `target` produces the first line and how `fetch` produces the server line.",
          "keyPoints": [
            "`URL` separates the path, query string and fragment.",
            "`pathname`, `search` and `hash` retain their respective delimiters.",
            "`fetch` sends the path and query string but omits the fragment.",
            "`req.headers` exposes the custom header under a lowercase key."
          ],
          "modelAnswer": "`URL` splits `target` into a path, query string and fragment, which form the first line. The host changes to the local server before `fetch` runs. The request target contains the path and query string, while the fragment stays on the client. The server prints the method, request target and value of `x-depot`."
        }
      },
      {
        "id": "rest-principles-resources-l2-s1-q02",
        "topicId": "rest-principles-resources",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst manifest = [{ id: 7, parcel: 'atlas' }];\napp.use((req, res, next) => {\n  if (req.get('Authorization') !== 'Bearer desk') return res.sendStatus(401);\n  next();\n});\napp.get('/orders/:id', (req, res) => res.json(manifest.find(p => p.id === Number(req.params.id))));\napp.get('/orders', (req, res) => res.json(manifest));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const first = await fetch(base + '/orders/7', { headers: { Authorization: 'Bearer desk' } });\n  console.log(first.status, JSON.stringify(await first.json()));\n  const second = await fetch(base + '/orders');\n  console.log(second.status);\n  const third = await fetch(base + '/orders', { headers: { Authorization: 'Bearer desk' } });\n  console.log(third.status, JSON.stringify(await third.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "200 {\"id\":7,\"parcel\":\"atlas\"}\n401\n200 [{\"id\":7,\"parcel\":\"atlas\"}]"
          ]
        },
        "partB": {
          "ask": "What does a resource mean in a REST API?",
          "options": [
            "A resource is a database table exposed through its storage filename.",
            "A resource is a server process assigned to an individual connection.",
            "A resource is a named concept exposed through its representations.",
            "A resource is a client component identified by its rendering template."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-methods-l2-s1-q03",
        "topicId": "rest-methods",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst bakery = new Map([[1, { loaf: 'rye' }]]);\nlet nextId = 2, removed = 0;\napp.use(express.json());\napp.delete('/orders/:id', (req, res) => {\n  const found = bakery.delete(Number(req.params.id));\n  removed += Number(found);\n  res.sendStatus(found ? 204 : 404);\n});\napp.put('/orders/:id', (req, res) => { bakery.set(Number(req.params.id), req.body); res.sendStatus(204); });\napp.post('/orders', (req, res) => { bakery.set(nextId++, req.body); res.sendStatus(201); });\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const statuses = [];\n  for (let k = 0; k < 2; k++) statuses.push((await fetch(base + '/orders/1', { method: 'DELETE' })).status);\n  console.log(statuses.join(' '), removed);\n  for (const method of ['PUT', 'PUT', 'POST', 'POST']) {\n    const url = base + (method === 'PUT' ? '/orders/9' : '/orders');\n    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: '{\"loaf\":\"oat\"}' });\n    console.log(method, bakery.size);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "204 404 1\nPUT 1\nPUT 1\nPOST 2\nPOST 3"
          ]
        },
        "partB": {
          "ask": "What does safe mean when classifying an HTTP method?",
          "options": [
            "A safe method requests a change and confirms it with a success status.",
            "A safe method requests retrieval without an intended change to resource state.",
            "A safe method requests authentication before revealing a protected resource name.",
            "A safe method requests encryption before sending a complete representation body."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-methods-l2-s1-q04",
        "topicId": "rest-methods",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst greenhouse = { moisture: 0, visits: 0 };\napp.patch('/greenhouse', (req, res) => {\n  if ('set' in req.body) greenhouse.moisture = req.body.set;\n  if ('add' in req.body) greenhouse.moisture += req.body.add;\n  res.json(greenhouse);\n});\napp.get('/greenhouse', (req, res) => { greenhouse.visits++; res.json(greenhouse); });\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const change of [{ set: 5 }, { set: 5 }, { add: 1 }, { add: 1 }]) {\n    const reply = await fetch(base + '/greenhouse', {\n      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(change)\n    });\n    console.log((await reply.json()).moisture);\n  }\n  await (await fetch(base + '/greenhouse')).json();\n  console.log(JSON.stringify(await (await fetch(base + '/greenhouse')).json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "5\n5\n6\n7\n{\"moisture\":7,\"visits\":2}"
          ]
        },
        "partB": {
          "ask": "What distinguishes a conditional update in HTTP?",
          "options": [
            "A conditional update supplies a query parameter selecting response fields.",
            "A conditional update supplies a cookie setting the connection timeout.",
            "A conditional update supplies a media type selecting the response language.",
            "A conditional update supplies a precondition checked before applying a change."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-status-codes-l2-s1-q05",
        "topicId": "rest-status-codes",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.post('/orders', (req, res) => res.location('/orders/12').status(201).json({ ticket: 12 }));\napp.delete('/queue/12', (req, res) => res.status(204).send('cleared'));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const booked = await fetch(base + '/orders', { method: 'POST' });\n  console.log(booked.status, booked.headers.get('Location'));\n  await booked.text();\n  const cleared = await fetch(base + '/queue/12', { method: 'DELETE' });\n  console.log(cleared.status, (await cleared.text()).length);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "201 /orders/12\n204 0"
          ]
        },
        "partB": {
          "ask": "What does HTTP status 202 communicate?",
          "options": [
            "A 202 response confirms that processing finished with a stored result.",
            "A 202 response indicates that processing was accepted but may be unfinished.",
            "A 202 response redirects the client to a different resource location.",
            "A 202 response identifies a conflict with the current resource state."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-status-codes-l2-s1-q06",
        "topicId": "rest-status-codes",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.get('/gallery/:id', (req, res) => res.sendStatus(404));\napp.post('/gallery', (req, res) => res.sendStatus(typeof req.body.title === 'string' ? 201 : 400));\napp.all('/gallery', (req, res) => res.set('Allow', 'POST').sendStatus(405));\napp.get('/vault', (req, res) => {\n  if (!req.get('Authorization')) return res.set('WWW-Authenticate', 'Bearer realm=\"gallery\"').sendStatus(401);\n  res.sendStatus(403);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  console.log((await fetch(base + '/gallery/99')).status);\n  console.log((await fetch(base + '/gallery', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status);\n  const method = await fetch(base + '/gallery', { method: 'DELETE' });\n  console.log(method.status, method.headers.get('Allow'));\n  for (const headers of [{}, { Authorization: 'Bearer visitor' }]) {\n    const reply = await fetch(base + '/vault', { headers });\n    console.log(reply.status, reply.headers.get('WWW-Authenticate'));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "404\n400\n405 POST\n401 Bearer realm=\"gallery\"\n403 null"
          ]
        },
        "partB": {
          "ask": "Which situation is represented by HTTP status 409?",
          "options": [
            "A 409 response reports a conflict with the current resource state.",
            "A 409 response reports a malformed HTTP request framing sequence.",
            "A 409 response reports a temporary upstream service availability problem.",
            "A 409 response reports a representation media type negotiation failure."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step why the calls to `/gallery/99`, `/gallery` and `/vault` produce these responses.",
          "keyPoints": [
            "The missing gallery entry produces 404.",
            "The missing `title` produces 400, while the unsupported method produces 405 with `Allow`.",
            "A missing `Authorization` produces 401 with a `WWW-Authenticate` challenge.",
            "The supplied visitor token reaches the 403 permission denial."
          ],
          "modelAnswer": "The entry lookup returns 404, and the empty creation body lacks a string `title`, so it returns 400. The deletion request reaches the method fallback, which returns 405 and advertises POST in `Allow`. The first vault call has no credentials and receives a 401 challenge in `WWW-Authenticate`. The second has a visitor token, so the route denies access with 403."
        }
      },
      {
        "id": "rest-resource-urls-l2-s1-q07",
        "topicId": "rest-resource-urls",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst dispatches = [{ id: 2, userId: 1 }, { id: 3, userId: 2 }];\napp.get('/orders', (req, res) => res.json(req.query.userId ? dispatches.filter(d => d.userId === Number(req.query.userId)) : dispatches));\napp.get('/orders/:id', (req, res) => res.json(dispatches.find(d => d.id === Number(req.params.id))));\napp.get('/users/:id/orders', (req, res) => res.json(dispatches.filter(d => d.userId === Number(req.params.id))));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const route of ['/orders', '/orders/2', '/users/1/orders', '/orders?userId=1']) {\n    const reply = await fetch(base + route);\n    console.log(reply.status, JSON.stringify(await reply.json()));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "200 [{\"id\":2,\"userId\":1},{\"id\":3,\"userId\":2}]\n200 {\"id\":2,\"userId\":1}\n200 [{\"id\":2,\"userId\":1}]\n200 [{\"id\":2,\"userId\":1}]"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a canonical resource URL?",
          "options": [
            "A canonical URL names the database file storing a resource.",
            "A canonical URL selects the network socket serving a resource.",
            "A canonical URL gives a preferred address for a resource.",
            "A canonical URL specifies the rendering template for a resource."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-json-shapes-l2-s1-q08",
        "topicId": "rest-json-shapes",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst forecast = { missing: undefined, issued: new Date(0), warning: null };\nconsole.log(JSON.stringify(forecast));\nconst readings = [{ station: 'hill', rain: 2 }];\napp.get('/readings', (req, res) => res.json(readings));\napp.get('/forecast', (req, res) => res.json({ data: readings, meta: { total: 8 } }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const list = await (await fetch(base + '/readings')).json();\n  const wrapped = await (await fetch(base + '/forecast')).json();\n  console.log(list.length, list[0].station);\n  console.log(wrapped.data.length, wrapped.meta.total, wrapped.length === undefined);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "{\"issued\":\"1970-01-01T00:00:00.000Z\",\"warning\":null}\n1 hill\n1 8 true"
          ]
        },
        "partB": {
          "ask": "How should a client interpret null in a JSON representation?",
          "options": [
            "A JSON property set to null marks a property omitted during encoding.",
            "A JSON property set to null describes a failed response body parse.",
            "A JSON property set to null marks a property reserved for numeric zero.",
            "A JSON property set to null carries an explicit absence of a supplied value."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-query-params-l2-s1-q09",
        "topicId": "rest-query-params",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst stalls = [\n  { name: 'pear', status: 'open', price: 4 },\n  { name: 'apple', status: 'open', price: 4 },\n  { name: 'plum', status: 'closed', price: 9 }\n];\napp.get('/stalls', (req, res) => {\n  let found = stalls.filter(s => !req.query.status || s.status === req.query.status);\n  if (req.query.sort === '-price,name') found = found.slice().sort((a, b) => b.price - a.price || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));\n  res.json(found.map(s => s.name));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const query of ['?status=open', '?sort=-price,name', '?status=open&sort=-price,name']) {\n    console.log(JSON.stringify(await (await fetch(base + '/stalls' + query)).json()));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "[\"pear\",\"apple\"]\n[\"plum\",\"apple\",\"pear\"]\n[\"apple\",\"pear\"]"
          ]
        },
        "partB": {
          "ask": "What purpose does query parameter validation serve?",
          "options": [
            "Query parameter validation checks supported values before using untrusted client input.",
            "Query parameter validation encrypts supplied values before selecting matching results.",
            "Query parameter validation stores supplied values as shared client session settings.",
            "Query parameter validation converts supplied values into individual resource path segments."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-pagination-l2-s1-q10",
        "topicId": "rest-pagination",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst chapters = [11, 22, 33, 44, 55];\napp.get('/chapters', (req, res) => {\n  const limit = Number(req.query.limit);\n  if (req.query.after) {\n    const startAt = chapters.indexOf(Number(req.query.after)) + 1;\n    const page = chapters.slice(startAt, startAt + limit);\n    return res.json({ page, nextCursor: startAt + page.length < chapters.length ? page.at(-1) : null });\n  }\n  res.json(chapters.slice(Number(req.query.offset), Number(req.query.offset) + limit));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const page = await (await fetch(base + '/chapters?offset=2&limit=2')).json();\n  console.log(JSON.stringify(page));\n  const next = await (await fetch(base + '/chapters?after=' + page.at(-1) + '&limit=2')).json();\n  console.log(JSON.stringify(next));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "[33,44]\n{\"page\":[55],\"nextCursor\":null}"
          ]
        },
        "partB": {
          "ask": "What does a pagination limit typically represent?",
          "options": [
            "A pagination limit describes the total count of matching resource records.",
            "A pagination limit describes the maximum number of records requested per page.",
            "A pagination limit describes the identifier of the final matching resource record.",
            "A pagination limit describes the response size measured in encoded payload bytes."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how the offset page determines `after` and how the cursor response determines `nextCursor`.",
          "keyPoints": [
            "`offset=2` skips the first two entries in `chapters`.",
            "`limit=2` takes 33 and 44 for the offset page.",
            "The last returned identifier becomes `after`, so the cursor starts after 44.",
            "The cursor page contains 55 and has `nextCursor` set to null because the collection ends."
          ],
          "modelAnswer": "The offset request skips 11 and 22, then returns 33 and 44. The client uses 44, the final returned identifier, as `after`. The cursor route starts after 44 and finds just 55 despite the requested limit of two. Since no entries remain, it returns null for `nextCursor`."
        }
      },
      {
        "id": "rest-errors-l2-s1-q11",
        "topicId": "rest-errors",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst fail = (res, status, code, message) => res.status(status).json({ error: { code, message } });\napp.post('/reservations', (req, res) => {\n  if (!Number.isInteger(req.body.seats) || req.body.seats < 1) return fail(res, 400, 'BAD_SEATS', 'Seats must be positive');\n  res.sendStatus(201);\n});\napp.use((req, res) => fail(res, 404, 'NO_ROUTE', 'Route missing'));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const invalid = await fetch(base + '/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{\"seats\":0}' });\n  console.log(invalid.status, JSON.stringify(await invalid.json()));\n  const unknown = await fetch(base + '/balcony');\n  console.log(unknown.status, JSON.stringify(await unknown.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "400 {\"error\":{\"code\":\"BAD_SEATS\",\"message\":\"Seats must be positive\"}}\n404 {\"error\":{\"code\":\"NO_ROUTE\",\"message\":\"Route missing\"}}"
          ]
        },
        "partB": {
          "ask": "Why include a machine-readable error code in an API response?",
          "options": [
            "A machine-readable error code provides a replacement for the HTTP method.",
            "A machine-readable error code provides the database query used by a route.",
            "A machine-readable error code provides the network port used for retries.",
            "A machine-readable error code provides a stable identifier for client error handling."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-versioning-l2-s1-q12",
        "topicId": "rest-versioning",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst older = express.Router(), newer = express.Router();\nolder.get('/badge', (req, res) => res.json({ label: 'curator' }));\nnewer.get('/badge', (req, res) => res.json({ displayName: 'curator' }));\napp.use('/v1', older);\napp.use('/v2', newer);\napp.get('/badge', (req, res) => {\n  res.vary('Accept');\n  res.json(req.get('Accept') === 'application/vnd.badge.v2+json' ? { displayName: 'curator' } : { label: 'curator' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const route of ['/v1/badge', '/v2/badge']) console.log(JSON.stringify(await (await fetch(base + route)).json()));\n  for (const accept of ['application/json', 'application/vnd.badge.v2+json']) {\n    const reply = await fetch(base + '/badge', { headers: { Accept: accept } });\n    console.log(JSON.stringify(await reply.json()));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "{\"label\":\"curator\"}\n{\"displayName\":\"curator\"}\n{\"label\":\"curator\"}\n{\"displayName\":\"curator\"}"
          ]
        },
        "partB": {
          "ask": "Which description identifies a breaking API change?",
          "options": [
            "A breaking change adds an optional field while preserving existing field meanings.",
            "A breaking change adds a route while preserving the existing route behavior.",
            "A breaking change alters a contract that existing clients depend on using.",
            "A breaking change improves server storage while preserving the public response shape."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-caching-l2-s1-q13",
        "topicId": "rest-caching",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/menu', (req, res) => {\n  res.set('Cache-Control', 'public, max-age=60');\n  res.set('ETag', '\"menu-3\"');\n  if (req.get('If-None-Match') === '\"menu-3\"') return res.status(304).end();\n  res.json({ soup: 'lentil' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const first = await fetch(base + '/menu');\n  console.log(first.headers.get('Cache-Control'));\n  await first.text();\n  const second = await fetch(base + '/menu', { headers: { 'If-None-Match': first.headers.get('ETag') } });\n  console.log(second.status, (await second.text()).length);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "public, max-age=60\n304 0"
          ]
        },
        "partB": {
          "ask": "What does the HTTP cache directive no-store ask a cache to do?",
          "options": [
            "A cache entry with no-store should be retained for offline access.",
            "A cache entry with no-store should be excluded from response storage.",
            "A cache entry with no-store should be retained until its validator changes.",
            "A cache entry with no-store should be shared after removing request cookies."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-idempotency-retries-l2-s1-q14",
        "topicId": "rest-idempotency-retries",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst purchases = [], remembered = new Map();\napp.post('/orders', (req, res) => {\n  const key = req.get('Idempotency-Key');\n  if (key && remembered.has(key)) return res.status(201).json(remembered.get(key));\n  const receipt = { id: purchases.length + 1 };\n  purchases.push(receipt);\n  if (key) remembered.set(key, receipt);\n  res.status(201).json(receipt);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (let k = 0; k < 2; k++) await (await fetch(base + '/orders', { method: 'POST' })).json();\n  console.log('without', purchases.length);\n  const statuses = [];\n  for (let k = 0; k < 2; k++) {\n    const reply = await fetch(base + '/orders', { method: 'POST', headers: { 'Idempotency-Key': 'ceramic-8' } });\n    statuses.push(reply.status);\n    await reply.json();\n  }\n  console.log('with', purchases.length, statuses.join(' '));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "without 2\nwith 3 201 201"
          ]
        },
        "partB": {
          "ask": "What is the purpose of exponential backoff when retrying requests?",
          "options": [
            "Exponential backoff increases retry delays to reduce server pressure during temporary failures.",
            "Exponential backoff increases response body sizes to improve overall network throughput.",
            "Exponential backoff increases request permissions to bypass a temporary service failure.",
            "Exponential backoff increases connection lifetimes to preserve existing server session state."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how the two loops change `purchases` and how `remembered` affects the responses.",
          "keyPoints": [
            "Requests without `Idempotency-Key` create two separate purchases.",
            "The first keyed request creates the third purchase and stores its receipt.",
            "The repeated key returns the stored receipt without appending another purchase.",
            "The replay uses 201 as explicitly implemented, so the keyed statuses match."
          ],
          "modelAnswer": "The first loop sends two requests without a key and creates two purchases. The first keyed request creates a third purchase and stores its receipt in `remembered`. The second keyed request finds that receipt and returns it without changing `purchases`. This implementation returns 201 for creation and replay, so the final count is three with two 201 statuses."
        }
      },
      {
        "id": "rest-rate-limiting-l2-s1-q15",
        "topicId": "rest-rate-limiting",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst windowSize = 10, limit = 2;\nconst now = () => 23;\nlet bucket = -1, count = 0;\napp.get('/ferry', (req, res) => {\n  const second = now(), current = Math.floor(second / windowSize);\n  if (current !== bucket) { bucket = current; count = 0; }\n  count++;\n  if (count > limit) return res.set('Retry-After', String((current + 1) * windowSize - second)).sendStatus(429);\n  res.sendStatus(200);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const statuses = [];\n  let retry;\n  for (let k = 0; k < 4; k++) {\n    const reply = await fetch(base + '/ferry');\n    statuses.push(reply.status);\n    if (reply.status === 429 && retry === undefined) retry = reply.headers.get('Retry-After');\n    await reply.text();\n  }\n  console.log(statuses.join(' '));\n  console.log(retry);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "200 200 429 429\n7"
          ]
        },
        "partB": {
          "ask": "What distinguishes a per-client quota from a shared endpoint quota?",
          "options": [
            "A per-client quota groups requests by the size of the returned representation.",
            "A per-client quota groups requests by the media type of the returned representation.",
            "A per-client quota groups requests by the status code of the returned representation.",
            "A per-client quota groups requests by an identity such as an authenticated account."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-auth-vs-authz-l2-s1-q16",
        "topicId": "rest-auth-vs-authz",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst passes = { 'Bearer keeper': 'admin', 'Bearer guest': 'reader' };\napp.use((req, res, next) => {\n  const role = passes[req.get('Authorization')];\n  if (!role) return res.set('WWW-Authenticate', 'Bearer').sendStatus(401);\n  req.role = role;\n  next();\n});\napp.get('/archive', (req, res) => res.sendStatus(200));\napp.get('/archive/admin', (req, res) => res.sendStatus(req.role === 'admin' ? 200 : 403));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const headers of [{ Authorization: 'Bearer keeper' }, { Authorization: 'Bearer broken' }, {}]) {\n    const reply = await fetch(base + '/archive', { headers });\n    console.log(reply.status);\n    await reply.text();\n  }\n  const reader = await fetch(base + '/archive/admin', { headers: { Authorization: 'Bearer guest' } });\n  console.log(reader.status);\n  await reader.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "200\n401\n401\n403"
          ]
        },
        "partB": {
          "ask": "What does presenting a bearer credential establish in a token-based system?",
          "options": [
            "A bearer credential proves possession of a secret without requiring a client signature.",
            "A bearer credential proves ownership of the network address that initiated a request.",
            "A bearer credential proves approval of a specific request by signing its body content.",
            "A bearer credential proves membership of a permission group by exposing a password hash."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-security-basics-l2-s1-q17",
        "topicId": "rest-security-basics",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst florist = { nickname: 'fern', role: 'reader' };\nconst gardener = { nickname: 'moss', role: 'reader' };\napp.patch('/florist', (req, res) => { Object.assign(florist, req.body); res.json(florist); });\napp.patch('/gardener', (req, res) => {\n  if (typeof req.body.nickname === 'string') gardener.nickname = req.body.nickname;\n  res.json(gardener);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const route of ['/florist', '/gardener']) {\n    const reply = await fetch(base + route, {\n      method: 'PATCH', headers: { 'Content-Type': 'application/json' },\n      body: '{\"nickname\":\"ivy\",\"role\":\"admin\"}'\n    });\n    console.log(JSON.stringify(await reply.json()));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "{\"nickname\":\"ivy\",\"role\":\"admin\"}\n{\"nickname\":\"ivy\",\"role\":\"reader\"}"
          ]
        },
        "partB": {
          "ask": "Which protection does HTTPS provide for API traffic?",
          "options": [
            "HTTPS checks whether an account has permission to change a field.",
            "HTTPS removes extra properties before an API stores a request body.",
            "HTTPS protects traffic in transit against network reading and tampering.",
            "HTTPS enforces the business rules that govern a submitted resource update."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-fetch-client-l2-s1-q18",
        "topicId": "rest-fetch-client",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/lockers/8', (req, res) => res.status(404).json({ message: 'Locker missing' }));\nasync function readLocker(url) {\n  const reply = await fetch(url);\n  const body = await reply.json();\n  if (!reply.ok) throw new Error(body.message);\n  return body;\n}\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(base + '/lockers/8');\n    console.log('resolved', reply.ok, reply.status);\n    await reply.json();\n  } catch { console.log('rejected'); }\n  try { await readLocker(base + '/lockers/8'); }\n  catch (error) { console.log(error.message); }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, preserving capitalization and JSON punctuation.",
          "accepted": [
            "resolved false 404\nLocker missing"
          ]
        },
        "partB": {
          "ask": "What purpose does an abort signal serve when using the Fetch API?",
          "options": [
            "An abort signal supplies a cached response when a request exceeds its deadline.",
            "An abort signal lets a caller cancel a request it no longer needs.",
            "An abort signal schedules a replacement request when a response arrives late.",
            "An abort signal changes a server error into a successful empty response."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-http-basics-l2-s2-q01",
        "topicId": "rest-http-basics",
        "set": 2,
        "environment": "node",
        "code": "import http from 'node:http';\nconst server = http.createServer((req, res) => {\n  console.log(req.method + ' ' + req.url + ' HTTP/' + req.httpVersion);\n  console.log(req.headers['content-type'] + ' | ' + req.headers.accept);\n  req.resume();\n  res.end('received');\n});\nserver.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst response = await fetch(base + '/parcels?fragile=1', {\n  method: 'POST', headers: { Accept: 'application/json' },\n  body: JSON.stringify({ weight: 2 })\n});\nawait response.text();\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "POST /parcels?fragile=1 HTTP/1.1\ntext/plain;charset=UTF-8 | application/json"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a response representation in HTTP?",
          "options": [
            "It describes the network connection used to reach a remote resource.",
            "It specifies the storage layout used to persist a resource.",
            "It conveys a resource state in a format the client can consume.",
            "It assigns the route handler used to authorize a resource."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-principles-resources-l2-s2-q02",
        "topicId": "rest-principles-resources",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst purchase = { id: 7, meal: 'soup' };\napp.get('/orders/7', (req, res) => res.json(purchase));\napp.get('/orders', (req, res) => res.json([purchase]));\napp.post('/getUser', (req, res) => res.json({ id: 7, role: 'guest' }));\napp.get('/users/7', (req, res) => res.json({ id: 7, role: 'guest' }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const [path, method] of [['/orders/7','GET'], ['/orders','GET'], ['/getUser','POST'], ['/users/7','GET']]) {\n  const response = await fetch(base + path, { method });\n  console.log(response.status, await response.text());\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "200 {\"id\":7,\"meal\":\"soup\"}\n200 [{\"id\":7,\"meal\":\"soup\"}]\n200 {\"id\":7,\"role\":\"guest\"}\n200 {\"id\":7,\"role\":\"guest\"}"
          ]
        },
        "partB": {
          "ask": "What does stateless request handling mean for a REST API?",
          "options": [
            "Requests carry the context needed for the server to process them.",
            "Requests reuse server session memory to supply their identity context.",
            "Requests clear the stored resource state after completing their processing.",
            "Requests share one open connection to preserve their application context."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how the four calls resolve, how their shapes differ, and what their methods communicate.",
          "keyPoints": [
            "`/orders/7` returns one object; `/orders` returns an array.",
            "`POST /getUser` and `GET /users/7` are implemented routes.",
            "`GET` communicates safe retrieval; `POST` communicates resource-specific processing.",
            "A read-like route name does not give `POST` the semantics of `GET`."
          ],
          "modelAnswer": "The first call gets one meal purchase from `/orders/7`, while the second gets an array from `/orders`. The third call matches `POST /getUser`, and the fourth matches `GET /users/7`, so they return the same guest object. `GET` communicates safe retrieval, while `POST` communicates resource-specific processing without the same safety guarantee. Naming a route `/getUser` does not change the meaning of its method."
        }
      },
      {
        "id": "rest-methods-l2-s2-q03",
        "topicId": "rest-methods",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst shelves = new Map();\nconst slips = [];\nlet count = 0;\napp.put('/shelves/4', (req, res) => { shelves.set(4, req.body); res.sendStatus(204); });\napp.post('/slips', (req, res) => { slips.push(req.body); res.sendStatus(201); });\napp.patch('/stock', (req, res) => {\n  count = req.body.set === undefined ? count + req.body.add : req.body.set;\n  res.json({ count });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst send = (path, method, body) => fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });\nfor (let repeat = 0; repeat < 2; repeat++) {\n  await (await send('/shelves/4', 'PUT', { label: 'poetry' })).text();\n  await (await send('/slips', 'POST', { label: 'poetry' })).text();\n}\nconsole.log(shelves.size, slips.length);\nfor (const body of [{ set: 5 }, { set: 5 }, { add: 1 }, { add: 1 }]) {\n  await (await send('/stock', 'PATCH', body)).text();\n}\nconsole.log(count);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "1 2\n7"
          ]
        },
        "partB": {
          "ask": "What does it mean for an HTTP method to be safe?",
          "options": [
            "The method requires encrypted transport before handling a request.",
            "The method verifies client identity before processing a request.",
            "The method restores resource state after processing a request.",
            "The method requests no resource state change through its semantics."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-status-codes-l2-s2-q04",
        "topicId": "rest-status-codes",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\napp.delete('/lockers/3', (req, res) => res.status(204).send('removed'));\napp.get('/lockers/:id', (req, res) => res.status(404).json({ error: 'missing' }));\napp.post('/lockers', (req, res) => res.status(req.body.label ? 201 : 400).end());\napp.all('/lockers', (req, res) => res.set('Allow', 'POST').status(405).end());\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst cleared = await fetch(base + '/lockers/3', { method: 'DELETE' });\nconsole.log(cleared.status, (await cleared.text()).length);\nconst absent = await fetch(base + '/lockers/9');\nconst invalid = await fetch(base + '/lockers', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });\nconst unsupported = await fetch(base + '/lockers', { method: 'PUT' });\nconsole.log(absent.status, invalid.status, unsupported.status);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "204 0\n404 400 405"
          ]
        },
        "partB": {
          "ask": "What does the first digit of an HTTP response status indicate?",
          "options": [
            "It identifies the serialization format selected for the response.",
            "It identifies the protocol version used for the response.",
            "It identifies the cache storage duration assigned to the response.",
            "It identifies the broad outcome class assigned to the response."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-status-codes-l2-s2-q05",
        "topicId": "rest-status-codes",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\napp.get('/vault', (req, res) => {\n  if (!req.get('Authorization')) return res.set('WWW-Authenticate', 'Bearer realm=\"archive\"').status(401).end();\n  res.status(req.get('Authorization') === 'Bearer curator' ? 200 : 403).end();\n});\napp.post('/exhibits', (req, res) => {\n  if (req.body.code === 'taken') return res.status(409).end();\n  res.status(req.body.capacity > 0 ? 201 : 422).end();\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const headers of [{}, { Authorization: 'Bearer visitor' }]) {\n  const response = await fetch(base + '/vault', { headers });\n  console.log(response.status, response.headers.get('www-authenticate'));\n}\nfor (const body of [{ code: 'taken', capacity: 2 }, { code: 'fresh', capacity: -1 }]) {\n  const response = await fetch(base + '/exhibits', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });\n  console.log(response.status);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "401 Bearer realm=\"archive\"\n403 null\n409\n422"
          ]
        },
        "partB": {
          "ask": "What does a response in the HTTP 5xx status class generally describe?",
          "options": [
            "A request that requires a different resource location to proceed.",
            "A server failure that prevented fulfillment of an apparently valid request.",
            "A request that passed validation and is awaiting client approval.",
            "A client failure requiring a revised request representation before processing."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-resource-urls-l2-s2-q06",
        "topicId": "rest-resource-urls",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst bakery = [{ id: 1, userId: 1, status: 'queued' }, { id: 2, userId: 2, status: 'queued' }];\napp.get('/users/:id/orders', (req, res) => res.json(bakery.filter(p => p.userId === Number(req.params.id))));\napp.get('/orders', (req, res) => res.json(bakery.filter(p => p.userId === Number(req.query.userId))));\napp.post('/orders/1/cancel', (req, res) => { bakery[0].status = 'cancelled'; res.json(bakery[0]); });\napp.patch('/orders/1', (req, res) => { bakery[0].status = req.body.status; res.json(bakery[0]); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const path of ['/users/1/orders', '/orders?userId=1']) {\n  console.log(await (await fetch(base + path)).text());\n}\nawait (await fetch(base + '/orders/1/cancel', { method: 'POST' })).text();\nconst response = await fetch(base + '/orders/1', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'packed' }) });\nconsole.log(await response.text());\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "[{\"id\":1,\"userId\":1,\"status\":\"queued\"}]\n[{\"id\":1,\"userId\":1,\"status\":\"queued\"}]\n{\"id\":1,\"userId\":1,\"status\":\"packed\"}"
          ]
        },
        "partB": {
          "ask": "What does percent-encoding a value inside a URL path segment accomplish?",
          "options": [
            "It encrypts sensitive characters before transmitting the URL path segment.",
            "It validates resource ownership before selecting the path handler.",
            "It represents reserved characters without changing the path structure.",
            "It converts resource identifiers into positions within the collection."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-json-shapes-l2-s2-q07",
        "topicId": "rest-json-shapes",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst members = [{ id: 8, nickname: 'owl', passwordHash: 'hidden-hash' }];\nconst publicMember = ({ id, nickname }) => ({ id, nickname });\napp.get('/club/list', (req, res) => res.json(members.map(publicMember)));\napp.get('/club/page', (req, res) => res.json({ data: members.map(publicMember), meta: { total: members.length } }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst list = await (await fetch(base + '/club/list')).json();\nconst page = await (await fetch(base + '/club/page')).json();\nconsole.log(Array.isArray(list), list.length);\nconsole.log(Array.isArray(page), page.data.length, page.meta.total);\nconsole.log(JSON.stringify(page.data[0]), 'passwordHash' in page.data[0]);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "true 1\nfalse 1 1\n{\"id\":8,\"nickname\":\"owl\"} false"
          ]
        },
        "partB": {
          "ask": "What does a nullable property in a JSON response contract communicate?",
          "options": [
            "The property can contain an explicit null value rather than a concrete value.",
            "The property contains text that can be parsed into another JSON document.",
            "The property holds a token that the transport replaces during a transfer.",
            "The parser can remove the property when its value is an empty string."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how the client reads the two shapes and why the public member lacks the stored secret.",
          "keyPoints": [
            "`list` is an array, so its entries use direct indexing.",
            "`page` is an envelope with `data` and `meta` properties.",
            "`publicMember` builds a new object from `id` and `nickname`.",
            "`passwordHash` is absent from both serialized response shapes."
          ],
          "modelAnswer": "The first request returns an array, so `list.length` counts its members directly. The second returns an object, so the client reads the array through `page.data` and the count through `page.meta.total`. Before either response is serialized, `publicMember` builds a new object containing `id` and `nickname`. Since it does not copy `passwordHash`, that property is absent from the public object."
        }
      },
      {
        "id": "rest-query-params-l2-s2-q08",
        "topicId": "rest-query-params",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.set('query parser', 'simple');\nconst candles = [{ name: 'cedar', price: 8 }, { name: 'amber', price: 8 }, { name: 'rose', price: 4 }];\napp.get('/candles', (req, res) => {\n  const fields = req.query.sort.split(',');\n  const sorted = [...candles].sort((a, b) => {\n    for (const field of fields) {\n      const key = field.replace(/^-/, '');\n      const cmp = a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0;\n      if (cmp) return field.startsWith('-') ? -cmp : cmp;\n    }\n    return 0;\n  });\n  res.json(sorted.map(c => c.name));\n});\napp.get('/tags', (req, res) => res.json({ tag: req.query.tag }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const path of ['/candles?sort=-price,name', '/tags?tag=a&tag=b', '/tags?tag=a,b']) {\n  console.log(await (await fetch(base + path)).text());\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "[\"amber\",\"cedar\",\"rose\"]\n{\"tag\":[\"a\",\"b\"]}\n{\"tag\":\"a,b\"}"
          ]
        },
        "partB": {
          "ask": "Why should an API validate a requested sort field against an allowed list?",
          "options": [
            "It lets clients define database column names through the public interface.",
            "It keeps public sorting choices within the fields supported by the API.",
            "It makes query string parsing responsible for checking database schemas.",
            "It lets clients select response media types through their sorting choices."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-pagination-l2-s2-q09",
        "topicId": "rest-pagination",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst tickets = [10, 20, 30, 40];\napp.get('/tickets', (req, res) => {\n  const start = req.query.after === undefined ? Number(req.query.offset || 0) : tickets.indexOf(Number(req.query.after)) + 1;\n  const page = tickets.slice(start, start + 2);\n  res.json({ page, nextCursor: start + 2 < tickets.length ? page.at(-1) : null });\n});\napp.post('/tickets/front', (req, res) => { tickets.unshift(5); res.sendStatus(201); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst first = await (await fetch(base + '/tickets?offset=0')).json();\nconsole.log(JSON.stringify(first));\nawait (await fetch(base + '/tickets/front', { method: 'POST' })).text();\nconsole.log(JSON.stringify(await (await fetch(base + '/tickets?offset=2')).json()));\nconsole.log(JSON.stringify(await (await fetch(base + '/tickets?after=' + first.nextCursor)).json()));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "{\"page\":[10,20],\"nextCursor\":20}\n{\"page\":[20,30],\"nextCursor\":30}\n{\"page\":[30,40],\"nextCursor\":null}"
          ]
        },
        "partB": {
          "ask": "Why does a paginated API need a unique tie-breaker in its sort order?",
          "options": [
            "It provides a smaller response body by removing records sharing the primary sort value.",
            "It provides an access decision by grouping records sharing a permission value.",
            "It provides a fixed total count by grouping records sharing a creation value.",
            "It provides a stable relative position for records sharing the main sort value."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-pagination-l2-s2-q10",
        "topicId": "rest-pagination",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst chapters = ['intro', 'tools', 'routes', 'tests', 'index'];\napp.get('/chapters', (req, res) => {\n  if (req.query.cursor !== undefined && !/^c[0-4]$/.test(req.query.cursor)) {\n    return res.status(400).json({ error: { code: 'BAD_CURSOR' } });\n  }\n  const start = req.query.cursor === undefined ? Number(req.query.offset || 0) : Number(req.query.cursor.slice(1)) + 1;\n  res.json(chapters.slice(start, start + Number(req.query.limit || 2)));\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst invalid = await fetch(base + '/chapters?cursor=broken');\nconsole.log(invalid.status, (await invalid.json()).error.code);\nconsole.log(await (await fetch(base + '/chapters?offset=2&limit=2')).text());\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "400 BAD_CURSOR\n[\"routes\",\"tests\"]"
          ]
        },
        "partB": {
          "ask": "Why should an API impose a documented upper bound on page size?",
          "options": [
            "It limits work and response size per request while keeping paging usable.",
            "It makes a page boundary serve as the permission boundary for a record.",
            "It makes a pagination token reveal the complete layout of the database.",
            "It makes a larger requested limit produce a more accurate total count."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-errors-l2-s2-q11",
        "topicId": "rest-errors",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/press/run', async (req, res) => {\n  await Promise.resolve();\n  throw new Error('internal queue password exposed here');\n});\napp.use((req, res) => res.status(404).json({ error: { code: 'NOT_FOUND' } }));\napp.use((err, req, res, next) => res.status(500).json({ error: { code: 'INTERNAL' } }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const path of ['/press/absent', '/press/run']) {\n  const response = await fetch(base + path);\n  console.log(response.status, await response.text());\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "404 {\"error\":{\"code\":\"NOT_FOUND\"}}\n500 {\"error\":{\"code\":\"INTERNAL\"}}"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a correlation identifier in API error handling?",
          "options": [
            "It provides a credential that a client presents when retrying a failed call.",
            "It provides a replacement status code when a request fails during parsing.",
            "It links a client-visible failure to server logs for the same request.",
            "It links a response body field to a required database transaction boundary."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step which middleware handles each call and why the internal error text is absent.",
          "keyPoints": [
            "`/press/absent` reaches the final ordinary middleware and gets status 404.",
            "The async `/press/run` handler rejects after its awaited promise.",
            "Express 5 forwards the rejection to the four-argument error middleware.",
            "The response uses `error.code` and does not serialize `err.message`."
          ],
          "modelAnswer": "The unknown path matches no route and reaches the final ordinary middleware, which returns status 404 with `NOT_FOUND`. The `/press/run` handler resumes after its await and throws, causing its returned promise to reject. Express 5 forwards that rejection to the four-argument error middleware, skipping ordinary middleware. That handler returns status 500 with `INTERNAL` in the same `error.code` shape and does not include `err.message`."
        }
      },
      {
        "id": "rest-caching-l2-s2-q12",
        "topicId": "rest-caching",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/forecast', (req, res) => res.set('Cache-Control', 'no-cache').json({ sky: 'clear' }));\napp.get('/forecast/private', (req, res) => res.set('Cache-Control', 'no-store').json({ zone: 'garden' }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst first = await fetch(base + '/forecast');\nconst tag = first.headers.get('etag');\nawait first.text();\nconst second = await fetch(base + '/forecast', { headers: { 'If-None-Match': tag, 'Cache-Control': 'max-age=0' } });\nconsole.log(second.status, (await second.text()).length);\nconsole.log(second.headers.get('cache-control'));\nconst secret = await fetch(base + '/forecast/private');\nconsole.log(secret.headers.get('cache-control'));\nawait secret.text();\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "304 0\nno-cache\nno-store"
          ]
        },
        "partB": {
          "ask": "What does a response header named Vary tell an HTTP cache?",
          "options": [
            "Which request headers need to be copied into the cached response body.",
            "Which request headers distinguish the stored representations for a given resource.",
            "Which request headers identify the credentials needed to clear a cache.",
            "Which request headers specify the permitted storage duration for a cached response."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-caching-l2-s2-q13",
        "topicId": "rest-caching",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/salary', (req, res) => res.set('Cache-Control', 'public, max-age=60').json({ salary: 900 }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst response = await fetch(base + '/salary');\nconst tag = response.headers.get('etag');\nconsole.log(tag !== null, tag?.startsWith('W/'));\nconsole.log(response.headers.get('cache-control'));\nawait response.text();\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "true true\npublic, max-age=60"
          ]
        },
        "partB": {
          "ask": "What does the max-age response directive measure for a cache?",
          "options": [
            "The maximum body length in bytes, relative to the size of the request.",
            "The freshness lifetime in seconds, relative to the age of the response.",
            "The connection timeout in seconds, relative to the start of the transfer.",
            "The maximum retry count in attempts, relative to the last failed request."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-auth-vs-authz-l2-s2-q14",
        "topicId": "rest-auth-vs-authz",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst pass = { 'reader-pass': { id: 4, role: 'reader' } };\napp.use((req, res, next) => {\n  req.actor = pass[req.get('Authorization')?.replace('Bearer ', '')];\n  if (!req.actor) return res.sendStatus(401);\n  next();\n});\napp.get('/studio/admin', (req, res) => res.sendStatus(req.actor.role === 'admin' ? 200 : 403));\nconst commissions = { 11: { owner: 4 }, 12: { owner: 9 } };\napp.get('/studio/orders/:id', (req, res) => res.sendStatus(commissions[req.params.id]?.owner === req.actor.id ? 200 : 403));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const path of ['/studio/admin', '/studio/orders/11', '/studio/orders/12']) {\n  const response = await fetch(base + path, { headers: { Authorization: 'Bearer reader-pass' } });\n  console.log(response.status);\n  await response.text();\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "403\n200\n403"
          ]
        },
        "partB": {
          "ask": "What does least privilege mean when assigning API permissions?",
          "options": [
            "Give a client a broad role and narrow access through its interface controls.",
            "Give a client inherited permissions based on the number of routes it calls.",
            "Give a client shared credentials to reduce the number of permission records.",
            "Give a client the permissions needed for its intended tasks and no broader access."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-security-basics-l2-s2-q15",
        "topicId": "rest-security-basics",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst profile = { alias: 'fern', role: 'member' };\nconst badges = [{ alias: 'fern' }, { alias: 'moss' }];\napp.patch('/garden/profile', (req, res) => {\n  if (typeof req.body.alias === 'string') profile.alias = req.body.alias;\n  res.json(profile);\n});\napp.post('/garden/find', (req, res) => {\n  const filter = { alias: req.body.alias };\n  const unsafe = badges.filter(b => typeof filter.alias === 'object' && filter.alias !== null\n    ? b.alias > filter.alias.$gt : b.alias === filter.alias);\n  const safe = typeof req.body.alias === 'string' ? badges.filter(b => b.alias === req.body.alias) : [];\n  res.json({ unsafe: unsafe.length, safe: safe.length });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst send = (path, method, body) => fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });\nconsole.log(await (await send('/garden/profile', 'PATCH', { alias: 'ivy', role: 'admin' })).text());\nfor (const alias of [{ $gt: '' }, 'fern']) {\n  console.log(await (await send('/garden/find', 'POST', { alias })).text());\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "{\"alias\":\"ivy\",\"role\":\"member\"}\n{\"unsafe\":2,\"safe\":0}\n{\"unsafe\":1,\"safe\":1}"
          ]
        },
        "partB": {
          "ask": "Why should a production API enforce a request body size limit?",
          "options": [
            "It reduces resource exhaustion from oversized payloads before application work.",
            "It validates field ownership before applying changes to persisted records.",
            "It encrypts submitted field values before passing them to application route handlers.",
            "It proves payload authenticity before accepting changes from remote clients."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how the update and the two searches demonstrate an allow-list and a type check.",
          "keyPoints": [
            "The update assigns `alias` but does not assign the submitted `role`.",
            "The unsafe predicate models an operator-aware filter using `$gt`.",
            "The object value matches two `badges` in the unsafe path and none in the safe path.",
            "The string value passes the type check and matches one entry in both paths."
          ],
          "modelAnswer": "The update copies the string `alias` into `profile` but leaves its `role` as member because that field is outside the allow-list. The unsafe search models a filter that interprets an object containing `$gt` as an operator, so an empty-string threshold matches both stored aliases. The safe search checks for a string first and returns no matches for the object input. With the string fern, both searches perform equality matching and return one result."
        }
      },
      {
        "id": "rest-fetch-client-l2-s2-q16",
        "topicId": "rest-fetch-client",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/oven/fail', (req, res) => res.status(422).json({ message: 'heat too low' }));\nlet timer;\napp.get('/oven/slow', (req, res) => {\n  timer = setTimeout(() => res.json({ ready: true }), 1000);\n  res.on('close', () => clearTimeout(timer));\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nasync function read(path, signal) {\n  const response = await fetch(base + path, { signal });\n  const payload = await response.json();\n  if (!response.ok) throw new Error(response.status + ': ' + payload.message);\n  return payload;\n}\ntry { await read('/oven/fail'); } catch (error) { console.log(error.message); }\ntry { await read('/oven/slow', AbortSignal.timeout(50)); } catch (error) { console.log(error.name); }\nclearTimeout(timer);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "422: heat too low\nTimeoutError"
          ]
        },
        "partB": {
          "ask": "Why can a fetch call reject before a Response object becomes available?",
          "options": [
            "A server response reports a conflict with the current stored resource state.",
            "A server response reports missing access permission for the requested operation.",
            "A transport failure prevents the client from receiving an HTTP response.",
            "A response body contains a validation error for a submitted request field value."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-vs-graphql-ws-l2-s2-q17",
        "topicId": "rest-vs-graphql-ws",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst delivery = { id: 6, userId: 2 };\nconst recipient = { id: 2, name: 'guest' };\nlet calls = 0;\napp.get('/dispatch/events', (req, res) => {\n  res.set('Content-Type', 'text/event-stream');\n  res.write('data: queued\\n\\n');\n  res.end('data: sent\\n\\n');\n});\napp.get('/dispatch/orders/6', (req, res) => { calls++; res.json(delivery); });\napp.get('/dispatch/users/2', (req, res) => { calls++; res.json(recipient); });\napp.get('/dispatch/summary', (req, res) => { calls++; res.json({ ...delivery, user: recipient }); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst stream = await fetch(base + '/dispatch/events');\nfor (const line of (await stream.text()).split('\\n').filter(line => line.startsWith('data:'))) console.log(line);\nconst purchase = await (await fetch(base + '/dispatch/orders/6')).json();\nawait (await fetch(base + '/dispatch/users/' + purchase.userId)).json();\nconst separate = calls;\ncalls = 0;\nconst summary = await (await fetch(base + '/dispatch/summary')).json();\nconsole.log(separate, calls, summary.user.id);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "data: queued\ndata: sent\n2 1 2"
          ]
        },
        "partB": {
          "ask": "What distinguishes WebSocket communication after its connection is established?",
          "options": [
            "It lets client and server send messages over a persistent bidirectional channel.",
            "It requires a fresh HTTP request before the server can send another message.",
            "It uses a query document to select fields from a typed application schema.",
            "It uses a response cache to deliver updated representations after expiration."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-docs-testing-l2-s2-q18",
        "topicId": "rest-docs-testing",
        "set": 2,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst document = { paths: { '/receipts': { post: {} }, '/receipts/export': { get: {} } } };\napp.post('/receipts', (req, res) => res.status(201).json({ method: req.method, type: req.get('Content-Type'), body: req.body }));\napp.use((req, res) => res.status(404).json({ error: 'missing' }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst echo = await fetch(base + '/receipts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ total: 12 }) });\nconsole.log(echo.status, await echo.text());\nconst documented = '/receipts/export';\nconst real = await fetch(base + documented);\nconsole.log(real.status, document.paths[documented].get && real.status === 200 ? 'PASS' : 'FAIL');\nawait real.text();\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, with a line break between lines.",
          "accepted": [
            "201 {\"method\":\"POST\",\"type\":\"application/json\",\"body\":{\"total\":12}}\n404 FAIL"
          ]
        },
        "partB": {
          "ask": "What does a response schema contribute to an API contract test?",
          "options": [
            "It defines the database indexes needed to serve a response within a deadline.",
            "It defines the route execution order needed to construct an outgoing response.",
            "It defines the retry policy needed to deliver a response after a transport failure.",
            "It defines the expected structure and value types of a response representation."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-http-basics-l2-s3-q01",
        "topicId": "rest-http-basics",
        "set": 3,
        "environment": "node",
        "code": "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  console.log(req.url, req.headers['content-type'], req.headers.accept);\n  req.resume();\n  res.end('ok');\n});\nserver.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const first = await fetch(base + '/maps?floor=2#east', {\n    method: 'POST', body: '{\"room\":4}'\n  });\n  await first.text();\n  const second = await fetch(base + '/maps#west', {\n    method: 'POST', body: '{\"room\":5}',\n    headers: { 'Content-Type': 'application/json', Accept: 'application/json' }\n  });\n  await second.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "/maps?floor=2 text/plain;charset=UTF-8 */*\n/maps application/json application/json"
          ]
        },
        "partB": {
          "ask": "Which statement describes an HTTP representation?",
          "options": [
            "It describes the connection route used to carry a resource between peers.",
            "It describes the permission record used to grant a client resource access.",
            "It describes the resource state transferred in a format chosen for exchange.",
            "It describes the server function used to select a matching resource request handler."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-principles-resources-l2-s3-q02",
        "topicId": "rest-principles-resources",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.post('/getUser', (req, res) => res.json({ id: 7 }));\napp.get('/users/7', (req, res) => res.json({ id: 7 }));\napp.get('/passes', (req, res) => {\n  res.sendStatus(req.get('Authorization') === 'Bearer museum' ? 200 : 401);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const [route, method] of [['/getUser', 'POST'], ['/users/7', 'GET']]) {\n    const reply = await fetch(base + route, { method });\n    console.log(method, reply.status, await reply.text());\n  }\n  const signed = await fetch(base + '/passes', { headers: { Authorization: 'Bearer museum' } });\n  await signed.text();\n  const unsigned = await fetch(base + '/passes');\n  await unsigned.text();\n  console.log(signed.status, unsigned.status);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "POST 200 {\"id\":7}\nGET 200 {\"id\":7}\n200 401"
          ]
        },
        "partB": {
          "ask": "What does the uniform interface constraint encourage in a REST API?",
          "options": [
            "A shared set of interaction rules across the exposed resources.",
            "A shared set of database tables across the deployed services.",
            "A shared set of session records across the connected clients.",
            "A shared set of page templates across the returned responses."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-methods-l2-s3-q03",
        "topicId": "rest-methods",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nlet loaves = 1;\napp.patch('/bakery/set', (req, res) => { loaves = req.body.count; res.sendStatus(204); });\napp.patch('/bakery/add', (req, res) => { loaves += req.body.count; res.sendStatus(204); });\napp.get('/bakery/preview', (req, res) => { loaves++; res.json({ loaves }); });\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const patch = async (route, count) => {\n    const reply = await fetch(base + route, { method: 'PATCH',\n      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ count }) });\n    await reply.text();\n  };\n  await patch('/bakery/set', 4);\n  await patch('/bakery/set', 4);\n  console.log('set', loaves);\n  await patch('/bakery/add', 1);\n  await patch('/bakery/add', 1);\n  console.log('add', loaves);\n  for (let visit = 0; visit < 2; visit++) await (await fetch(base + '/bakery/preview')).text();\n  console.log('preview', loaves);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "set 4\nadd 6\npreview 8"
          ]
        },
        "partB": {
          "ask": "What does optimistic concurrency control add to an update API?",
          "options": [
            "It compares a client location with the location stored for a resource.",
            "It compares a client permission with the permission stored for a resource.",
            "It compares a client media type with the media type stored for a resource.",
            "It compares a client version with the version currently held for a resource."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how `loaves` changes across the requests and why repeating the read is risky.",
          "keyPoints": [
            "The two calls to `/bakery/set` leave `loaves` at 4.",
            "The two calls to `/bakery/add` raise `loaves` to 6.",
            "The two calls to `/bakery/preview` raise `loaves` to 8.",
            "A safe read should not request a change to business state."
          ],
          "modelAnswer": "The first call to `/bakery/set` assigns 4 to `loaves`, and the second assigns 4 again. The two calls to `/bakery/add` then add one apiece, leaving 6. Each call to `/bakery/preview` increments `loaves`, so the repeated read leaves 8. Crawlers and retries can repeat a read, making this business state change unsafe."
        }
      },
      {
        "id": "rest-methods-l2-s3-q04",
        "topicId": "rest-methods",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nlet removed = 0;\nlet exists = true;\napp.get('/ticket-orders/9', (req, res) => res.json({ exists }));\napp.delete('/ticket-orders/9', (req, res) => {\n  if (!exists) return res.sendStatus(404);\n  exists = false; removed++; res.sendStatus(204);\n});\napp.all('/ticket-orders/9', (req, res) => res.set('Allow', 'GET, HEAD, DELETE').sendStatus(405));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const blocked = await fetch(base + '/ticket-orders/9', { method: 'PUT' });\n  console.log(blocked.status, blocked.headers.get('allow'));\n  await blocked.text();\n  const statuses = [];\n  for (let attempt = 0; attempt < 2; attempt++) {\n    const reply = await fetch(base + '/ticket-orders/9', { method: 'DELETE' });\n    statuses.push(reply.status); await reply.text();\n  }\n  console.log(statuses.join(' '), removed);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "405 GET, HEAD, DELETE\n204 404 1"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a preflight request in cross-origin HTTP access?",
          "options": [
            "It lets a proxy estimate the size of the resource before downloading it.",
            "It lets a browser check server permission before sending a cross-origin call.",
            "It lets a client reserve the resource version before sending an update call.",
            "It lets a server choose the desired response format before processing a request body."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-status-codes-l2-s3-q05",
        "topicId": "rest-status-codes",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.get('/seeds/8', (req, res) => res.sendStatus(404));\napp.post('/seeds', (req, res) => res.sendStatus(typeof req.body.count === 'number' ? 201 : 422));\napp.all('/seeds/8', (req, res) => res.set('Allow', 'GET, HEAD').sendStatus(405));\napp.get('/greenhouse', (req, res) => {\n  if (!req.get('Authorization')) return res.set('WWW-Authenticate', 'Bearer realm=\"garden\"').sendStatus(401);\n  res.sendStatus(403);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const [route, method, body] of [['/seeds/8', 'GET'], ['/seeds', 'POST', '{}'], ['/seeds/8', 'PUT']]) {\n    const reply = await fetch(base + route, { method, body, headers: { 'Content-Type': 'application/json' } });\n    console.log(reply.status); await reply.text();\n  }\n  for (const headers of [{}, { Authorization: 'Bearer visitor' }]) {\n    const reply = await fetch(base + '/greenhouse', { headers });\n    console.log(reply.status, reply.headers.get('www-authenticate')); await reply.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "404\n422\n405\n401 Bearer realm=\"garden\"\n403 null"
          ]
        },
        "partB": {
          "ask": "What does the HTTP 202 status mean for a submitted task?",
          "options": [
            "The server finished the task and attached a copy of the resulting resource.",
            "The server moved the task and attached a link to the replacement resource.",
            "The server accepted the task while its processing may be incomplete.",
            "The server rejected the task while its credentials may still be refreshed."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-resource-urls-l2-s3-q06",
        "topicId": "rest-resource-urls",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst parcel = { id: 1, status: 'new' };\napp.post('/orders/1/cancel', (req, res) => { parcel.status = 'cancelled'; res.json(parcel); });\napp.patch('/orders/1', (req, res) => { parcel.status = req.body.status; res.json(parcel); });\napp.get('/orders', (req, res) => res.json([parcel]));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  await (await fetch(base + '/orders/1/cancel', { method: 'POST' })).text();\n  await (await fetch(base + '/orders/1', { method: 'PATCH',\n    headers: { 'Content-Type': 'application/json' }, body: '{\"status\":\"packed\"}' })).text();\n  for (const route of ['/orders', '/orders/']) {\n    const reply = await fetch(base + route);\n    console.log(reply.status, await reply.text());\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "200 [{\"id\":1,\"status\":\"packed\"}]\n200 [{\"id\":1,\"status\":\"packed\"}]"
          ]
        },
        "partB": {
          "ask": "What does a nested resource URL usually communicate?",
          "options": [
            "It places the resource under a parent to describe its preferred response format.",
            "It places the resource under a parent to describe its required credential format.",
            "It places the resource under a parent to describe its expected storage location.",
            "It places the resource under a parent to describe its relationship and collection scope."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-json-shapes-l2-s3-q07",
        "topicId": "rest-json-shapes",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst member = { id: 6, nickname: 'reader', passwordHash: 'hidden' };\nconst publicMember = ({ id, nickname }) => ({ id, nickname });\napp.get('/library/member', (req, res) => res.json(publicMember(member)));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/library/member');\n  console.log(await reply.text());\n  console.log(JSON.stringify({ fine: NaN, holds: [undefined] }));\n  try { console.log(JSON.stringify({ card: 2n })); }\n  catch (error) { console.log(error.name); }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "{\"id\":6,\"nickname\":\"reader\"}\n{\"fine\":null,\"holds\":[null]}\nTypeError"
          ]
        },
        "partB": {
          "ask": "Why can a stable response schema help API consumers?",
          "options": [
            "It lets clients rely on documented field names and value types.",
            "It lets clients infer database indexes from response field names.",
            "It lets clients derive access privileges from response field types.",
            "It lets clients infer transport encryption from response field order."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-query-params-l2-s3-q08",
        "topicId": "rest-query-params",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/gallery', (req, res) => res.json({ tag: req.query.tag }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const query of ['tag=ink&tag=clay', 'tag=ink,clay']) {\n    const reply = await fetch(base + '/gallery?' + query);\n    console.log(await reply.text());\n  }\n  const search = new URLSearchParams({ title: 'blue sky&sea' });\n  console.log(search.toString());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "{\"tag\":[\"ink\",\"clay\"]}\n{\"tag\":\"ink,clay\"}\ntitle=blue+sky%26sea"
          ]
        },
        "partB": {
          "ask": "Why validate query parameters before using them for a search?",
          "options": [
            "They describe stored columns and can select a replacement database schema.",
            "They describe client privileges and can select a different permission model.",
            "They contain client input and can have an unexpected type or numeric range.",
            "They contain response metadata and can describe a different cache lifetime."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how `req.query.tag` differs between the calls and how `search` encodes its value.",
          "keyPoints": [
            "Repeated `tag` keys produce an array under the default simple parser.",
            "A comma within one `tag` value stays inside a string.",
            "`URLSearchParams` encodes a space as a plus sign.",
            "The ampersand in the value becomes `%26`."
          ],
          "modelAnswer": "The first call repeats `tag`, so `req.query.tag` is an array containing two strings. The second call sends one value containing a comma, so `req.query.tag` is a string. When `search` is serialized, `URLSearchParams` encodes the space as a plus sign. It encodes the ampersand as `%26` so that it stays part of the value."
        }
      },
      {
        "id": "rest-pagination-l2-s3-q09",
        "topicId": "rest-pagination",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst films = ['f1', 'f2', 'f3', 'f4'];\napp.get('/cinema', (req, res) => {\n  if (req.query.cursor !== undefined) {\n    return res.status(400).json({ error: { code: 'BAD_CURSOR' } });\n  }\n  const offset = Number(req.query.offset || 0);\n  res.json(films.slice(offset, offset + 2));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  console.log(await (await fetch(base + '/cinema?offset=0')).text());\n  films.unshift('f0');\n  console.log(await (await fetch(base + '/cinema?offset=2')).text());\n  const reply = await fetch(base + '/cinema?cursor=broken');\n  console.log(reply.status, (await reply.json()).error.code);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "[\"f1\",\"f2\"]\n[\"f2\",\"f3\"]\n400 BAD_CURSOR"
          ]
        },
        "partB": {
          "ask": "What property should the ordering for cursor pagination have?",
          "options": [
            "A changing sort key with a tie breaker that depends on the current page.",
            "A stable sort key with a tie breaker that uniquely identifies a position.",
            "A grouped sort key with a tie breaker that depends on the response size.",
            "A localized sort key with a tie breaker that tracks the client language."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-errors-l2-s3-q10",
        "topicId": "rest-errors",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/ferry/manifest', async (req, res) => {\n  throw new Error('database password exposed');\n});\napp.get('/ferry/booking', async (req, res) => {\n  throw Object.assign(new Error('bad booking'), { status: 422, code: 'BAD_BOOKING',\n    details: [{ field: 'seat', message: 'required' }, { field: 'deck', message: 'unknown' }] });\n});\napp.use((err, req, res, next) => {\n  res.status(err.status || 500).json({ error: {\n    code: err.code || 'INTERNAL', details: err.details || []\n  } });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const route of ['/ferry/manifest', '/ferry/booking']) {\n    const reply = await fetch(base + route);\n    console.log(reply.status, await reply.text());\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "500 {\"error\":{\"code\":\"INTERNAL\",\"details\":[]}}\n422 {\"error\":{\"code\":\"BAD_BOOKING\",\"details\":[{\"field\":\"seat\",\"message\":\"required\"},{\"field\":\"deck\",\"message\":\"unknown\"}]}}"
          ]
        },
        "partB": {
          "ask": "What is a useful role of a request correlation identifier?",
          "options": [
            "It lets a client recover the credential used to authorize a failed operation.",
            "It lets a proxy recover the session used to negotiate a failed connection.",
            "It lets a browser recover the payload used to compose a failed submission.",
            "It lets an operator connect a failed response to related server log entries."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-errors-l2-s3-q11",
        "topicId": "rest-errors",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst failure = (code, message) => ({ error: { code, message } });\napp.post('/orchard/crates', (req, res) => {\n  if (!Number.isInteger(req.body.weight)) {\n    return res.status(422).json(failure('BAD_WEIGHT', 'Use an integer'));\n  }\n  res.sendStatus(201);\n});\napp.use((req, res) => res.status(404).json(failure('NO_ROUTE', 'Path not found')));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const invalid = await fetch(base + '/orchard/crates', { method: 'POST',\n    headers: { 'Content-Type': 'application/json' }, body: '{\"weight\":\"heavy\"}' });\n  console.log(invalid.status, await invalid.text());\n  const missing = await fetch(base + '/orchard/baskets');\n  console.log(missing.status, await missing.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "422 {\"error\":{\"code\":\"BAD_WEIGHT\",\"message\":\"Use an integer\"}}\n404 {\"error\":{\"code\":\"NO_ROUTE\",\"message\":\"Path not found\"}}"
          ]
        },
        "partB": {
          "ask": "Why keep a machine-readable error code separate from its message?",
          "options": [
            "It lets clients select a response language through the HTTP status value.",
            "It lets clients branch on a stable value while explanatory wording evolves.",
            "It lets clients infer a database key through the displayed message length.",
            "It lets clients determine a retry delay through the displayed message order."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-caching-l2-s3-q12",
        "topicId": "rest-caching",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/clinic/private', (req, res) => {\n  res.set('Cache-Control', 'no-store').json({ queue: 2 });\n});\napp.get('/clinic/notice', (req, res) => {\n  res.set('Cache-Control', 'no-cache').json({ open: true });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const route of ['/clinic/private', '/clinic/notice']) {\n    const reply = await fetch(base + route);\n    const tag = reply.headers.get('etag');\n    console.log(reply.headers.get('cache-control'), tag !== null, tag?.startsWith('W/'));\n    await reply.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "no-store true true\nno-cache true true"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the HTTP response header `Vary`?",
          "options": [
            "It names request headers used to select a cached representation.",
            "It names response headers used to calculate a resource expiration time.",
            "It names request headers used to prove a caller has resource permission.",
            "It names response headers used to advertise the allowed resource methods."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step what the cache directives mean and how the code checks the `ETag` values.",
          "keyPoints": [
            "`no-store` instructs caches not to store the response.",
            "`no-cache` permits storage but requires validation before reuse.",
            "Express generates an `ETag` for these `res.json` responses.",
            "The `W/` prefix identifies a weak validator."
          ],
          "modelAnswer": "The first response uses `no-store`, which instructs caches not to store it. The second uses `no-cache`, which permits storage but requires validation before reuse. Express adds a weak `ETag` to each of these `res.json` responses. The code tests that the header exists and starts with `W/`, printing `true` for both tests on each response."
        }
      },
      {
        "id": "rest-auth-vs-authz-l2-s3-q13",
        "topicId": "rest-auth-vs-authz",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst mealOrder = { id: 5, owner: 'cook' };\napp.get('/canteen/orders/5', (req, res) => {\n  const token = req.get('Authorization');\n  if (!token) return res.set('WWW-Authenticate', 'Bearer realm=\"canteen\"').sendStatus(401);\n  const principal = token === 'Bearer cook' ? 'cook' : 'guest';\n  res.sendStatus(principal === mealOrder.owner ? 200 : 403);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const token of ['Bearer cook', 'Bearer guest', null]) {\n    const reply = await fetch(base + '/canteen/orders/5', {\n      headers: token ? { Authorization: token } : {}\n    });\n    console.log(reply.status, reply.headers.get('www-authenticate'));\n    await reply.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "200 null\n403 null\n401 Bearer realm=\"canteen\""
          ]
        },
        "partB": {
          "ask": "What does the principle of least privilege recommend for API access?",
          "options": [
            "Grant access according to the broadest role supported by the entire application.",
            "Grant access according to the largest scope requested during registration.",
            "Grant access according to the actual permissions required for the intended work.",
            "Grant access according to the network location used during authentication."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-auth-vs-authz-l2-s3-q14",
        "topicId": "rest-auth-vs-authz",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst bouquetOrder = { id: '2', owner: 'florist' };\napp.get('/florist/orders/:id', (req, res) => {\n  if (req.get('Authorization') !== 'Bearer stem') return res.sendStatus(401);\n  if (req.params.id !== bouquetOrder.id || bouquetOrder.owner !== 'courier') return res.sendStatus(404);\n  res.json(bouquetOrder);\n});\napp.get('/florist/profile', (req, res) => {\n  res.sendStatus(req.get('Authorization') === 'Bearer stem' ? 200 : 401);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const id of ['2', '99']) {\n    const reply = await fetch(base + '/florist/orders/' + id, { headers: { Authorization: 'Bearer stem' } });\n    console.log(reply.status); await reply.text();\n  }\n  for (const token of ['Bearer stem', 'Bearer thorn', null]) {\n    const reply = await fetch(base + '/florist/profile', { headers: token ? { Authorization: token } : {} });\n    console.log(reply.status); await reply.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "404\n404\n200\n401\n401"
          ]
        },
        "partB": {
          "ask": "Why should a bearer credential be protected while it is in transit?",
          "options": [
            "Possession can let another party act with the credential holder’s authority.",
            "Possession can let another party derive the database record storage encryption key.",
            "Possession can let another party extend the credential expiry on the server.",
            "Possession can let another party determine the password from its signature."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-security-basics-l2-s3-q15",
        "topicId": "rest-security-basics",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json({ limit: 64 }));\napp.post('/archive/search', (req, res) => {\n  const filter = { shelf: req.body.shelf };\n  res.json({ filter, valid: typeof req.body.shelf === 'string' });\n});\napp.use((err, req, res, next) => res.status(err.status || 500).json({ error: 'REJECTED' }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/archive/search', { method: 'POST',\n    headers: { 'Content-Type': 'application/json' }, body: '{\"shelf\":{\"$gt\":\"\"}}' });\n  console.log(await reply.text());\n  const large = await fetch(base + '/archive/search', { method: 'POST',\n    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ shelf: 'x'.repeat(100) }) });\n  console.log(large.status); await large.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "{\"filter\":{\"shelf\":{\"$gt\":\"\"}},\"valid\":false}\n413"
          ]
        },
        "partB": {
          "ask": "What is a primary purpose of rate limiting on a public API?",
          "options": [
            "It controls the resource output fields a client receives when it requests a response.",
            "It controls the media formats a client receives when it requests a response.",
            "It controls the credential scope a client receives when it requests a session.",
            "It controls the request volume a client contributes during a defined interval."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-security-basics-l2-s3-q16",
        "topicId": "rest-security-basics",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst tutor = { id: 3, name: 'mentor', passwordHash: 'secret', role: 'reader' };\nconst visible = ({ id, name, role }) => ({ id, name, role });\napp.get('/school/tutor', (req, res) => res.json(visible(tutor)));\napp.patch('/school/tutor', (req, res) => {\n  Object.assign(tutor, req.body);\n  res.json(visible(tutor));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const before = await fetch(base + '/school/tutor');\n  console.log(Object.keys(await before.json()).join(','));\n  const after = await fetch(base + '/school/tutor', { method: 'PATCH',\n    headers: { 'Content-Type': 'application/json' }, body: '{\"role\":\"admin\"}' });\n  await after.text();\n  console.log(JSON.stringify(tutor));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "id,name,role\n{\"id\":3,\"name\":\"mentor\",\"passwordHash\":\"secret\",\"role\":\"admin\"}"
          ]
        },
        "partB": {
          "ask": "Why can a cookie-authenticated API need protection against cross-site request forgery?",
          "options": [
            "A browser can expose a cookie value to a page that uses a separate origin.",
            "A browser can attach cookies to a request triggered from a separate origin.",
            "A browser can rewrite a cookie scope from a page that uses a separate origin.",
            "A browser can replace a cookie signature on a request to a separate origin."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how `visible` affects output and how the request changes `tutor`.",
          "keyPoints": [
            "`visible` returns `id`, `name` and `role` without `passwordHash`.",
            "Mapping the response does not restrict writable fields.",
            "`Object.assign` copies the supplied `role` into `tutor`.",
            "An allowlist of editable fields would protect the privileged `role`."
          ],
          "modelAnswer": "The first response passes through `visible`, so its keys exclude `passwordHash`. The update then uses `Object.assign` to copy the submitted `role` into `tutor`. The mapper filters the response but does not limit what the update can change. The final internal record retains `passwordHash` and has the elevated `role`, so the handler needs an allowlist of editable fields."
        }
      },
      {
        "id": "rest-fetch-client-l2-s3-q17",
        "topicId": "rest-fetch-client",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/observatory/slow', (req, res) => {\n  const timer = setTimeout(() => res.json({ ready: true }), 500);\n  res.on('close', () => clearTimeout(timer));\n});\napp.get('/observatory/empty', (req, res) => res.status(204).end());\napp.get('/observatory/note', (req, res) => res.type('text').send('cloudy'));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  await (await fetch(base + '/observatory/note')).text();\n  try { await fetch(base + '/observatory/slow', { signal: AbortSignal.timeout(50) }); }\n  catch (error) { console.log(error.name); }\n  for (const route of ['/observatory/empty', '/observatory/note']) {\n    const reply = await fetch(base + route);\n    try { console.log(await reply.json()); }\n    catch (error) { console.log(reply.status, error.name); }\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "TimeoutError\n204 SyntaxError\n200 SyntaxError"
          ]
        },
        "partB": {
          "ask": "What does consuming a fetch response body mean for later reads?",
          "options": [
            "The body stream is used up, so later reads need a previously created clone.",
            "The body stream is buffered, so later reads can choose a different encoding.",
            "The body stream is renewed, so later reads can request another fresh server copy.",
            "The body stream is detached, so later reads must provide another credential."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-fetch-client-l2-s3-q18",
        "topicId": "rest-fetch-client",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.post('/pottery/paint', (req, res) => res.json({ parsed: req.body ?? null }));\napp.get('/pottery/missing', (req, res) => res.status(404).json({ error: 'NO_GLAZE' }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const headers of [{}, { 'Content-Type': 'application/json' }]) {\n    const reply = await fetch(base + '/pottery/paint', {\n      method: 'POST', headers, body: '{\"shade\":\"ochre\"}'\n    });\n    console.log(await reply.text());\n  }\n  try {\n    const reply = await fetch(base + '/pottery/missing');\n    console.log('resolved', reply.ok, reply.status); await reply.text();\n  } catch (error) { console.log('rejected', error.name); }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give every output line in order, keeping JSON compact.",
          "accepted": [
            "{\"parsed\":null}\n{\"parsed\":{\"shade\":\"ochre\"}}\nresolved false 404"
          ]
        },
        "partB": {
          "ask": "Why should a fetch client treat automatic retries of writes with care?",
          "options": [
            "A retry can replace request headers with values from the response.",
            "A retry can expose response bodies to pages loaded from a separate origin.",
            "A retry can repeat a committed operation after the client loses its reply.",
            "A retry can convert response metadata into a successful application result."
          ],
          "correct": 2
        }
      }
    ],
};
