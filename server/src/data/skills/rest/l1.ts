// REST, level 1 (basics): 3 sets of 21 questions (one file of Node code per question, run with Node 22 and Express 5).
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const REST_LEVEL_1: QuestionBank = {
  skillId: "rest",
  level: 1,
  questions: [
      {
        "id": "rest-http-basics-l1-s1-q01",
        "topicId": "rest-http-basics",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/museum', (req, res) => res.json({ room: 'maps' }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const address = new URL('/museum?floor=2#guide', base);\n  await (await fetch(address)).text();\n  console.log(address.pathname);\n  console.log(address.search);\n  console.log(address.hash);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "/museum\n?floor=2\n#guide"
          ]
        },
        "partB": {
          "ask": "What is the role of a URL fragment in an HTTP link?",
          "options": [
            "It provides credentials that the server checks before routing requests.",
            "It selects the HTTP method that the server uses for requests.",
            "It identifies a section that the client handles within a resource.",
            "It specifies the media format that the server uses for responses."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-principles-resources-l1-s1-q02",
        "topicId": "rest-principles-resources",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/locker', (req, res) => {\n  res.sendStatus(req.get('Authorization') === 'Bearer bronze' ? 200 : 401);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const first = await fetch(base + '/locker', { headers: { Authorization: 'Bearer bronze' } });\n  console.log(first.status);\n  await first.text();\n  const second = await fetch(base + '/locker');\n  console.log(second.status);\n  await second.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "200\n401"
          ]
        },
        "partB": {
          "ask": "What does statelessness mean for requests to a REST API?",
          "options": [
            "A request carries enough context for the server to handle it fully.",
            "A server keeps the preceding request as context for the next one.",
            "A client submits its database tables as context for the next request.",
            "A response supplies the HTTP method used for the next client call."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-methods-l1-s1-q03",
        "topicId": "rest-methods",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nlet bakeryOrders = [7];\nlet removed = 0;\napp.delete('/orders/7', (req, res) => {\n  const before = bakeryOrders.length;\n  bakeryOrders = bakeryOrders.filter(number => number !== 7);\n  removed += before - bakeryOrders.length;\n  res.sendStatus(before > bakeryOrders.length ? 204 : 404);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (let attempt = 0; attempt < 2; attempt++) {\n    const response = await fetch(base + '/orders/7', { method: 'DELETE' });\n    console.log(response.status);\n    await response.text();\n  }\n  console.log(removed);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "204\n404\n1"
          ]
        },
        "partB": {
          "ask": "What does idempotency mean for an HTTP operation?",
          "options": [
            "Repeated requests return matching response bodies despite changes in state.",
            "Repeated requests share a connection while performing separate state changes.",
            "Repeated requests create separate resources with equivalent stored entry content.",
            "Repeated requests have the same intended effect as one such request."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step in your own words how the two requests change `bakeryOrders`, choose their statuses, and update `removed`.",
          "keyPoints": [
            "`bakeryOrders` starts with one order numbered 7.",
            "The first `DELETE` removes the order and returns 204.",
            "The second `DELETE` finds no order and returns 404.",
            "`removed` reaches 1 because the second call removes nothing."
          ],
          "modelAnswer": "`bakeryOrders` starts with order 7. The first request removes it, adds one to `removed`, and returns 204. The second request finds an empty array, adds zero, and returns 404. The final value of `removed` is 1, so repeating the deletion does not remove another order."
        }
      },
      {
        "id": "rest-status-codes-l1-s1-q04",
        "topicId": "rest-status-codes",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.post('/orders', (req, res) => {\n  const floristOrder = { id: 12, bouquet: 'tulips' };\n  res.location('/orders/' + floristOrder.id).status(201).json(floristOrder);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/orders', { method: 'POST' });\n  console.log(response.status, response.headers.get('Location'));\n  await response.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "201 /orders/12"
          ]
        },
        "partB": {
          "ask": "What do the hundreds digits in HTTP status codes describe?",
          "options": [
            "They identify the application resource selected by the request path.",
            "They group responses into broad categories describing the request outcome.",
            "They describe the encoding format selected for the response body.",
            "They indicate the protocol version negotiated for the client connection."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-resource-urls-l1-s1-q05",
        "topicId": "rest-resource-urls",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst cafeOrders = [{ id: 2, drink: 'tea' }];\napp.get('/orders', (req, res) => res.json(cafeOrders));\napp.get('/orders/:id', (req, res) => {\n  res.json(cafeOrders.find(cup => cup.id === Number(req.params.id)));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/orders', '/orders/2']) {\n    const response = await fetch(base + path);\n    console.log(response.status, await response.text());\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "200 [{\"id\":2,\"drink\":\"tea\"}]\n200 {\"id\":2,\"drink\":\"tea\"}"
          ]
        },
        "partB": {
          "ask": "Why are resource nouns useful in REST URL design?",
          "options": [
            "They name entities while HTTP methods express the requested operations.",
            "They encode credentials while HTTP headers describe the requested operations.",
            "They select databases while HTTP methods choose the stored record formats.",
            "They describe screens while HTTP headers select the active user interface."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-json-shapes-l1-s1-q06",
        "topicId": "rest-json-shapes",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/observatory', (req, res) => {\n  const sighting = { note: undefined, seen: new Date('2024-01-02T00:00:00Z'), moon: null };\n  res.type('json').send(JSON.stringify(sighting));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/observatory');\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "{\"seen\":\"2024-01-02T00:00:00.000Z\",\"moon\":null}"
          ]
        },
        "partB": {
          "ask": "Why does an API define a consistent JSON response shape?",
          "options": [
            "It lets clients determine the network route from object property names.",
            "It lets clients recover server variables from their JSON property names.",
            "It lets clients understand the expected fields and their value types.",
            "It lets clients select HTTP methods from the order of object properties."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-query-params-l1-s1-q07",
        "topicId": "rest-query-params",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst repairs = [{ job: 'hinge', status: 'open' }, { job: 'lamp', status: 'closed' }];\napp.get('/repairs', (req, res) => {\n  res.json(repairs.filter(repair => repair.status === req.query.status));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/repairs?status=open');\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "[{\"job\":\"hinge\",\"status\":\"open\"}]"
          ]
        },
        "partB": {
          "ask": "What is a common purpose of query parameters on collection requests?",
          "options": [
            "They supply account credentials through the numeric parts of a URL.",
            "They express selection criteria without changing the underlying collection path.",
            "They replace response headers with settings stored in the resource path.",
            "They choose transport protocols through the textual parts of a URL."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-pagination-l1-s1-q08",
        "topicId": "rest-pagination",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst books = ['atlas', 'botany', 'cooking', 'drama', 'essays'];\napp.get('/shelf', (req, res) => {\n  const offset = Number(req.query.offset);\n  const limit = Number(req.query.limit);\n  res.json(books.slice(offset, offset + limit));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/shelf?offset=2&limit=2');\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "[\"cooking\",\"drama\"]"
          ]
        },
        "partB": {
          "ask": "What is a practical reason to paginate a collection response?",
          "options": [
            "It converts resource identifiers into credentials accepted by the application.",
            "It combines separate HTTP methods into a single database transaction.",
            "It makes collection changes appear as new HTTP protocol versions.",
            "It bounds response size and lets clients retrieve manageable portions."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step in your own words how `offset`, `limit`, and `books.slice` produce the returned page.",
          "keyPoints": [
            "`offset` becomes the number 2.",
            "`limit` becomes the number 2.",
            "`books.slice` uses start index 2 and exclusive end index 4.",
            "The page contains cooking and drama in that order."
          ],
          "modelAnswer": "The route converts the two query values into numbers. With `offset` equal to 2, it skips atlas and botany. Adding `limit` gives an exclusive end index of 4 for `books.slice`. The response therefore contains cooking and drama in their original order."
        }
      },
      {
        "id": "rest-errors-l1-s1-q09",
        "topicId": "rest-errors",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst failure = (code, message) => ({ error: { code, message } });\napp.post('/pottery', (req, res) => {\n  if (!req.body.clay) return res.status(400).json(failure('CLAY_REQUIRED', 'Choose clay'));\n  res.sendStatus(201);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/pottery', {\n    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}'\n  });\n  console.log(response.status, await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "400 {\"error\":{\"code\":\"CLAY_REQUIRED\",\"message\":\"Choose clay\"}}"
          ]
        },
        "partB": {
          "ask": "Why use a shared error response shape across API routes?",
          "options": [
            "It lets clients rebuild failed requests using the response property order.",
            "It lets clients interpret failed requests as successful resource creation attempts.",
            "It lets clients handle failures with consistent parsing and presentation logic.",
            "It lets clients infer database schemas using the response message length."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-versioning-l1-s1-q10",
        "topicId": "rest-versioning",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst oldTrail = express.Router();\nconst newTrail = express.Router();\noldTrail.get('/trail', (req, res) => res.json({ name: 'ridge' }));\nnewTrail.get('/trail', (req, res) => res.json({ title: 'ridge' }));\napp.use('/v1', oldTrail);\napp.use('/v2', newTrail);\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/v1/trail', '/v2/trail']) {\n    console.log(await (await fetch(base + path)).text());\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "{\"name\":\"ridge\"}\n{\"title\":\"ridge\"}"
          ]
        },
        "partB": {
          "ask": "What is a common purpose of an explicit API version?",
          "options": [
            "It lets clients select a stable contract while incompatible changes are introduced.",
            "It lets clients choose a database while application contracts stay implicit.",
            "It lets clients choose a connection while transport settings change internally.",
            "It lets clients choose credentials while response contracts change without coordination."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-caching-l1-s1-q11",
        "topicId": "rest-caching",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/garden', (req, res) => {\n  res.set('Cache-Control', 'public, max-age=60').json({ flower: 'iris' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/garden');\n  console.log(response.headers.get('Cache-Control'));\n  await response.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "public, max-age=60"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a shared HTTP cache?",
          "options": [
            "It stores request credentials so unrelated clients can reuse verified identities.",
            "It stores database transactions so unrelated clients can commit pending writes.",
            "It stores application processes so unrelated clients can modify server memory.",
            "It stores reusable responses so multiple clients can reduce repeated transfers."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-idempotency-retries-l1-s1-q12",
        "topicId": "rest-idempotency-retries",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst parcelOrders = [];\napp.post('/orders', (req, res) => {\n  parcelOrders.push({ id: parcelOrders.length + 1 });\n  res.sendStatus(201);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (let attempt = 0; attempt < 2; attempt++) {\n    const response = await fetch(base + '/orders', { method: 'POST' });\n    await response.text();\n  }\n  console.log(parcelOrders.length);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "What does an idempotency key usually identify in a retry design?",
          "options": [
            "It identifies a client connection that may carry several unrelated operations.",
            "It identifies one intended operation across retries of the same request.",
            "It identifies a response format that may describe several unrelated resources.",
            "It identifies one server process across deployments of the same application."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-auth-vs-authz-l1-s1-q13",
        "topicId": "rest-auth-vs-authz",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/studio', (req, res) => {\n  if (req.get('Authorization') !== 'Bearer violet') {\n    return res.set('WWW-Authenticate', 'Bearer').sendStatus(401);\n  }\n  res.json({ session: 'drawing' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const token of ['Bearer violet', 'Bearer wrong', null]) {\n    const headers = token ? { Authorization: token } : {};\n    const response = await fetch(base + '/studio', { headers });\n    console.log(response.status);\n    await response.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "200\n401\n401"
          ]
        },
        "partB": {
          "ask": "How do authentication and authorization differ in an API?",
          "options": [
            "Authentication checks message syntax; authorization chooses the response representation format.",
            "Authentication selects a resource; authorization establishes the transport connection settings.",
            "Authentication verifies identity; authorization decides which actions that identity may perform.",
            "Authentication caches a response; authorization refreshes the stored representation content."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step in your own words how the three requests reach their statuses and what the `Authorization` check establishes.",
          "keyPoints": [
            "The first request supplies the expected `Bearer violet` credential.",
            "The wrong credential fails the same check as a missing credential.",
            "Failed checks return 401 with a `WWW-Authenticate` challenge.",
            "This route checks authentication without a separate permission check."
          ],
          "modelAnswer": "The first request supplies the expected credential in `Authorization`, so the route returns its JSON with status 200. The second request supplies a different credential and receives 401. The third request supplies no credential and also receives 401, with `WWW-Authenticate` set to `Bearer`. This is a simple authentication check; the route does not make a separate authorization decision about permissions."
        }
      },
      {
        "id": "rest-security-basics-l1-s1-q14",
        "topicId": "rest-security-basics",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst member = { name: 'weaver', role: 'reader' };\napp.patch('/guild/profile', (req, res) => {\n  Object.assign(member, req.body);\n  res.json(member);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/guild/profile', {\n    method: 'PATCH', headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ role: 'admin' })\n  });\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "{\"name\":\"weaver\",\"role\":\"admin\"}"
          ]
        },
        "partB": {
          "ask": "What does mass assignment mean in an API security discussion?",
          "options": [
            "Copying supplied properties into a record without restricting the writable fields.",
            "Splitting supplied properties across records to reduce the stored document size.",
            "Converting supplied properties into strings before validating their expected value types.",
            "Grouping supplied properties into a response to reduce the network transfer count."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-fetch-client-l1-s1-q15",
        "topicId": "rest-fetch-client",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/cinema/seat', (req, res) => res.status(404).send('Seat missing'));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const response = await fetch(base + '/cinema/seat');\n    console.log('resolved', response.ok, response.status);\n    await response.text();\n  } catch { console.log('rejected'); }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "resolved false 404"
          ]
        },
        "partB": {
          "ask": "Which situation can cause the `fetch` promise to reject?",
          "options": [
            "The server returns a response describing a failed input validation check.",
            "A network failure prevents the client from obtaining an HTTP response.",
            "The server returns a response describing a missing application resource path.",
            "A permission check produces a response denying access to a protected resource."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-methods-l1-s1-q16",
        "topicId": "rest-methods",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nlet downloads = 0;\napp.get('/archive/download', (req, res) => {\n  downloads += 1;\n  res.json({ downloads });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (let visit = 0; visit < 2; visit++) {\n    const response = await fetch(base + '/archive/download');\n    await response.text();\n  }\n  console.log(downloads);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "What does it mean for an HTTP method to be safe?",
          "options": [
            "Its intended semantics include creating a new application resource during retrieval.",
            "Its intended semantics include granting the client permission to change records.",
            "Its intended semantics include encrypting the response through application route handlers.",
            "Its intended semantics do not request a modification of application resource state."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-status-codes-l1-s1-q17",
        "topicId": "rest-status-codes",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/theater/backstage', (req, res) => {\n  if (!req.get('Authorization')) return res.set('WWW-Authenticate', 'Bearer').sendStatus(401);\n  if (req.get('Authorization') === 'Bearer audience') return res.sendStatus(403);\n  res.sendStatus(200);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const headers of [{}, { Authorization: 'Bearer audience' }]) {\n    const response = await fetch(base + '/theater/backstage', { headers });\n    console.log(response.status, response.headers.get('WWW-Authenticate'));\n    await response.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "401 Bearer\n403 null"
          ]
        },
        "partB": {
          "ask": "How should a client treat a server permission check?",
          "options": [
            "As an access decision the server enforces for a protected resource.",
            "As a layout preference the client applies to a protected screen.",
            "As a routing hint the client caches for a future connection.",
            "As a format choice the server advertises for a response body."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-resource-urls-l1-s1-q18",
        "topicId": "rest-resource-urls",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/orders', (req, res) => res.json({ workshop: 'frames' }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/orders', '/orders/']) {\n    const response = await fetch(base + path);\n    console.log(response.status);\n    await response.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "200\n200"
          ]
        },
        "partB": {
          "ask": "What does a path parameter typically identify in a resource URL?",
          "options": [
            "A response encoding selected through the client connection protocol settings.",
            "A client credential validated through the server authentication policy settings.",
            "A particular resource within the collection identified by the surrounding path.",
            "A retry interval specified through the client request scheduling policy settings."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-caching-l1-s1-q19",
        "topicId": "rest-caching",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/aquarium', (req, res) => res.json({ tank: 'reef' }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/aquarium');\n  const tag = response.headers.get('ETag');\n  console.log(tag !== null, tag?.startsWith('W/') === true);\n  await response.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "true true"
          ]
        },
        "partB": {
          "ask": "What role does an entity tag play in conditional HTTP requests?",
          "options": [
            "It names a database table so clients can select the storage backend.",
            "It supplies a login credential so clients can access the protected resource.",
            "It names a route handler so clients can select the application function.",
            "It identifies a representation version so clients can validate a cached response."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-auth-vs-authz-l1-s1-q20",
        "topicId": "rest-auth-vs-authz",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/radio/booth', (req, res) => {\n  res.set('WWW-Authenticate', 'Bearer realm=\"radio\"').sendStatus(401);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/radio/booth');\n  console.log(response.headers.get('WWW-Authenticate'));\n  await response.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "Bearer realm=\"radio\""
          ]
        },
        "partB": {
          "ask": "What is the authentication scheme in a Bearer challenge?",
          "options": [
            "A resource naming convention used to locate the database storage record.",
            "A credential mechanism where possession of a token supports authenticated access.",
            "A response encoding convention used to compress the server message content.",
            "A permission hierarchy where membership of a group determines resource access rights."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-fetch-client-l1-s1-q21",
        "topicId": "rest-fetch-client",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/orchard/empty', (req, res) => res.status(204).end());\napp.get('/orchard/notice', (req, res) => res.type('text').send('Harvest ready'));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/orchard/empty', '/orchard/notice']) {\n    const response = await fetch(base + path);\n    try {\n      await response.json();\n      console.log('parsed');\n    } catch (error) { console.log(error.name); }\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed result per line.",
          "accepted": [
            "SyntaxError\nSyntaxError"
          ]
        },
        "partB": {
          "ask": "What is a response body in an HTTP exchange?",
          "options": [
            "The message content conveying a representation or other payload from the service.",
            "The routing metadata carrying a destination address and port for the connection.",
            "The status metadata carrying a numeric result code and accompanying reason phrase.",
            "The request target carrying a resource path and query parameters for the server."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-http-basics-l1-s2-q01",
        "topicId": "rest-http-basics",
        "set": 2,
        "environment": "node",
        "code": "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  console.log(req.method + ' ' + req.url + ' HTTP/' + req.httpVersion);\n  console.log(req.headers['x-counter']);\n  res.end('ready');\n});\nserver.listen(0, async () => {\n  const port = server.address().port;\n  const response = await fetch('http://127.0.0.1:' + port + '/bakery?tray=2', {\n    headers: { 'X-Counter': 'pastry' }\n  });\n  await response.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "GET /bakery?tray=2 HTTP/1.1\npastry"
          ]
        },
        "partB": {
          "ask": "What is the general purpose of an HTTP request header?",
          "options": [
            "It describes the database tables that store a resource.",
            "It carries extra information about a request or client.",
            "It selects the JavaScript function that handles routing.",
            "It contains the response body returned by the server."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-principles-resources-l1-s2-q02",
        "topicId": "rest-principles-resources",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst orders = [{ id: 7, costume: 'wizard' }];\napp.get('/orders/:id', (req, res) => {\n  res.json(orders.find(order => order.id === Number(req.params.id)));\n});\napp.get('/orders', (req, res) => res.json(orders));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/orders/7', '/orders']) {\n    const response = await fetch(base + path);\n    const body = await response.json();\n    console.log(Array.isArray(body) ? 'array ' + body.length : 'object ' + body.id);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "object 7\narray 1"
          ]
        },
        "partB": {
          "ask": "What does stateless request handling mean for a REST API?",
          "options": [
            "The server stores previous requests to interpret later requests.",
            "The client opens a lasting connection to identify its resources.",
            "The database clears saved resources after completing a request.",
            "The request carries the context needed for the server to handle it."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the two requests produce their printed shapes and values.",
          "keyPoints": [
            "`/orders/7` matches the route with an identifier.",
            "`Number(req.params.id)` lets the lookup find the numeric identifier.",
            "`/orders` returns the collection as an array.",
            "`Array.isArray` chooses which property to print."
          ],
          "modelAnswer": "The first request reaches `/orders/:id`, where the identifier is converted to a number and matched against the stored record. That route sends one object, so `Array.isArray` is false and the client prints its identifier. The second request reaches `/orders` and receives the collection as an array. The client then prints the array length, which is one."
        }
      },
      {
        "id": "rest-methods-l1-s2-q03",
        "topicId": "rest-methods",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst badges = new Map();\nlet nextBadge = 1;\napp.put('/badges/:id', (req, res) => {\n  badges.set(req.params.id, req.body); res.sendStatus(204);\n});\napp.post('/badges', (req, res) => {\n  badges.set('issued-' + nextBadge++, req.body); res.sendStatus(201);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const method of ['PUT', 'POST']) {\n    for (let repeat = 0; repeat < 2; repeat++) {\n      const path = method === 'PUT' ? '/badges/fixed' : '/badges';\n      const response = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body: '{\"label\":\"guest\"}' });\n      await response.text();\n    }\n    console.log(method + ' ' + badges.size);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "PUT 1\nPOST 3"
          ]
        },
        "partB": {
          "ask": "Which statement describes a safe HTTP method?",
          "options": [
            "Its intended meaning is to read information without changing server state.",
            "Its intended meaning is to replace a resource using the supplied representation.",
            "Its intended meaning is to submit content for processing by the target resource.",
            "Its intended meaning is to remove the resource identified by the request address."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-status-codes-l1-s2-q04",
        "topicId": "rest-status-codes",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.delete('/drafts/4', (req, res) => {\n  res.status(204).send('removed');\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/drafts/4', { method: 'DELETE' });\n  console.log(response.status, (await response.text()).length);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "204 0"
          ]
        },
        "partB": {
          "ask": "What does the HTTP status class 2xx indicate?",
          "options": [
            "The client should follow a different address to continue processing.",
            "The server failed while attempting to process the received request.",
            "The server handled the request successfully as described by its status.",
            "The request needs a client-side correction before it can be handled."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-resource-urls-l1-s2-q05",
        "topicId": "rest-resource-urls",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst purchases = [{ id: 31, userId: 1, book: 'atlas' }, { id: 32, userId: 2, book: 'poems' }];\nconst select = id => purchases.filter(purchase => purchase.userId === Number(id));\napp.get('/users/:id/orders', (req, res) => res.json(select(req.params.id)));\napp.get('/orders', (req, res) => res.json(select(req.query.userId)));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/users/1/orders', '/orders?userId=1']) {\n    const response = await fetch(base + path);\n    console.log(JSON.stringify(await response.json()));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "[{\"id\":31,\"userId\":1,\"book\":\"atlas\"}]\n[{\"id\":31,\"userId\":1,\"book\":\"atlas\"}]"
          ]
        },
        "partB": {
          "ask": "Why do resource URLs commonly use nouns such as `/orders`?",
          "options": [
            "They place the database query language inside the public address.",
            "They place response formatting instructions inside the public address.",
            "They identify resources while HTTP methods express the operations.",
            "They identify templates while file extensions express the operations."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-json-shapes-l1-s2-q06",
        "topicId": "rest-json-shapes",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst songs = [{ title: 'Dawn' }, { title: 'Rain' }];\napp.get('/playlist', (req, res) => res.json(songs));\napp.get('/catalog', (req, res) => res.json({ data: songs, meta: { total: 8 } }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const playlist = await (await fetch(base + '/playlist')).json();\n  const catalog = await (await fetch(base + '/catalog')).json();\n  console.log(playlist[1].title);\n  console.log(catalog.data[0].title, catalog.meta.total);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "Rain\nDawn 8"
          ]
        },
        "partB": {
          "ask": "What does an API response schema describe?",
          "options": [
            "The expected structure and value types of the returned representation.",
            "The expected network hops and transport delays of the returned representation.",
            "The expected database indexes and storage pages of the returned representation.",
            "The expected screen layout and visual spacing of the returned representation."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-query-params-l1-s2-q07",
        "topicId": "rest-query-params",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst stalls = [{ name: 'pear', price: 4 }, { name: 'apple', price: 4 }, { name: 'lime', price: 2 }];\napp.get('/market', (req, res) => {\n  const keys = req.query.sort.split(',');\n  const sorted = [...stalls].sort((a, b) => {\n    for (const key of keys) {\n      const desc = key.startsWith('-');\n      const field = desc ? key.slice(1) : key;\n      const compared = a[field] < b[field] ? -1 : a[field] > b[field] ? 1 : 0;\n      if (compared) return desc ? -compared : compared;\n    }\n    return 0;\n  });\n  res.json(sorted.map(stall => stall.name));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/market?sort=-price,name');\n  console.log((await response.json()).join(','));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "apple,pear,lime"
          ]
        },
        "partB": {
          "ask": "What is a query parameter in a URL?",
          "options": [
            "A named value stored in the HTTP request body.",
            "A named value in the portion after the question mark.",
            "A named value embedded in the URL path segments.",
            "A named value stored in the response headers."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-pagination-l1-s2-q08",
        "topicId": "rest-pagination",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst exhibits = [{ id: 11 }, { id: 12 }, { id: 13 }, { id: 14 }];\napp.get('/gallery', (req, res) => {\n  const after = Number(req.query.after || 0);\n  const remaining = exhibits.filter(exhibit => exhibit.id > after);\n  const page = remaining.slice(0, 2);\n  const nextCursor = remaining.length > page.length ? page.at(-1).id : null;\n  res.json({ exhibits: page, nextCursor });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const first = await (await fetch(base + '/gallery')).json();\n  const second = await (await fetch(base + '/gallery?after=' + first.nextCursor)).json();\n  console.log(JSON.stringify(second));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "{\"exhibits\":[{\"id\":13},{\"id\":14}],\"nextCursor\":null}"
          ]
        },
        "partB": {
          "ask": "Why does a paginated API need a stable ordering?",
          "options": [
            "It gives the client a fixed byte length for page responses.",
            "It gives the server a shared cache entry for page responses.",
            "It gives resource identifiers the role of authentication credentials.",
            "It gives page boundaries a consistent meaning between requests."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-errors-l1-s2-q09",
        "topicId": "rest-errors",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/forecast', (req, res) => res.json({ sky: 'clear' }));\napp.use((req, res) => {\n  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'No matching route' } });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/unknown');\n  console.log(response.status);\n  console.log(JSON.stringify(await response.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "404\n{\"error\":{\"code\":\"NOT_FOUND\",\"message\":\"No matching route\"}}"
          ]
        },
        "partB": {
          "ask": "Why use a consistent error response shape across API routes?",
          "options": [
            "Clients can read failure information through predictable fields.",
            "Clients can repair failed network connections through response fields.",
            "Clients can infer internal database schemas through response fields.",
            "Clients can bypass permission checks through predictable response fields."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the unknown path reaches the final middleware and produces the output.",
          "keyPoints": [
            "`/unknown` does not match the `/forecast` route.",
            "The final `app.use` handles the unmatched request.",
            "`res.status(404)` sets the response status.",
            "`response.json` parses the structured error body."
          ],
          "modelAnswer": "The request for `/unknown` does not match the `/forecast` route. Express continues to the final `app.use` middleware, which sets status 404 and sends a structured error object. The client prints the response status. It then parses the body with `response.json` and prints that object as JSON."
        }
      },
      {
        "id": "rest-caching-l1-s2-q10",
        "topicId": "rest-caching",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/manual', (req, res) => {\n  const tag = '\"edition-3\"';\n  res.set('ETag', tag);\n  if (req.get('If-None-Match') === tag) return res.status(304).end();\n  res.type('text').send('Assembly guide');\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const first = await fetch(base + '/manual');\n  await first.text();\n  const second = await fetch(base + '/manual', { headers: { 'If-None-Match': first.headers.get('etag') } });\n  console.log(second.status, (await second.text()).length);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "304 0"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the HTTP response header `Vary`?",
          "options": [
            "It names response headers a browser script may access across origins.",
            "It names request headers that choose the credentials for authorization.",
            "It names request headers that affect selection of a cached representation.",
            "It names response headers that describe the permitted request methods."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-rate-limiting-l1-s2-q11",
        "topicId": "rest-rate-limiting",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nlet calls = 0;\napp.get('/ticket-desk', (req, res) => {\n  calls += 1;\n  if (calls > 2) return res.set('Retry-After', '45').status(429).json({ error: 'LIMIT' });\n  res.json({ seats: 6 });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (let attempt = 0; attempt < 3; attempt++) {\n    const response = await fetch(base + '/ticket-desk');\n    if (response.status === 429) console.log(response.headers.get('retry-after'));\n    await response.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "45"
          ]
        },
        "partB": {
          "ask": "What does a rate limiter typically control?",
          "options": [
            "The amount of stored content a resource can contain.",
            "The amount of memory a database index can consume.",
            "The number of properties a response object can contain.",
            "The number of requests a client can send in a period."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-auth-vs-authz-l1-s2-q12",
        "topicId": "rest-auth-vs-authz",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/admin/schedules', (req, res) => {\n  const token = req.get('Authorization');\n  const member = token === 'Bearer valid-reader' ? { role: 'reader' } : null;\n  if (!member) return res.sendStatus(401);\n  if (member.role !== 'admin') return res.sendStatus(403);\n  res.json({ shifts: 3 });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/admin/schedules', { headers: { Authorization: 'Bearer valid-reader' } });\n  console.log(response.status);\n  await response.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "403"
          ]
        },
        "partB": {
          "ask": "What does authentication establish for an API request?",
          "options": [
            "Whether an identified caller has permission to edit a protected resource.",
            "Whether the supplied credentials establish the identity of the caller.",
            "Whether a returned representation is fresh enough for cache reuse.",
            "Whether the submitted content meets the constraints of a resource schema."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-security-basics-l1-s2-q13",
        "topicId": "rest-security-basics",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst profile = { displayName: 'Maple', role: 'reader' };\napp.patch('/profile', (req, res) => {\n  const allowed = ['displayName'];\n  for (const field of allowed) {\n    if (Object.hasOwn(req.body, field)) profile[field] = req.body[field];\n  }\n  res.json(profile);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/profile', {\n    method: 'PATCH', headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ displayName: 'Cedar', role: 'admin' })\n  });\n  console.log(JSON.stringify(await response.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "{\"displayName\":\"Cedar\",\"role\":\"reader\"}"
          ]
        },
        "partB": {
          "ask": "Why should a public API use HTTPS for sensitive requests?",
          "options": [
            "It checks submitted fields against the database schema before storage.",
            "It protects traffic from being read or changed while in transit.",
            "It checks caller permissions before the application selects a route.",
            "It protects stored credentials by hashing them inside the database."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-fetch-client-l1-s2-q14",
        "topicId": "rest-fetch-client",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/locker', (req, res) => {\n  res.status(404).json({ message: 'Locker missing' });\n});\nasync function readLocker(url) {\n  const response = await fetch(url);\n  const body = await response.json();\n  if (!response.ok) throw new Error(body.message);\n  return body;\n}\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    await readLocker(base + '/locker');\n    console.log('opened');\n  } catch (error) {\n    console.log(error.message);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "Locker missing"
          ]
        },
        "partB": {
          "ask": "Why can a `fetch` request need an `AbortController`?",
          "options": [
            "To convert an HTTP error status into a rejected promise.",
            "To retry a failed HTTP request after a configured delay.",
            "To decode a JSON response body into a JavaScript object.",
            "To cancel a pending request when its result is no longer needed."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the helper turns this HTTP response into the printed message.",
          "keyPoints": [
            "`fetch` resolves with the HTTP 404 response.",
            "`response.json` reads the error body.",
            "`response.ok` is false, so the helper throws an `Error`.",
            "The `catch` block prints `error.message`."
          ],
          "modelAnswer": "The route sends a 404 response containing a message, and `fetch` resolves with that response. The helper reads the JSON body and finds that `response.ok` is false. It throws an `Error` using the message from the body, so the success print is skipped. The surrounding `catch` block prints the error message."
        }
      },
      {
        "id": "rest-vs-graphql-ws-l1-s2-q15",
        "topicId": "rest-vs-graphql-ws",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/departures', (req, res) => {\n  res.set('Content-Type', 'text/event-stream');\n  res.write('data: boarding\\n\\n');\n  res.end('data: departed\\n\\n');\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/departures');\n  const stream = await response.text();\n  for (const event of stream.trim().split('\\n\\n')) console.log(event);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "data: boarding\ndata: departed"
          ]
        },
        "partB": {
          "ask": "How does server-sent events communication differ from WebSocket communication?",
          "options": [
            "SSE carries client uploads; WebSocket communication carries server replies.",
            "SSE carries database queries; WebSocket communication carries database records.",
            "SSE carries server updates; WebSocket communication supports two-way messages.",
            "SSE carries HTML pages; WebSocket communication supports stylesheet updates."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-status-codes-l1-s2-q16",
        "topicId": "rest-status-codes",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst vouchers = new Set(['MINT']);\napp.post('/vouchers', (req, res) => {\n  const code = req.body.code;\n  if (typeof code !== 'string' || code.length < 3) return res.sendStatus(422);\n  if (vouchers.has(code)) return res.sendStatus(409);\n  vouchers.add(code);\n  res.sendStatus(201);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const code of ['MINT', 'x']) {\n    const response = await fetch(base + '/vouchers', {\n      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code })\n    });\n    console.log(response.status);\n    await response.text();\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "409\n422"
          ]
        },
        "partB": {
          "ask": "Which situation fits the HTTP status 201 Created?",
          "options": [
            "A request has succeeded by creating a new resource at the server.",
            "A request has been received for later processing that is still pending.",
            "A request has failed because the server encountered an internal fault.",
            "A request has been redirected to retrieve a resource at another address."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-json-shapes-l1-s2-q17",
        "topicId": "rest-json-shapes",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/sensor', (req, res) => {\n  const lines = [JSON.stringify(NaN), JSON.stringify([undefined, 5])];\n  try {\n    lines.push(JSON.stringify(1n));\n  } catch (error) {\n    lines.push(error.name);\n  }\n  res.type('text').send(lines.join('\\n'));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/sensor');\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "null\n[null,5]\nTypeError"
          ]
        },
        "partB": {
          "ask": "Which statement describes the JSON data format?",
          "options": [
            "It represents text values using the character encoding of a binary executable.",
            "It represents objects using the prototype links of a JavaScript runtime.",
            "It represents structured values using a language-independent text syntax.",
            "It represents function behavior using the instruction set of a virtual machine."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-pagination-l1-s2-q18",
        "topicId": "rest-pagination",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst parcels = [{ id: 21 }, { id: 22 }];\napp.get('/dispatch', (req, res) => {\n  const cursor = req.query.cursor;\n  if (cursor !== undefined && !/^\\d+$/.test(cursor)) {\n    return res.status(400).json({ error: { code: 'INVALID_CURSOR' } });\n  }\n  res.json(parcels.filter(parcel => parcel.id > Number(cursor || 0)));\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/dispatch?cursor=oops');\n  const body = await response.json();\n  console.log(response.status, body.error.code);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "400 INVALID_CURSOR"
          ]
        },
        "partB": {
          "ask": "How does offset pagination commonly choose a page?",
          "options": [
            "It follows a saved connection identifier to select a page.",
            "It skips a specified number of records before taking a page.",
            "It locates a specified record identifier before taking a page.",
            "It selects a different response media type before taking a page."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-errors-l1-s2-q19",
        "topicId": "rest-errors",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.post('/enrollments', (req, res) => {\n  res.status(422).json({ error: {\n    code: 'VALIDATION_FAILED',\n    details: [\n      { field: 'email', message: 'Use a valid address' },\n      { field: 'age', message: 'Must be at least 18' }\n    ]\n  } });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/enrollments', { method: 'POST' });\n  const body = await response.json();\n  console.log(body.error.code);\n  for (const detail of body.error.details) console.log(detail.field + ': ' + detail.message);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "VALIDATION_FAILED\nemail: Use a valid address\nage: Must be at least 18"
          ]
        },
        "partB": {
          "ask": "Why include a stable machine-readable code in an API error?",
          "options": [
            "It lets a client treat the error text as a successful response body.",
            "It lets a client use the error text to reconstruct a server stack trace.",
            "It lets a client use the error text as a credential for the next request.",
            "It lets a client recognize an error category when human wording changes."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-security-basics-l1-s2-q20",
        "topicId": "rest-security-basics",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json({ limit: '32b' }));\napp.post('/postcards', (req, res) => res.sendStatus(201));\napp.use((error, req, res, next) => {\n  res.status(error.status || 500).json({ error: 'BODY_REJECTED' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/postcards', {\n    method: 'POST', headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ note: 'x'.repeat(64) })\n  });\n  console.log(response.status);\n  await response.text();\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "413"
          ]
        },
        "partB": {
          "ask": "Why should an API avoid sending internal stack traces to clients?",
          "options": [
            "They can reveal implementation details that help an attacker probe the service.",
            "They can change the response status after the client has parsed it.",
            "They can grant the caller permissions assigned to the server process.",
            "They can turn the response body into code executed by a local database function."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-http-basics-l1-s2-q21",
        "topicId": "rest-http-basics",
        "set": 2,
        "environment": "node",
        "code": "const http = require('node:http');\nconst server = http.createServer((req, res) => {\n  res.end(req.url);\n});\nserver.listen(0, async () => {\n  const port = server.address().port;\n  const response = await fetch('http://127.0.0.1:' + port + '/trail?map=west#bridge');\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate printed lines on separate lines.",
          "accepted": [
            "/trail?map=west"
          ]
        },
        "partB": {
          "ask": "What does the authority component of an HTTP URL identify?",
          "options": [
            "The path of the requested resource within the application.",
            "The query values supplied to filter the requested representation.",
            "The target host and optional port used to reach the server.",
            "The media type expected in the returned resource representation."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-http-basics-l1-s3-q01",
        "topicId": "rest-http-basics",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.post('/library', (req, res) => {\n  console.log(req.get('Content-Type'));\n  console.log(req.get('Accept'));\n  res.sendStatus(204);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  await fetch(base + '/library', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json', Accept: 'text/plain' },\n    body: JSON.stringify({ shelf: 3 })\n  });\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "application/json\ntext/plain"
          ]
        },
        "partB": {
          "ask": "What is content negotiation in HTTP?",
          "options": [
            "Choosing a network port from the request body.",
            "Choosing a response format using client preferences.",
            "Choosing a database row from the request headers.",
            "Choosing a login identity using response metadata."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the library request reaches the handler and why it prints those two lines.",
          "keyPoints": [
            "`fetch` sends a `POST` request to `/library`.",
            "`Content-Type` describes the JSON request body.",
            "`Accept` requests a plain text response format.",
            "`req.get` reads the headers in the logged order."
          ],
          "modelAnswer": "`fetch` sends a `POST` request with a JSON body to `/library`. The `Content-Type` header describes the body as JSON. The `Accept` header says the client prefers plain text in the response. The handler reads those headers with `req.get` and prints them in that order."
        }
      },
      {
        "id": "rest-principles-resources-l1-s3-q02",
        "topicId": "rest-principles-resources",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst member = { id: 7, name: 'Reader' };\napp.post('/getUser', (req, res) => res.json(member));\napp.get('/users/7', (req, res) => res.json(member));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const [path, method] of [['/getUser', 'POST'], ['/users/7', 'GET']]) {\n    const response = await fetch(base + path, { method });\n    console.log(response.status, (await response.json()).id);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "200 7\n200 7"
          ]
        },
        "partB": {
          "ask": "Why do resource APIs commonly use a noun in the path?",
          "options": [
            "It encodes the response media format into the path.",
            "It selects the database engine behind this service.",
            "It declares the permission level needed for access.",
            "It identifies the entity addressed by the request."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-methods-l1-s3-q03",
        "topicId": "rest-methods",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nlet moisture = 2;\napp.patch('/garden', (req, res) => {\n  if ('set' in req.body) moisture = req.body.set;\n  if ('add' in req.body) moisture += req.body.add;\n  res.json({ moisture });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const body of [{ set: 5 }, { set: 5 }, { add: 1 }, { add: 1 }]) {\n    await fetch(base + '/garden', { method: 'PATCH',\n      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });\n  }\n  console.log(moisture);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "7"
          ]
        },
        "partB": {
          "ask": "What does a partial update mean for a resource?",
          "options": [
            "Changing selected fields of an existing resource.",
            "Replacing the complete stored resource representation.",
            "Creating a separate resource for the revision.",
            "Fetching a smaller representation for display."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-status-codes-l1-s3-q04",
        "topicId": "rest-status-codes",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.get('/loaves/:id', (req, res) => res.sendStatus(404));\napp.post('/loaves', (req, res) => {\n  res.sendStatus(typeof req.body.count === 'number' ? 201 : 400);\n});\napp.all('/loaves/:id', (req, res) => res.set('Allow', 'GET').sendStatus(405));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const missing = await fetch(base + '/loaves/8');\n  const invalid = await fetch(base + '/loaves', { method: 'POST',\n    headers: { 'Content-Type': 'application/json' }, body: '{}' });\n  const refused = await fetch(base + '/loaves/8', { method: 'DELETE' });\n  console.log(missing.status, invalid.status, refused.status);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "404 400 405"
          ]
        },
        "partB": {
          "ask": "What does the HTTP 2xx status family describe?",
          "options": [
            "A request requiring a different destination.",
            "A request rejected because of client input.",
            "A request handled successfully by the server.",
            "A request failing during server processing."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-resource-urls-l1-s3-q05",
        "topicId": "rest-resource-urls",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst order = { id: 1, status: 'open' };\napp.post('/orders/1/cancel', (req, res) => {\n  order.status = 'cancelled'; res.json(order);\n});\napp.patch('/orders/1', (req, res) => {\n  order.status = req.body.status; res.json(order);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  await fetch(base + '/orders/1/cancel', { method: 'POST' });\n  const response = await fetch(base + '/orders/1', { method: 'PATCH',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ status: 'open' }) });\n  console.log(JSON.stringify(await response.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "{\"id\":1,\"status\":\"open\"}"
          ]
        },
        "partB": {
          "ask": "What is a nested resource URL commonly used to express?",
          "options": [
            "A cache duration attached to a parent resource.",
            "A relationship between a parent and a child.",
            "A response format attached to a parent resource.",
            "A login session shared by a parent and a child."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-json-shapes-l1-s3-q06",
        "topicId": "rest-json-shapes",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst account = { id: 4, nickname: 'Painter', passwordHash: 'hidden' };\nconst publicMember = ({ id, nickname }) => ({ id, nickname });\napp.get('/club', (req, res) => res.json(publicMember(account)));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/club');\n  console.log(JSON.stringify(await response.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "{\"id\":4,\"nickname\":\"Painter\"}"
          ]
        },
        "partB": {
          "ask": "Why define a stable JSON response shape?",
          "options": [
            "It lets clients rely on a predictable field contract.",
            "It makes database migrations run during incoming requests.",
            "It makes transport encryption cover stored records.",
            "It lets browsers infer permissions from field names."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-query-params-l1-s3-q07",
        "topicId": "rest-query-params",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.set('query parser', 'simple');\napp.get('/gallery', (req, res) => res.json({ tag: req.query.tag }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const query of ['tag=a&tag=b', 'tag=a,b']) {\n    const response = await fetch(base + '/gallery?' + query);\n    console.log(JSON.stringify(await response.json()));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "{\"tag\":[\"a\",\"b\"]}\n{\"tag\":\"a,b\"}"
          ]
        },
        "partB": {
          "ask": "What are query parameters commonly used for in a collection request?",
          "options": [
            "Describing the server certificate used for transport.",
            "Selecting the HTTP protocol version for the connection.",
            "Declaring the response status before processing begins.",
            "Expressing filters and sorting choices for the collection."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the two gallery requests produce different values for `req.query.tag`.",
          "keyPoints": [
            "The app selects the `simple` query parser.",
            "`tag=a&tag=b` repeats the same query key.",
            "Repeated `tag` values become an array.",
            "`tag=a,b` supplies one string containing a comma."
          ],
          "modelAnswer": "The app uses the `simple` query parser. The first request repeats the `tag` key, so `req.query.tag` contains an array of two strings. The second request supplies one value containing a comma, so it remains a string. The route places that value into its JSON response, and the client prints the response."
        }
      },
      {
        "id": "rest-pagination-l1-s3-q08",
        "topicId": "rest-pagination",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst tracks = ['intro', 'chorus', 'bridge', 'outro'];\napp.get('/playlist', (req, res) => {\n  const offset = Number(req.query.offset);\n  res.json(tracks.slice(offset, offset + 2));\n});\napp.post('/playlist', (req, res) => { tracks.unshift('prelude'); res.sendStatus(201); });\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const first = await fetch(base + '/playlist?offset=0');\n  console.log(JSON.stringify(await first.json()));\n  await fetch(base + '/playlist', { method: 'POST' });\n  const next = await fetch(base + '/playlist?offset=2');\n  console.log(JSON.stringify(await next.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "[\"intro\",\"chorus\"]\n[\"chorus\",\"bridge\"]"
          ]
        },
        "partB": {
          "ask": "What does cursor pagination commonly use to locate a next page?",
          "options": [
            "The byte length of the previous response body.",
            "The total number of requests in the connection.",
            "A position marker supplied in a previous page result.",
            "A media type supplied in the previous response headers."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-errors-l1-s3-q09",
        "topicId": "rest-errors",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/theater', async (req, res) => {\n  await Promise.reject(new Error('private stage detail'));\n});\napp.use((err, req, res, next) => {\n  res.status(500).json({ error: 'Service problem' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/theater');\n  console.log(response.status, JSON.stringify(await response.json()));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "500 {\"error\":\"Service problem\"}"
          ]
        },
        "partB": {
          "ask": "Why is a consistent API error envelope useful to clients?",
          "options": [
            "It lets clients process failures with shared logic.",
            "It lets clients repair server storage through retries.",
            "It lets clients derive credentials from error fields.",
            "It lets clients choose server dependencies at runtime."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-caching-l1-s3-q10",
        "topicId": "rest-caching",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/weather/live', (req, res) => res.set('Cache-Control', 'no-store').json({ c: 18 }));\napp.get('/weather/review', (req, res) => res.set('Cache-Control', 'no-cache').json({ c: 18 }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/weather/live', '/weather/review']) {\n    const response = await fetch(base + path);\n    console.log(response.headers.get('Cache-Control'));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "no-store\nno-cache"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a conditional request?",
          "options": [
            "To attach several resource paths to one HTTP request.",
            "To validate a stored representation against the server.",
            "To replace the request method with a query parameter.",
            "To assign storage permissions using a response cookie value."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-auth-vs-authz-l1-s3-q11",
        "topicId": "rest-auth-vs-authz",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst parcel = { owner: 'buyer-a' };\napp.get('/parcel', (req, res) => {\n  const identity = req.get('X-Demo-Identity'); // Teaching stub, not real authentication.\n  if (!identity) return res.sendStatus(401);\n  res.sendStatus(identity === parcel.owner ? 200 : 403);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const identity of ['buyer-a', 'buyer-b']) {\n    const response = await fetch(base + '/parcel', { headers: { 'X-Demo-Identity': identity } });\n    console.log(response.status);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "200\n403"
          ]
        },
        "partB": {
          "ask": "Which statement describes authentication?",
          "options": [
            "It decides whether an HTTP response may be cached.",
            "It checks whether a request body is valid.",
            "It chooses which resource fields to return.",
            "It establishes the identity of the API caller."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-security-basics-l1-s3-q12",
        "topicId": "rest-security-basics",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\nconst voucher = { code: 'spring' };\nfunction matches(filter) {\n  const value = filter.code;\n  return typeof value === 'object' ? voucher.code > value.$gt : voucher.code === value;\n}\napp.post('/vouchers/unsafe', (req, res) => res.json({ found: matches({ code: req.body.code }) }));\napp.post('/vouchers/checked', (req, res) => {\n  if (typeof req.body.code !== 'string') return res.status(400).json({ error: 'Code must be text' });\n  res.json({ found: matches({ code: req.body.code }) });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/vouchers/unsafe', '/vouchers/checked']) {\n    const response = await fetch(base + path, { method: 'POST',\n      headers: { 'Content-Type': 'application/json' }, body: '{\"code\":{\"$gt\":\"\"}}' });\n    console.log(response.status, JSON.stringify(await response.json()));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "200 {\"found\":true}\n400 {\"error\":\"Code must be text\"}"
          ]
        },
        "partB": {
          "ask": "What does input validation establish at an API boundary?",
          "options": [
            "Whether the caller owns the requested resource.",
            "Whether the connection has transport encryption.",
            "Whether supplied values match expected constraints.",
            "Whether a response may be stored in a shared HTTP cache."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the unsafe voucher filter and the checked route handle the supplied object.",
          "keyPoints": [
            "The JSON body supplies an object with a `$gt` key.",
            "`matches` is a small operator simulation, not a database.",
            "The unsafe route interprets the object as a comparison.",
            "The checked route rejects a non-string `code` with status 400."
          ],
          "modelAnswer": "The request supplies an object with a `$gt` key as its `code` value. The unsafe route passes it into `matches`, a small simulation that treats this object as a comparison filter. The stored voucher text is greater than the empty string, so the result is true. The checked route requires a string and returns status 400 before calling `matches`."
        }
      },
      {
        "id": "rest-fetch-client-l1-s3-q13",
        "topicId": "rest-fetch-client",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/kettle', (req, res) => {\n  setTimeout(() => { if (!res.destroyed) res.send('ready'); }, 500).unref();\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    await fetch(base + '/kettle', { signal: AbortSignal.timeout(50) });\n  } catch (error) {\n    console.log(error.name);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "TimeoutError"
          ]
        },
        "partB": {
          "ask": "What happens to the promise from a completed HTTP 404 response in `fetch`?",
          "options": [
            "It rejects with a connection error for the caller.",
            "It resolves with a response the caller can inspect.",
            "It resolves with a parsed body instead of a response.",
            "It rejects with a JSON parsing error for the caller."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-docs-testing-l1-s3-q14",
        "topicId": "rest-docs-testing",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst document = { path: '/aquarium/tanks', status: 200 };\napp.get('/aquarium/pools', (req, res) => res.json([]));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + document.path);\n  console.log(response.status);\n  console.log(response.status === document.status ? 'PASS' : 'FAIL');\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "404\nFAIL"
          ]
        },
        "partB": {
          "ask": "What is the purpose of an API contract test?",
          "options": [
            "To compare observed behavior with a documented interface.",
            "To measure database storage against an allocated budget.",
            "To compare server CPU speed with a target hardware model.",
            "To measure browser layout against a visual design draft."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-methods-l1-s3-q15",
        "topicId": "rest-methods",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/museum', (req, res) => res.json({ rooms: 3 }));\napp.all('/museum', (req, res) => res.set('Allow', 'GET, HEAD').sendStatus(405));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/museum', { method: 'POST' });\n  console.log(response.status);\n  console.log(response.headers.get('Allow'));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "405\nGET, HEAD"
          ]
        },
        "partB": {
          "ask": "What is the intended purpose of an HTTP `HEAD` request?",
          "options": [
            "To submit replacement content for a resource.",
            "To request a partial change to stored content.",
            "To ask a server to remove a named resource.",
            "To retrieve metadata without a response body."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-status-codes-l1-s3-q16",
        "topicId": "rest-status-codes",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/trail/old', (req, res) => res.redirect(301, '/trail/new'));\napp.get('/trail/detour', (req, res) => res.redirect(302, '/trail/new'));\napp.get('/trail/new', (req, res) => res.send('arrived'));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const path of ['/trail/old', '/trail/detour']) {\n    const response = await fetch(base + path, { redirect: 'manual' });\n    console.log(response.status, response.headers.get('Location'));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "301 /trail/new\n302 /trail/new"
          ]
        },
        "partB": {
          "ask": "What does HTTP 204 indicate for a successful operation?",
          "options": [
            "The response includes the newly created resource address.",
            "The response redirects the client to another address.",
            "The response has no content body for the client to read.",
            "The response supplies part of the requested resource."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-query-params-l1-s3-q17",
        "topicId": "rest-query-params",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/florist', (req, res) => res.send(req.originalUrl.split('?')[1]));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const query = new URLSearchParams({ bouquet: 'rose & lily' });\n  const response = await fetch(base + '/florist?' + query);\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "bouquet=rose+%26+lily"
          ]
        },
        "partB": {
          "ask": "Why use a query builder when constructing a URL?",
          "options": [
            "It encodes values so separators retain their meaning.",
            "It encrypts values so intermediaries cannot read them.",
            "It validates values against the server database schema.",
            "It signs values so the server can establish an identity."
          ],
          "correct": 0
        }
      },
      {
        "id": "rest-caching-l1-s3-q18",
        "topicId": "rest-caching",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/clinic/summary', (req, res) => {\n  res.set('Cache-Control', 'private, max-age=60');\n  res.set('Cache-Control', 'public, max-age=60');\n  res.json({ appointment: 'consultation' });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/clinic/summary');\n  console.log(response.headers.get('Cache-Control'));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "public, max-age=60"
          ]
        },
        "partB": {
          "ask": "What is a shared HTTP cache?",
          "options": [
            "A response store inside one request handler call.",
            "A response store inside a single browser profile.",
            "A response store embedded in one database record.",
            "A response store serving requests from multiple clients."
          ],
          "correct": 3
        }
      },
      {
        "id": "rest-auth-vs-authz-l1-s3-q19",
        "topicId": "rest-auth-vs-authz",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst invoices = { 3: { owner: 'customer-a' } };\napp.get('/invoices/:id', (req, res) => {\n  const identity = req.get('X-Demo-Identity'); // Teaching stub, not real authentication.\n  const invoice = invoices[req.params.id];\n  if (!invoice || invoice.owner !== identity) return res.sendStatus(404);\n  res.sendStatus(200);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const id of [3, 9]) {\n    const response = await fetch(base + '/invoices/' + id,\n      { headers: { 'X-Demo-Identity': 'customer-b' } });\n    console.log(response.status);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "404\n404"
          ]
        },
        "partB": {
          "ask": "What is an object ownership check used for?",
          "options": [
            "Establishing the JSON syntax of a submitted object.",
            "Deciding whether a caller may access a specific record.",
            "Establishing the media type of a stored representation.",
            "Deciding how long a browser may reuse a cached response."
          ],
          "correct": 1
        }
      },
      {
        "id": "rest-security-basics-l1-s3-q20",
        "topicId": "rest-security-basics",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst instructor = { id: 6, displayName: 'Tutor', passwordHash: 'secret' };\nfunction publicInstructor(record) {\n  return { id: record.id, displayName: record.displayName };\n}\napp.get('/workshop', (req, res) => res.json(publicInstructor(instructor)));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/workshop');\n  console.log(Object.keys(await response.json()).sort().join(','));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "displayName,id"
          ]
        },
        "partB": {
          "ask": "Why should an API avoid exposing a password hash?",
          "options": [
            "It can reveal the TCP port used by the database.",
            "It can change the encoding used for JSON strings.",
            "It can enable offline attempts to guess a password.",
            "It can cause a browser to follow a redirect response."
          ],
          "correct": 2
        }
      },
      {
        "id": "rest-fetch-client-l1-s3-q21",
        "topicId": "rest-fetch-client",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.post('/cafe', (req, res) => res.json({ body: req.body ?? null }));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const body = JSON.stringify({ drink: 'tea' });\n  for (const headers of [{}, { 'Content-Type': 'application/json' }]) {\n    const response = await fetch(base + '/cafe', { method: 'POST', headers, body });\n    console.log(JSON.stringify(await response.json()));\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines as printed.",
          "accepted": [
            "{\"body\":null}\n{\"body\":{\"drink\":\"tea\"}}"
          ]
        },
        "partB": {
          "ask": "What does `JSON.stringify` do before sending a request?",
          "options": [
            "It turns a JavaScript value into JSON text.",
            "It sets request headers to select a JSON parser.",
            "It validates field values against an API schema.",
            "It sends a request body across an HTTP connection."
          ],
          "correct": 0
        }
      }
    ],
};
