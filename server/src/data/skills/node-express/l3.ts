// Node.js and Express, level 3 (hard, production level): 3 sets of 15 questions: find the bug, predict the result, review a flaw, design choice (one file of Node code per question, run with Node 22 and Express 5; the Jest questions are run with Jest).
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const NODE_EXPRESS_LEVEL_3: QuestionBank = {
  skillId: "node-express",
  level: 3,
  questions: [
      {
        "id": "ne-middleware-l3-s1-q01",
        "topicId": "ne-middleware",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst app = express();\napp.use('/tickets', (req, res, next) => {\n  req.desk = 'repairs';\n});\napp.get('/tickets', (req, res) => res.send(req.desk));\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  const controller = new AbortController();\n  const timeout = setTimeout(() => controller.abort(), 150);\n  try {\n    await fetch(url + '/tickets', { signal: controller.signal });\n  } catch (error) {\n    console.log(error.name);\n  } finally {\n    clearTimeout(timeout);\n    server.closeAllConnections();\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "AbortError"
          ]
        },
        "partB": {
          "ask": "Which change lets the ticket desk continue to its existing route after assigning `req.desk`?",
          "options": [
            "Return the assigned value from the middleware function.",
            "Call `res.end()` after assigning the desk property.",
            "Call `next()` after assigning the desk property.",
            "Move the assignment into a promise without awaiting it."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step what happens to the ticket request and how the repair changes its path.",
          "keyPoints": [
            "The matching middleware assigns `req.desk`.",
            "It neither completes the response nor calls `next`.",
            "The client aborts through `controller`.",
            "Calling `next` lets the route send its response."
          ],
          "modelAnswer": "The ticket middleware sets `req.desk` and then returns without advancing the request. Express waits because no response was sent and `next` was not called. The timer aborts the client request, so the catch prints the error name. Calling `next()` after the assignment lets the route read the property and send its response."
        }
      },
      {
        "id": "ne-error-middleware-l3-s1-q02",
        "topicId": "ne-error-middleware",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst app = express();\napp.set('env', 'production');\napp.get('/refunds', async (req, res) => {\n  throw new Error('ledger offline');\n});\napp.use((err, req, res) => {\n  res.status(503).send('refund desk unavailable');\n});\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(url + '/refunds');\n    console.log(reply.status, (await reply.text()).includes('refund desk unavailable'));\n  } finally {\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "500 false"
          ]
        },
        "partB": {
          "ask": "Which replacement registers the refund handler with the intended error-handling role?",
          "options": [
            "Use `(err, req, res, next)` as its parameter list.",
            "Use `(req, res, next)` and read the error from `req`.",
            "Use `(err, res)` and mount it before the refund route.",
            "Use `(req, err, res)` and return the response promise."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-app-routing-l3-s1-q03",
        "topicId": "ne-app-routing",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst app = express();\napp.get('/users/:id', (req, res) => {\n  res.json({ source: 'directory', id: req.params.id });\n});\napp.get('/users/me', (req, res) => {\n  res.json({ source: 'profile', id: 'signed-in' });\n});\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(url + '/users/me');\n    console.log(reply.status, await reply.text());\n  } finally {\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "200 {\"source\":\"directory\",\"id\":\"me\"}"
          ]
        },
        "partB": {
          "ask": "Which change makes the dedicated profile handler reachable at its current URL?",
          "options": [
            "Read the directory identifier from `req.query.id` instead.",
            "Add a trailing slash to the dedicated profile route URL.",
            "Replace `res.json` with `res.send` in the profile route.",
            "Register the dedicated profile route before the parameter route."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-body-static-l3-s1-q04",
        "topicId": "ne-body-static",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst app = express();\napp.set('env', 'production');\napp.post('/bakery', (req, res) => {\n  res.json({ dozen: req.body.loaves * 12 });\n});\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(url + '/bakery', {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ loaves: 2 })\n    });\n    await reply.text();\n    console.log(reply.status);\n  } finally {\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "500"
          ]
        },
        "partB": {
          "ask": "Which change gives the bakery route access to the submitted JSON fields?",
          "options": [
            "Register `express.static` before the bakery route handler.",
            "Register `express.json()` before the bakery route handler.",
            "Change the request header to an HTML content type.",
            "Read the submitted loaves from `req.params.loaves` instead."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-async-errors-l3-s1-q05",
        "topicId": "ne-async-errors",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22.\nconst { setImmediate: later } = require('node:timers/promises');\nprocess.once('unhandledRejection', (reason) => {\n  console.log('escaped', reason.message);\n});\nasync function reserveSeat() {\n  await later();\n  throw new Error('seat locked');\n}\nasync function checkoutPass() {\n  try {\n    reserveSeat();\n    console.log('checkout continued');\n  } catch (error) {\n    console.log('caught', error.message);\n  }\n}\ncheckoutPass();",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "checkout continued\nescaped seat locked"
          ]
        },
        "partB": {
          "ask": "Which change routes reservation failures through the local recovery block?",
          "options": [
            "Return a fulfilled promise just after calling `reserveSeat()`.",
            "Move the recovery block into a scheduled timer callback.",
            "Wrap the call in another synchronous helper function.",
            "Await `reserveSeat()` inside the existing recovery block."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-runtime-event-loop-l3-s1-q06",
        "topicId": "ne-runtime-event-loop",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22.\nconst { readFile } = require('node:fs');\nreadFile(__filename, () => {\n  console.log('manifest read');\n  setTimeout(() => console.log('retry timer'), 0);\n  setImmediate(() => console.log('flush batch'));\n  Promise.resolve().then(() => {\n    console.log('index ready');\n    process.nextTick(() => console.log('nested tick'));\n  });\n  process.nextTick(() => console.log('audit tick'));\n  let checksum = 0;\n  for (let page = 1; page <= 3; page++) checksum += page;\n  console.log('checksum', checksum);\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "manifest read\nchecksum 6\naudit tick\nindex ready\nnested tick\nflush batch\nretry timer"
          ]
        },
        "partB": {
          "ask": "A manifest service spends too long in a JavaScript loop. Which statement describes the operational risk?",
          "options": [
            "Pending socket callbacks wait while that event-loop thread stays busy.",
            "Pending socket callbacks migrate to the filesystem thread pool instead.",
            "Increasing the filesystem thread pool makes that loop run concurrently.",
            "Changing the process heap limit divides the loop across available cores."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-cors-l3-s1-q07",
        "topicId": "ne-cors",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst cors = require('cors');\nconst app = express();\napp.use(cors({ origin: ['https://maps.test', 'https://dispatch.test'] }));\napp.get('/couriers', (req, res) => res.send('ready'));\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  try {\n    for (const origin of ['https://maps.test', 'https://outsider.test', null]) {\n      const reply = await fetch(url + '/couriers', {\n        headers: origin ? { Origin: origin } : {}\n      });\n      await reply.text();\n      console.log(reply.status, reply.headers.get('access-control-allow-origin'), reply.headers.get('vary'));\n    }\n  } finally {\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "200 https://maps.test Origin\n200 null Origin\n200 null Origin"
          ]
        },
        "partB": {
          "ask": "The courier API also needs to restrict who can change deliveries. Which boundary should it use?",
          "options": [
            "Treat an approved browser origin as proof of the signed-in account.",
            "Trust a successful preflight as permission to modify delivery records now.",
            "Check authentication and delivery permissions in the request handlers.",
            "Use the response origin header as the credential for delivery record changes."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-helmet-ratelimit-l3-s1-q08",
        "topicId": "ne-helmet-ratelimit",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst helmet = require('helmet');\nconst { rateLimit } = require('express-rate-limit');\nconst app = express();\napp.use(helmet());\napp.use(rateLimit({ windowMs: 3600000, limit: 3,\n  standardHeaders: 'draft-6', legacyHeaders: false }));\napp.get('/parcel-quotes', (req, res) => res.send('quoted'));\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  try {\n    for (let attempt = 0; attempt < 5; attempt++) {\n      const reply = await fetch(url + '/parcel-quotes');\n      await reply.text();\n      console.log(reply.status, reply.headers.get('ratelimit-remaining'));\n    }\n  } finally {\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "200 2\n200 1\n200 0\n429 0\n429 0"
          ]
        },
        "partB": {
          "ask": "The parcel service runs in three replicas. What supports a quota shared across those replicas?",
          "options": [
            "Add the same security headers to responses from the three replicas.",
            "Use a shared store with atomic counters and matching client keys.",
            "Raise the local quota to match the number of running replicas.",
            "Configure the reverse proxy to preserve one response header value."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-zod-validation-l3-s1-q09",
        "topicId": "ne-zod-validation",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22.\nconst { z } = require('zod');\nconst shelfQuery = z.object({\n  page: z.coerce.number().int().min(1).default(1),\n  preview: z.coerce.boolean().default(false),\n  label: z.string().optional()\n});\nconst requests = [\n  {},\n  { page: '2', preview: 'false', label: '' },\n  { page: '', preview: false, label: null }\n];\nfor (const request of requests) {\n  const result = shelfQuery.safeParse(request);\n  if (result.success) console.log(JSON.stringify(result.data));\n  else console.log('issues', JSON.stringify(result.error.issues.map(issue => issue.path.join('.'))));\n}",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "{\"page\":1,\"preview\":false}\n{\"page\":2,\"preview\":true,\"label\":\"\"}\nissues [\"page\",\"label\"]"
          ]
        },
        "partB": {
          "ask": "Why should a shelf-search handler pass the successful parsed value into its service layer?",
          "options": [
            "It makes later database writes participate in the validation transaction.",
            "It replaces permission checks with the declared input object shape.",
            "It keeps transformed values and strips unrecognized object properties.",
            "It retains the original input reference for later asynchronous mutation."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the three shelf-search inputs are processed, including the reported paths.",
          "keyPoints": [
            "Missing fields receive defaults; the optional `label` can be absent.",
            "The nonempty string assigned to `preview` coerces to true.",
            "The empty string assigned to `page` coerces to zero and fails the minimum.",
            "A null `label` fails the optional string schema."
          ],
          "modelAnswer": "The first input gets default values for `page` and `preview`, while `label` stays absent. The second input converts the page text to a number, and the nonempty preview text becomes true. Its empty `label` is a valid string. For the third input, the empty page text becomes zero and fails the minimum, while the null label fails the string check, producing the two issue paths."
        }
      },
      {
        "id": "ne-routers-structure-l3-s1-q10",
        "topicId": "ne-routers-structure",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst app = express();\nconst catalog = express.Router();\ncatalog.get('/catalog/books', (req, res) => {\n  res.json({ shelf: 'history' });\n});\napp.use('/catalog', catalog);\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  try {\n    for (const route of ['/catalog/books', '/catalog/catalog/books']) {\n      const reply = await fetch(url + route);\n      await reply.text();\n      console.log(reply.status);\n    }\n  } finally {\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "404\n200"
          ]
        },
        "partB": {
          "ask": "The same catalog router must work under two mount points. How should its paths be organized?",
          "options": [
            "Declare resource paths relative to the mount point in the router.",
            "Copy the router and hard-code a different full path into the copy.",
            "Read the mount prefix from the query string before matching routes.",
            "Redirect incoming requests through the filesystem static-file handler."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-env-config-l3-s1-q11",
        "topicId": "ne-env-config",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22.\nconst backupEnv = {\n  BACKUP_ENABLED: 'false',\n  BACKUP_RETRIES: '',\n  BACKUP_REGION: '   '\n};\nfunction readBackupConfig(env) {\n  return {\n    enabled: Boolean(env.BACKUP_ENABLED),\n    retries: Number(env.BACKUP_RETRIES ?? '4'),\n    region: env.BACKUP_REGION || 'west'\n  };\n}\nconst backupConfig = readBackupConfig(backupEnv);\nconsole.log(JSON.stringify(backupConfig));",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "{\"enabled\":true,\"retries\":0,\"region\":\"   \"}"
          ]
        },
        "partB": {
          "ask": "What should a production backup configuration reader do before the service starts accepting work?",
          "options": [
            "Infer field types from variable names and preserve unrecognized text.",
            "Delay conversion until a backup attempt reports a configuration error.",
            "Treat whitespace as a supplied value and reuse it across field types.",
            "Parse explicit formats, validate ranges, and reject invalid startup input."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-logging-l3-s1-q12",
        "topicId": "ne-logging",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst app = express();\napp.use(express.json());\napp.use((req, res, next) => {\n  console.log(JSON.stringify({ route: req.path, body: req.body,\n    authorization: req.get('authorization') }));\n  next();\n});\napp.post('/locker', (req, res) => res.sendStatus(204));\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(url + '/locker', {\n      method: 'POST', headers: { 'Content-Type': 'application/json',\n        Authorization: 'Bearer locker-demo' },\n      body: JSON.stringify({ locker: 8, pin: '0462' })\n    });\n    await reply.text();\n  } finally {\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "{\"route\":\"/locker\",\"body\":{\"locker\":8,\"pin\":\"0462\"},\"authorization\":\"Bearer locker-demo\"}"
          ]
        },
        "partB": {
          "ask": "The locker trace exposes credentials. Which logging policy keeps useful request context with less exposure?",
          "options": [
            "Encode the complete request body and credential header using Base64.",
            "Allowlist operational fields and redact secrets before serializing logs.",
            "Place raw request logs in a separate file beside the application code.",
            "Truncate credential values and keep the request body for debugging."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-testing-api-l3-s1-q13",
        "topicId": "ne-testing-api",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22, Jest, Express 5 and Supertest.\nconst express = require('express');\nconst request = require('supertest');\nfunction createMuseumApp() {\n  const app = express();\n  app.use(express.json());\n  app.post('/admissions', (req, res) => {\n    if (!Number.isInteger(req.body.guests) || req.body.guests < 1) {\n      return res.status(400).json({ error: 'guest count' });\n    }\n    res.status(201).json({ admitted: req.body.guests });\n  });\n  return app;\n}\nmodule.exports = { createMuseumApp };\ntest('museum admission contract', async () => {\n  const app = createMuseumApp();\n  await request(app).post('/admissions').send({ guests: 3 })\n    .expect(201).expect({ admitted: 3 });\n  await request(app).post('/admissions').send({ guests: 0 })\n    .expect(400).expect({ error: 'guest count' });\n});",
        "partA": {
          "ask": "After Jest runs this file, what is the exact Tests: summary line? Do not include timing or other summary lines.",
          "accepted": [
            "Tests: 1 passed, 1 total"
          ]
        },
        "partB": {
          "ask": "The museum needs isolated HTTP contract tests and a deployable entry point. Which structure suits it?",
          "options": [
            "Bind a fixed port when importing the app and reuse it between test files.",
            "Mock the response methods and infer the HTTP contract from handler calls.",
            "Run the test suite inside the production listener before accepting traffic.",
            "Export an app factory; start its listener from a separate production entry point."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would testing a separately started museum server be better than passing the app to Supertest?",
          "keyPoints": [
            "The app factory supports fresh application state for tests.",
            "Supertest can exercise HTTP routes without a production listener.",
            "A running-server test can cover startup, proxy, or deployment wiring.",
            "Running-server tests need lifecycle and environment management."
          ],
          "modelAnswer": "Passing a fresh app from `createMuseumApp` to Supertest suits route contract tests with isolated setup. Testing a separately started server is better when startup configuration, proxy behavior, or deployment wiring is the concern. Such a test exercises the real entry point and its listening configuration. It also needs explicit startup, shutdown, and environment control."
        }
      },
      {
        "id": "ne-workers-cluster-l3-s1-q14",
        "topicId": "ne-workers-cluster",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');\nif (!isMainThread) {\n  let checksum = 0;\n  for (let block = 1; block <= workerData; block++) checksum += block;\n  parentPort.postMessage(checksum);\n} else {\n  const app = express();\n  app.get('/render-cost', async (req, res, next) => {\n    try {\n      const checksum = await new Promise((resolve, reject) => {\n        const worker = new Worker(__filename, { workerData: 1000000 });\n        worker.once('message', resolve);\n        worker.once('error', reject);\n        worker.once('exit', code => {\n          if (code !== 0) reject(new Error('worker failed'));\n        });\n      });\n      res.json({ checksum });\n    } catch (error) { next(error); }\n  });\n  const server = app.listen(0, async () => {\n    const url = 'http://127.0.0.1:' + server.address().port;\n    try {\n      const reply = await fetch(url + '/render-cost');\n      console.log(reply.status, await reply.text());\n    } finally { server.close(); }\n  });\n}",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "200 {\"checksum\":500000500000}"
          ]
        },
        "partB": {
          "ask": "The render service has sustained CPU-heavy JavaScript jobs and must keep handling sockets. Which approach fits?",
          "options": [
            "Use a bounded worker pool so CPU work runs off the request event loop.",
            "Use promise callbacks so CPU work shares time on the request event loop.",
            "Use extra HTTP sockets so CPU work spreads across available threads.",
            "Use a larger filesystem pool so CPU work in route handlers moves there."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would a child process or inline calculation be a better choice than worker threads for the render service?",
          "keyPoints": [
            "Workers run JavaScript on separate threads with message passing.",
            "A child process suits external executables or a separate process boundary.",
            "Small bounded calculations can cost less inline than worker dispatch.",
            "Sustained worker workloads need concurrency limits and failure handling."
          ],
          "modelAnswer": "Worker threads suit substantial JavaScript calculations that would occupy the request event loop. A child process is useful for invoking a separate rendering executable or creating a stronger process boundary. A small, bounded calculation may be cheaper to perform inline because worker startup and messaging have costs. For sustained traffic, a bounded pool and explicit failure handling are needed."
        }
      },
      {
        "id": "ne-cookies-sessions-l3-s1-q15",
        "topicId": "ne-cookies-sessions",
        "set": 1,
        "environment": "node",
        "code": "// Run as .cjs with Node 22 and Express 5.\nconst express = require('express');\nconst cookieParser = require('cookie-parser');\nconst app = express();\napp.use(cookieParser());\nconst badgeSessions = new Map([['badge-demo', { role: 'curator' }]]);\napp.get('/vault', (req, res) => {\n  const session = badgeSessions.get(req.cookies.sid);\n  if (!session) return res.status(401).send('sign in');\n  res.send(session.role);\n});\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port;\n  try {\n    for (const cookie of ['role=curator', 'sid=badge-demo']) {\n      const reply = await fetch(url + '/vault', { headers: { Cookie: cookie } });\n      console.log(reply.status, await reply.text());\n    }\n    badgeSessions.delete('badge-demo');\n    const reply = await fetch(url + '/vault', { headers: { Cookie: 'sid=badge-demo' } });\n    console.log(reply.status, await reply.text());\n  } finally {\n    server.close();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "401 sign in\n200 curator\n401 sign in"
          ]
        },
        "partB": {
          "ask": "The vault needs prompt per-login revocation across replicas. Which production design fits that requirement?",
          "options": [
            "Store an unsigned role cookie and accept it after checking role spelling.",
            "Store a signed role cookie and let its token expiry define the revocation schedule.",
            "Store an opaque random session ID backed by a shared revocable session store.",
            "Store a client-side role flag and clear it when browser leaves the vault."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "When could a protected cookie carrying login claims be better than a server-side session lookup?",
          "keyPoints": [
            "Protected claims need integrity checks, expiry, and claim validation.",
            "Self-contained claims can avoid a session lookup across services.",
            "Revocation and stale permissions need an explicit policy.",
            "Production session IDs need unpredictable values and appropriate cookie attributes."
          ],
          "modelAnswer": "A cookie carrying signed claims can suit short-lived access that several services must validate without a shared session lookup. The services must verify integrity, expiry, and the claims they rely on; encryption is needed if the contents must be confidential. This approach needs a policy for revocation and stale permissions. The demonstrated fixed session ID and in-memory store are fixtures; production sessions need unpredictable IDs, expiry, a shared store, and suitable cookie attributes."
        }
      },
      {
        "id": "ne-req-res-l3-s2-q01",
        "topicId": "ne-req-res",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nconst app = express();\nlet receiptError;\napp.post('/repair', (req, res, next) => {\n  res.status(202).send('repair queued');\n  next();\n});\napp.use('/repair', (req, res) => {\n  try { res.send('repair assigned'); }\n  catch (error) { receiptError = error.message; }\n});\nconst server = app.listen(0, async () => {\n  try {\n    const response = await fetch('http://127.0.0.1:' + server.address().port + '/repair', { method: 'POST' });\n    console.log(response.status, await response.text());\n    console.log(receiptError);\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "202 repair queued\nCannot set headers after they are sent to the client"
          ]
        },
        "partB": {
          "ask": "The repair endpoint needs a single owner for its reply. Which change gives it one?",
          "options": [
            "Use `res.write()` in the second handler to replace the earlier reply.",
            "Move `next()` before the first send so the handlers share one reply.",
            "Return the first send and remove the later handler that sends a reply.",
            "Call `res.flushHeaders()` before handing control to the next handler."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the repair request reaches the second handler and why its send fails. Include what returning from a handler changes.",
          "keyPoints": [
            "`res.status(202).send()` sends the first reply and ends the response.",
            "`next()` continues through matching middleware after that send.",
            "The later `res.send()` tries to set headers on a committed response.",
            "Returning stops the current function; removing `next()` prevents this handoff."
          ],
          "modelAnswer": "The first handler sends the repair acknowledgement with status 202. It then calls `next()`, which reaches the second handler. That handler attempts another `res.send()`, and its attempt to set headers throws the caught error. Returning the first send and omitting `next()` ends this handler without handing the request to another reply owner."
        }
      },
      {
        "id": "ne-env-config-l3-s2-q02",
        "topicId": "ne-env-config",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22.\nprocess.env.PORT = '4100';\nconst workshopConfig = {\n  port: process.env.PORT,\n  adminOffset: 2\n};\nfunction adminPort(config) {\n  return config.port + config.adminOffset;\n}\nconst workshopAdmin = adminPort(workshopConfig);\nconsole.log(workshopAdmin);\nconsole.log(typeof workshopAdmin);",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "41002\nstring"
          ]
        },
        "partB": {
          "ask": "Which startup policy gives the workshop a usable numeric port before building dependent settings?",
          "options": [
            "Convert `process.env.PORT` with `Number()`, then check its integer range.",
            "Keep `process.env.PORT` as text, then check its character count for range.",
            "Apply `Boolean()` to `process.env.PORT`, then check that it is present.",
            "Parse `process.env.PORT` with `parseInt()`, then accept trailing letters."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-zod-validation-l3-s2-q03",
        "topicId": "ne-zod-validation",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nimport { z } from 'zod';\nconst app = express();\napp.use(express.json());\nconst loafSchema = z.object({ dozens: z.coerce.number().int().positive(), glaze: z.string().default('plain') });\napp.post('/loaves', (req, res, next) => {\n  const checkedLoaf = loafSchema.safeParse(req.body);\n  if (!checkedLoaf.success) return res.status(400).send('invalid loaf');\n  next();\n}, (req, res) => res.json({ kind: typeof req.body.dozens, glaze: req.body.glaze ?? 'missing' }));\nconst server = app.listen(0, async () => {\n  try {\n    const response = await fetch('http://127.0.0.1:' + server.address().port + '/loaves', {\n      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dozens: '3' })\n    });\n    console.log(response.status, await response.text());\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "200 {\"kind\":\"string\",\"glaze\":\"missing\"}"
          ]
        },
        "partB": {
          "ask": "Which handoff lets the loaf route consume the schema output after successful validation?",
          "options": [
            "Send `checkedLoaf` to the client, then continue to the loaf route.",
            "Assign `checkedLoaf.success` to `req.body`, then call `next()`.",
            "Freeze `req.body` after parsing, then hand it to the loaf route.",
            "Assign `checkedLoaf.data` to `req.body`, then call `next()`."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-cors-l3-s2-q04",
        "topicId": "ne-cors",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nimport cors from 'cors';\nconst app = express();\napp.use(cors({ origin: '*', credentials: true }));\napp.get('/scores', (req, res) => res.json({ home: 7 }));\nconst server = app.listen(0, async () => {\n  try {\n    const response = await fetch('http://127.0.0.1:' + server.address().port + '/scores', {\n      headers: { Origin: 'https://scoreboard.example', Cookie: 'scoreSession=fixture' }\n    });\n    console.log(response.headers.get('access-control-allow-origin'));\n    console.log(response.headers.get('access-control-allow-credentials'));\n    await response.text();\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "*\ntrue"
          ]
        },
        "partB": {
          "ask": "A browser scoreboard must read this reply with credentials included. Which server policy suits that requirement?",
          "options": [
            "Keep the wildcard origin and expose the cookie header to the scoreboard.",
            "Allow the exact scoreboard origin and keep credential support enabled.",
            "Remove credential support and keep the browser request credentials included.",
            "Allow the scoreboard in `Access-Control-Allow-Headers` and omit origin checks."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-routers-structure-l3-s2-q05",
        "topicId": "ne-routers-structure",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nconst app = express();\nconst shelfRouter = express.Router();\nshelfRouter.get('/shelves/:shelfCode', (req, res) => {\n  res.send(String(req.params.branchCode) + '/' + req.params.shelfCode);\n});\napp.use('/branches/:branchCode', shelfRouter);\nconst server = app.listen(0, async () => {\n  try {\n    const response = await fetch('http://127.0.0.1:' + server.address().port + '/branches/west/shelves/rare');\n    console.log(response.status, await response.text());\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "200 undefined/rare"
          ]
        },
        "partB": {
          "ask": "Which router change lets the shelf handler use the branch identifier supplied by its mount?",
          "options": [
            "Set `caseSensitive: true` when creating `shelfRouter`.",
            "Set `mergeParams: true` when creating `shelfRouter`.",
            "Set `strict: true` when creating `shelfRouter`.",
            "Set `app.locals.branchCode` inside the shelf handler."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-middleware-l3-s2-q06",
        "topicId": "ne-middleware",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nconst app = express();\napp.use((req, res, next) => { console.log('entry'); next(); console.log('entry return'); });\nconst gateRouter = express.Router();\ngateRouter.use((req, res, next) => { console.log('gate'); next(); console.log('gate return'); });\ngateRouter.get('/passes', (req, res, next) => {\n  console.log('pass check'); next(); console.log('pass return');\n}, (req, res) => { console.log('pass reply'); res.send('admitted'); });\napp.use('/museum', gateRouter);\nconst server = app.listen(0, async () => {\n  try {\n    const response = await fetch('http://127.0.0.1:' + server.address().port + '/museum/passes');\n    console.log('client', await response.text());\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "entry\ngate\npass check\npass reply\npass return\ngate return\nentry return\nclient admitted"
          ]
        },
        "partB": {
          "ask": "What does mounting a router at a path prefix provide for a growing application?",
          "options": [
            "A worker queue that serializes requests before they reach route handlers.",
            "A separate HTTP listener with its own socket and connection pool.",
            "A process boundary that isolates failures from the parent application.",
            "A group of routes that share a URL prefix and router middleware."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the middleware calls and their returns produce the printed order. Include why the client line comes last.",
          "keyPoints": [
            "Application middleware enters before the mounted `gateRouter`.",
            "`next()` enters the downstream synchronous handler before returning.",
            "Code after `next()` runs as the nested calls return in reverse order.",
            "The client logs after awaiting the fetched response body."
          ],
          "modelAnswer": "The application middleware logs its entry and calls into `gateRouter`. The router middleware enters the route check, which calls the reply handler through `next()`. The reply handler sends the response, and the pending synchronous calls return from the route check through the router to the application middleware. The client prints after those calls have completed and its awaited response body has arrived."
        }
      },
      {
        "id": "ne-error-middleware-l3-s2-q07",
        "topicId": "ne-error-middleware",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nconst app = express();\napp.get('/throw', (req, res) => { throw new Error('projector offline'); });\napp.get('/reject', (req, res) => Promise.reject(new Error('reel missing')));\napp.get('/conflict', (req, res, next) => {\n  next(Object.assign(new Error('seat reserved'), { statusCode: 409 }));\n});\napp.use((req, res) => res.status(404).send('screening missing'));\napp.use((error, req, res, next) => {\n  res.status(error.statusCode ?? 500).send(error.message);\n});\nconst server = app.listen(0, async () => {\n  try {\n    for (const route of ['/throw', '/reject', '/conflict', '/absent']) {\n      const response = await fetch('http://127.0.0.1:' + server.address().port + route);\n      console.log(response.status, await response.text());\n    }\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "500 projector offline\n500 reel missing\n409 seat reserved\n404 screening missing"
          ]
        },
        "partB": {
          "ask": "For public deployment, how should the cinema API handle unexpected internal error details?",
          "options": [
            "Return a generic message with a request ID and log diagnostics privately.",
            "Return internal messages in a response header to keep the body concise.",
            "Encode diagnostic messages as JSON so clients can safely display them.",
            "Send a stack trace in the body and place the request ID in server logs."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-modules-l3-s2-q08",
        "topicId": "ne-modules",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22.\nimport { mkdtemp, writeFile, rm } from 'node:fs/promises';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nimport { pathToFileURL } from 'node:url';\nconst studioDir = await mkdtemp(join(tmpdir(), 'studio-cache-'));\ntry {\n  const modulePath = join(studioDir, 'palette.mjs');\n  await writeFile(modulePath, \"console.log('palette loaded'); export const palette = { uses: 0 };\\n\");\n  const moduleUrl = pathToFileURL(modulePath).href;\n  const firstPalette = await import(moduleUrl);\n  firstPalette.palette.uses += 1;\n  const secondPalette = await import(moduleUrl);\n  console.log(firstPalette === secondPalette);\n  console.log(secondPalette.palette.uses);\n} finally {\n  await rm(studioDir, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "palette loaded\ntrue\n1"
          ]
        },
        "partB": {
          "ask": "A studio package contains a dependency cycle. How does an ES module named import differ from a destructured CommonJS property?",
          "options": [
            "It copies the exported value when the importing file begins evaluation.",
            "It grants the importer write access to the exporting module variable.",
            "It reads a live export binding that can be uninitialized within a cycle.",
            "It postpones dependency evaluation until a property is read by a handler."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-async-errors-l3-s2-q09",
        "topicId": "ne-async-errors",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22.\nimport { setTimeout as pause } from 'node:timers/promises';\nconst parcelJobs = [['crate', 60], ['tube', 10], ['case', 30]];\nfor (const [label, delay] of parcelJobs) {\n  await pause(delay);\n  console.log('serial', label);\n}\nconst parcelResults = await Promise.all(parcelJobs.map(async ([label, delay]) => {\n  await pause(delay);\n  console.log('ready', label);\n  return label.toUpperCase();\n}));\nconsole.log('results', parcelResults.join(','));",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "serial crate\nserial tube\nserial case\nready tube\nready case\nready crate\nresults CRATE,TUBE,CASE"
          ]
        },
        "partB": {
          "ask": "If one parcel job rejects, what additional design is needed to stop sibling jobs that support cancellation?",
          "options": [
            "Return a rejection from the failed job to cancel sibling promise work.",
            "Catch the error from `Promise.all()` and replace its result with an array.",
            "Wrap the jobs in `Promise.allSettled()` to terminate pending operations.",
            "Share an `AbortController` signal with the jobs and abort on failure."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-helmet-ratelimit-l3-s2-q10",
        "topicId": "ne-helmet-ratelimit",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nimport helmet from 'helmet';\nimport { rateLimit } from 'express-rate-limit';\nconst app = express();\napp.use(helmet());\nconst kioskLimiter = rateLimit({\n  windowMs: 3600000, limit: 1,\n  validate: { xForwardedForHeader: false }\n});\napp.use('/vouchers', kioskLimiter);\napp.get('/vouchers', (req, res) => res.send('voucher issued'));\nconst server = app.listen(0, async () => {\n  try {\n    for (const kioskIp of ['198.51.100.18', '203.0.113.29']) {\n      const response = await fetch('http://127.0.0.1:' + server.address().port + '/vouchers', {\n        headers: { 'X-Forwarded-For': kioskIp }\n      });\n      console.log(response.status);\n      await response.text();\n    }\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "200\n429"
          ]
        },
        "partB": {
          "ask": "In production, one known reverse proxy overwrites forwarded client headers, and direct access is blocked. Which policy suits per-client limits?",
          "options": [
            "Key limits by `X-Forwarded-For` from incoming requests without checking the sender.",
            "Raise the shared allowance so separate kiosk clients can consume a larger pool.",
            "Trust that proxy by address so `req.ip` can represent the real client it forwards.",
            "Use a cookie chosen by the client as the key for unauthenticated voucher limits."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-body-static-l3-s2-q11",
        "topicId": "ne-body-static",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nconst app = express();\napp.use(express.json({ limit: '64b' }));\napp.post('/captions', (req, res) => res.status(201).send('caption saved'));\napp.use((error, req, res, next) => {\n  res.status(error.status ?? 500).send(error.type ?? 'failure');\n});\nconst server = app.listen(0, async () => {\n  try {\n    const response = await fetch('http://127.0.0.1:' + server.address().port + '/captions', {\n      method: 'POST', headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ caption: 'x'.repeat(80) })\n    });\n    console.log(response.status, await response.text());\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "413 entity.too.large"
          ]
        },
        "partB": {
          "ask": "Caption requests may contain 8 KiB of JSON, while other routes need a smaller budget. Which parser plan supports this contract?",
          "options": [
            "Place a larger parser after the global parser to retry rejected caption requests.",
            "Mount a bounded caption parser before a smaller parser for the remaining routes.",
            "Use `express.static()` on the caption path to handle big JSON request bodies.",
            "Increase the global parser budget and rely on the browser to enforce route sizes."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-uploads-l3-s2-q12",
        "topicId": "ne-uploads",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nimport multer from 'multer';\nconst app = express();\nconst badgeUpload = multer({\n  storage: multer.memoryStorage(), limits: { fileSize: 1024 },\n  fileFilter: (req, file, done) => done(null, file.originalname.endsWith('.png') && file.mimetype === 'image/png')\n});\napp.post('/badges', badgeUpload.single('badge'), (req, res) => {\n  if (!req.file) return res.status(400).send('badge rejected');\n  res.json({ name: req.file.originalname, type: req.file.mimetype, text: req.file.buffer.toString('utf8') });\n});\nconst server = app.listen(0, async () => {\n  try {\n    const badgeForm = new FormData();\n    badgeForm.append('badge', new Blob(['<script>run()</script>'], { type: 'image/png' }), 'badge.png');\n    const response = await fetch('http://127.0.0.1:' + server.address().port + '/badges', { method: 'POST', body: badgeForm });\n    console.log(response.status, await response.text());\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "200 {\"name\":\"badge.png\",\"type\":\"image/png\",\"text\":\"<script>run()</script>\"}"
          ]
        },
        "partB": {
          "ask": "Uploaded badges will be published as images. Which acceptance policy addresses forged file metadata?",
          "options": [
            "Decode with bounded image processing, then re-encode accepted image content.",
            "Rename the file with a server-generated `.png` suffix before making it public.",
            "Store outside the public directory, then publish the original bytes by ID.",
            "Require a filename extension matching the declared image type before publishing."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-fs-path-streams-l3-s2-q13",
        "topicId": "ne-fs-path-streams",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22.\nimport { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';\nimport { createReadStream, createWriteStream } from 'node:fs';\nimport { Transform } from 'node:stream';\nimport { pipeline } from 'node:stream/promises';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nconst ledgerDir = await mkdtemp(join(tmpdir(), 'ledger-export-'));\ntry {\n  const sourcePath = join(ledgerDir, 'ledger.txt');\n  const targetPath = join(ledgerDir, 'copy.txt');\n  await writeFile(sourcePath, 'paid\\ndue\\n');\n  const ledgerMeter = new Transform({\n    transform(chunk, encoding, done) {\n      this.byteCount = (this.byteCount ?? 0) + chunk.length;\n      done(null, chunk);\n    }\n  });\n  await pipeline(createReadStream(sourcePath, { highWaterMark: 3 }), ledgerMeter, createWriteStream(targetPath));\n  console.log('bytes', ledgerMeter.byteCount);\n  console.log(JSON.stringify(await readFile(targetPath, 'utf8')));\n} finally { await rm(ledgerDir, { recursive: true, force: true }); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "bytes 9\n\"paid\\ndue\\n\""
          ]
        },
        "partB": {
          "ask": "The ledger export grows to many gigabytes per request. Which processing approach suits a busy server?",
          "options": [
            "Use `readFileSync()` in the handler to simplify coordination during the export.",
            "Use `readFile()` per request and hold the full buffer until the copy finishes.",
            "Use a stream pipeline with bounded chunks and backpressure through the processing stages.",
            "Collect stream chunks in an array, then concatenate them before writing output."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "When would using `readFile()` for the main processing step be better than this stream approach? Explain the choice step by step.",
          "keyPoints": [
            "`readFile()` suits a small file with a known size bound.",
            "Whole-file parsing or repeated random access may need one complete buffer.",
            "The memory budget must account for concurrent requests and copies.",
            "An asynchronous read avoids blocking the event loop during file I/O."
          ],
          "modelAnswer": "First check that the file size has a small, enforced upper bound. If processing needs the complete content, `readFile()` can keep the code simpler than a streaming parser. Budget for the buffers of concurrent requests and for copies made while parsing. Keep the read asynchronous so the file I/O does not block request handling."
        }
      },
      {
        "id": "ne-shutdown-deploy-l3-s2-q14",
        "topicId": "ne-shutdown-deploy",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22 and Express 5.\nimport express from 'express';\nconst app = express();\nlet ready = true;\nlet announceStarted, releaseBuild;\nconst buildStarted = new Promise(resolve => { announceStarted = resolve; });\nconst buildGate = new Promise(resolve => { releaseBuild = resolve; });\napp.get('/ready', (req, res) => res.sendStatus(ready ? 200 : 503));\napp.get('/build', async (req, res) => {\n  announceStarted();\n  await buildGate;\n  res.send('build saved');\n});\nfunction stopBuildHost(server) {\n  ready = false;\n  return new Promise(resolve => server.close(resolve));\n}\nconst server = app.listen(0, async () => {\n  try {\n    const base = 'http://127.0.0.1:' + server.address().port;\n    const health = await fetch(base + '/ready');\n    console.log('health', health.status);\n    await health.text();\n    const pendingBuild = fetch(base + '/build');\n    await buildStarted;\n    const drained = stopBuildHost(server);\n    console.log('ready', ready);\n    releaseBuild();\n    const response = await pendingBuild;\n    console.log(response.status, await response.text());\n    await drained;\n    console.log('closed');\n  } finally { server.close(); }\n});",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "health 200\nready false\n200 build saved\nclosed"
          ]
        },
        "partB": {
          "ask": "Real build requests can hang on external I/O, and the host grants a finite shutdown window. Which policy fits that constraint?",
          "options": [
            "Stop readiness, drain requests and resources, and enforce a firm shutdown deadline.",
            "Stop readiness and wait for requests without setting a bound on their completion.",
            "Exit on the host signal, then rely on clients to retry interrupted build requests.",
            "Keep readiness enabled while waiting for active requests to stop arriving naturally."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would prompt termination be preferable to the normal bounded drain? Explain the decision and its effect on unfinished work.",
          "keyPoints": [
            "Corrupted process state can make continued request processing unsafe.",
            "Normal deployment signals favor draining; fatal failures may not.",
            "Prompt termination can interrupt responses and uncommitted work.",
            "A supervisor can restart the process; durable recovery needs retry-safe work."
          ],
          "modelAnswer": "First distinguish a normal deployment signal from a fatal failure that leaves process state unreliable. Prompt termination can be preferable when continued processing could corrupt more work. It can interrupt responses and unfinished operations, so clients need retry-safe requests and durable recovery where appropriate. A supervisor can restart the process, but that restart does not restore lost in-memory work."
        }
      },
      {
        "id": "ne-events-l3-s2-q15",
        "topicId": "ne-events",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs with Node 22.\nimport { EventEmitter } from 'node:events';\nconst floristBus = new EventEmitter();\nfunction reserveStems(bouquet) {\n  bouquet.reserved = true;\n  console.log('stock', bouquet.stems);\n}\nfunction scheduleCourier(bouquet) {\n  console.log('courier', bouquet.reserved ? 'ready' : 'blocked');\n}\nfloristBus.on('placed', reserveStems);\nfloristBus.on('placed', scheduleCourier);\nconst bouquet = { stems: 12, reserved: false };\nconst delivered = floristBus.emit('placed', bouquet);\nconsole.log('listeners', delivered);\nconsole.log('reserved', bouquet.reserved);",
        "partA": {
          "ask": "What does this print? Give the exact lines in order.",
          "accepted": [
            "stock 12\ncourier ready\nlisteners true\nreserved true"
          ]
        },
        "partB": {
          "ask": "Independent optional observers will join this in-process order notification. Which use of events fits that goal?",
          "options": [
            "Use the emitter as durable storage so failed observers can replay orders after restart.",
            "Use the emitter as a transaction boundary so observer failures roll back stock changes.",
            "Use the emitter as a job scheduler so slow observers execute on separate CPU threads.",
            "Use the emitter for loose coupling; add persistence if notifications need durable delivery."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would calling the stock and courier functions directly be better than emitting an event? Explain the choice step by step.",
          "keyPoints": [
            "Required dependent steps benefit from explicit control flow.",
            "Direct calls can pass results and stop later steps after a failure.",
            "Asynchronous steps can be awaited and their failures handled at the caller.",
            "An `EventEmitter` alone supplies no durable delivery or transactional rollback."
          ],
          "modelAnswer": "Use direct calls when reserving stock and scheduling delivery are required steps of one workflow. Call the reservation function first, inspect its result, and proceed to courier scheduling after success. If either step is asynchronous, await it and handle its failure in the workflow. Emitting an event suits optional observers, but `EventEmitter` alone does not provide rollback or durable delivery."
        }
      },
      {
        "id": "ne-runtime-event-loop-l3-s3-q01",
        "topicId": "ne-runtime-event-loop",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nlet admit, arrived;\nconst gate = new Promise(resolve => { admit = resolve; });\nconst waiting = new Promise(resolve => { arrived = resolve; });\napp.get('/tickets', async (req, res) => {\n  console.log('ticket waiting');\n  arrived();\n  await gate;\n  console.log('ticket served');\n  res.end('ready');\n});\nconst server = app.listen(0);\n(async () => {\n  const reply = fetch('http://127.0.0.1:' + server.address().port + '/tickets');\n  await waiting;\n  const alarm = new Promise(resolve => setTimeout(() => {\n    console.log('alarm');\n    resolve();\n  }, 0));\n  admit();\n  let checksum = 0;\n  for (let i = 0; i < 20000000; i++) checksum = (checksum + i) | 0;\n  console.log('audit finished');\n  await (await reply).text();\n  await alarm;\n  server.close();\n})();",
        "partA": {
          "ask": "What does this ticket desk print? Give the four lines in order.",
          "accepted": [
            "ticket waiting\naudit finished\nticket served\nalarm"
          ]
        },
        "partB": {
          "ask": "Which change best keeps a large CPU audit from holding up other ticket requests?",
          "options": [
            "Run the audit in a promise executor and return the promise it creates.",
            "Schedule the audit with a timer and perform the full loop in its callback.",
            "Run the audit in a worker thread and await its result in the request handler.",
            "Mark the audit async and run its full loop before returning a promise."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how `waiting`, `gate`, the audit loop and the timer determine the output order.",
          "keyPoints": [
            "`waiting` confirms that the request handler has reached `gate`.",
            "`admit` queues continuation work without interrupting the current JavaScript stack.",
            "The synchronous loop finishes before the request continuation runs.",
            "The promise continuation runs before the timer callback."
          ],
          "modelAnswer": "`waiting` resolves after the handler prints its first line and reaches `gate`. Calling `admit` makes the handler continuation ready, but the current stack still runs the audit loop and prints its completion. The handler then resumes as promise work and sends its response. The timer callback runs afterward and prints its line."
        }
      },
      {
        "id": "ne-testing-api-l3-s3-q02",
        "topicId": "ne-testing-api",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst request = require('supertest');\nconst kiosk = express();\nkiosk.get('/receipt', (req, res) => {\n  res.status(503).json({ ready: false });\n});\ndescribe('receipt kiosk', () => {\n  test('serves a receipt', () => {\n    request(kiosk).get('/receipt').expect(200);\n  });\n  test('has a receipt endpoint', () => {\n    expect(typeof kiosk).toBe('function');\n  });\n});",
        "partA": {
          "ask": "What is the Jest summary line beginning with Tests: for this receipt suite? Give that line alone.",
          "accepted": [
            "Tests: 2 passed, 2 total"
          ]
        },
        "partB": {
          "ask": "Which change makes the receipt test detect an incorrect HTTP status?",
          "options": [
            "Return the Supertest request chain from the test callback so Jest tracks it.",
            "Increase the timeout in the suite so the request has time to finish.",
            "Add a JSON content type assertion to the existing unattached request chain.",
            "Move the request chain into a synchronous setup callback for the test suite."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-app-routing-l3-s3-q03",
        "topicId": "ne-app-routing",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst archive = express();\nlet registered = false;\ntry {\n  archive.get('/files/*', (req, res) => res.send('archive'));\n  registered = true;\n} catch (error) {\n  console.log('registration', error instanceof TypeError ? 'TypeError' : error.name);\n}\narchive.get('/health', (req, res) => res.send(String(registered)));\nconst server = archive.listen(0);\n(async () => {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/health');\n  console.log(reply.status, await reply.text());\n  server.close();\n})();",
        "partA": {
          "ask": "What does this archive print? Include the registration result and the health response on separate lines.",
          "accepted": [
            "registration TypeError\n200 false"
          ]
        },
        "partB": {
          "ask": "Which replacement route matches nested archive paths and also the bare /files path in Express 5?",
          "options": [
            "Use `/files/:rest` and read the nested path from the single route parameter.",
            "Use `/files/*rest` and read the nested path from the named wildcard parameter.",
            "Use `/files/:rest?` and read the optional path from the route parameter.",
            "Use `/files{/*rest}` and read the optional path from the wildcard parameter."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-uploads-l3-s3-q04",
        "topicId": "ne-uploads",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst bakery = express();\nbakery.use(express.json());\nbakery.post('/cake-photo', (req, res) => {\n  console.log('body', JSON.stringify(req.body));\n  console.log('file', req.file);\n  res.sendStatus(204);\n});\nconst server = bakery.listen(0);\n(async () => {\n  const form = new FormData();\n  form.set('flavour', 'lemon');\n  form.set('photo', new Blob(['cake'], { type: 'text/plain' }), 'cake.txt');\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/cake-photo', {\n    method: 'POST', body: form\n  });\n  await reply.text();\n  server.close();\n})();",
        "partA": {
          "ask": "What does the bakery handler print for `req.body` and `req.file`? Give the two labeled lines.",
          "accepted": [
            "body undefined\nfile undefined"
          ]
        },
        "partB": {
          "ask": "Which change lets this endpoint receive the photo and its text field?",
          "options": [
            "Use `express.urlencoded({ extended: true })` before the photo handler to parse the form.",
            "Use `multer().single('photo')` before the handler to parse the photo and text field.",
            "Use `cookieParser()` before the photo handler to decode the form boundary and fields.",
            "Use `express.text()` before the photo handler to fill the photo and field properties."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-cookies-sessions-l3-s3-q05",
        "topicId": "ne-cookies-sessions",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst pantry = express();\npantry.get('/pantry/login', (req, res) => {\n  res.cookie('basket', 'signed-in', { path: '/pantry', httpOnly: true });\n  res.end();\n});\npantry.get('/pantry/logout', (req, res) => {\n  res.clearCookie('basket', { httpOnly: true });\n  res.end();\n});\nconst server = pantry.listen(0);\n(async () => {\n  for (const route of ['login', 'logout']) {\n    const reply = await fetch('http://127.0.0.1:' + server.address().port + '/pantry/' + route);\n    const header = reply.headers.get('set-cookie');\n    console.log(header.split('; ').filter(part => !part.startsWith('Expires=')).join('; '));\n    await reply.text();\n  }\n  server.close();\n})();",
        "partA": {
          "ask": "What cookie header lines does this pantry print? The code removes the expiration attribute; give the remaining header text in order.",
          "accepted": [
            "basket=signed-in; Path=/pantry; HttpOnly\nbasket=; Path=/; HttpOnly"
          ]
        },
        "partB": {
          "ask": "Which logout change targets the cookie that the pantry login created?",
          "options": [
            "Pass `{ path: '/pantry', httpOnly: true }` to `clearCookie` for the named basket cookie.",
            "Pass `{ path: '/', maxAge: 0, httpOnly: true }` to `cookie` for the basket cookie.",
            "Pass `{ path: '/pantry/logout', httpOnly: true }` to `clearCookie` for the basket cookie.",
            "Pass `{ path: '/', secure: true, httpOnly: true }` to `clearCookie` for the basket cookie."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-events-l3-s3-q06",
        "topicId": "ne-events",
        "set": 3,
        "environment": "node",
        "code": "const { EventEmitter } = require('node:events');\nconst depot = new EventEmitter();\nlet nested = false;\ndepot.on('parcel', label => {\n  console.log('scan', label);\n  if (!nested) {\n    nested = true;\n    depot.emit('parcel', 'inner');\n  }\n});\ndepot.once('parcel', label => console.log('seal', label));\ndepot.on('parcel', label => console.log('shelf', label));\ndepot.on('error', error => console.log('fault', error.message));\ndepot.emit('parcel', 'outer');\ndepot.emit('error', new Error('label'));",
        "partA": {
          "ask": "What does this parcel depot print? Give the six lines in order.",
          "accepted": [
            "scan outer\nscan inner\nseal inner\nshelf inner\nshelf outer\nfault label"
          ]
        },
        "partB": {
          "ask": "What does the boolean returned by `depot.emit` represent?",
          "options": [
            "It reports whether the listeners finished without throwing an exception.",
            "It reports whether a listener returned a truthy value during dispatch.",
            "It reports whether the event had a registered listener during dispatch.",
            "It reports whether a listener queued asynchronous work during dispatch."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the nested `emit`, `once` and the handled error produce this order.",
          "keyPoints": [
            "Listeners execute synchronously in registration order.",
            "The nested `emit` runs before the outer listener resumes.",
            "`once` removes its listener before invoking it, preventing a second invocation.",
            "An error listener handles the `error` event without an unhandled error throw."
          ],
          "modelAnswer": "The outer scan listener starts a nested emission before returning. The nested emission runs the scan, seal and shelf listeners in order, and the seal listener is removed before its call. Returning to the outer emission reaches the already consumed seal wrapper, then the outer shelf listener. The error emission calls its registered listener and prints the final line."
        }
      },
      {
        "id": "ne-modules-l3-s3-q07",
        "topicId": "ne-modules",
        "set": 3,
        "environment": "node",
        "code": "import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nimport { pathToFileURL } from 'node:url';\nconst folder = mkdtempSync(join(tmpdir(), 'museum-modules-'));\nwriteFileSync(join(folder, 'counter.cjs'), [\n  'exports.count = 2;',\n  'exports.raise = () => { exports.count++; };',\n  'exports.location = __dirname;'\n].join('\\n'));\nwriteFileSync(join(folder, 'viewer.mjs'), [\n  \"import counter, { count } from './counter.cjs';\",\n  \"import { createRequire } from 'node:module';\",\n  \"import { dirname } from 'node:path';\",\n  \"import { fileURLToPath } from 'node:url';\",\n  'const require = createRequire(import.meta.url);',\n  \"const cached = require('./counter.cjs');\",\n  'console.log(counter.count, count, cached.count);',\n  'counter.raise();',\n  'console.log(counter.count, count, cached.count);',\n  'console.log(counter === cached, counter.location === dirname(fileURLToPath(import.meta.url)));'\n].join('\\n'));\ntry {\n  await import(pathToFileURL(join(folder, 'viewer.mjs')).href);\n} finally {\n  rmSync(folder, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this museum module probe print? Give all three lines.",
          "accepted": [
            "2 2 2\n3 2 3\ntrue true"
          ]
        },
        "partB": {
          "ask": "What role does `createRequire(import.meta.url)` serve in an ES module?",
          "options": [
            "It declares a package boundary that treats nearby JavaScript files as CommonJS.",
            "It converts imported ES module bindings into writable CommonJS export properties.",
            "It provides the CommonJS directory variable as a global within the ES module.",
            "It creates a CommonJS loader that resolves paths relative to the module URL."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-npm-scripts-l3-s3-q08",
        "topicId": "ne-npm-scripts",
        "set": 3,
        "environment": "node",
        "code": "const { mkdtempSync, writeFileSync, rmSync } = require('node:fs');\nconst { tmpdir } = require('node:os');\nconst { join } = require('node:path');\nconst { execSync } = require('node:child_process');\nconst folder = mkdtempSync(join(tmpdir(), 'kiln-scripts-'));\nwriteFileSync(join(folder, 'stage.cjs'), [\n  'console.log(process.argv[2]);',\n  \"if (process.argv[2] === 'fire') process.exit(7);\"\n].join('\\n'));\nwriteFileSync(join(folder, 'package.json'), JSON.stringify({\n  name: 'kiln-check', version: '1.0.0', scripts: {\n    prefire: 'node stage.cjs prepare',\n    fire: 'node stage.cjs fire',\n    postfire: 'node stage.cjs pack'\n  }\n}));\ntry {\n  execSync('npm run fire --silent', {\n    cwd: folder, encoding: 'utf8', stdio: 'pipe',\n    env: { ...process.env, npm_config_ignore_scripts: 'false' }\n  });\n} catch (error) {\n  console.log(error.stdout.trim());\n  console.log('failed', error.status !== 0);\n} finally {\n  rmSync(folder, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this kiln script runner print? Give the captured stage lines followed by the failure line.",
          "accepted": [
            "prepare\nfire\nfailed true"
          ]
        },
        "partB": {
          "ask": "How should a caller pass a --colour argument to a named npm script?",
          "options": [
            "Place --colour before the run subcommand to forward it to the script process.",
            "Place --colour after the script name and a -- separator to forward it.",
            "Set a package field named arguments to forward --colour to the script process.",
            "Add --colour to the lifecycle hook name to forward it to the script process."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-logging-l3-s3-q09",
        "topicId": "ne-logging",
        "set": 3,
        "environment": "node",
        "code": "const priorities = { debug: 10, info: 20, warn: 30, error: 40 };\nconst threshold = priorities.warn;\nfunction record(level, event, details = {}) {\n  if (priorities[level] < threshold) return;\n  const safe = { ...details };\n  if (safe.error instanceof Error) {\n    safe.error = { name: safe.error.name, message: safe.error.message };\n  }\n  console.log(JSON.stringify({ level, event, ...safe }));\n}\nrecord('debug', 'locker.lookup', { locker: 8 });\nrecord('info', 'locker.opened', { locker: 8 });\nrecord('warn', 'locker.retry', { attempt: 2 });\nrecord('error', 'locker.failed', { error: new TypeError('bad latch') });\nrecord('info', 'locker.closed');",
        "partA": {
          "ask": "What JSON log lines does this locker service print? Preserve the field order shown by the output.",
          "accepted": [
            "{\"level\":\"warn\",\"event\":\"locker.retry\",\"attempt\":2}\n{\"level\":\"error\",\"event\":\"locker.failed\",\"error\":{\"name\":\"TypeError\",\"message\":\"bad latch\"}}"
          ]
        },
        "partB": {
          "ask": "Which logging policy helps investigate failures without exposing account credentials?",
          "options": [
            "Write the full request headers at debug level to retain credentials for diagnosis.",
            "Use a new unrelated identifier per log entry and remove request correlation fields.",
            "Hash the response body as the request identifier and retain raw authorization headers.",
            "Attach a request correlation identifier and redact credential fields before writing logs."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-zod-validation-l3-s3-q10",
        "topicId": "ne-zod-validation",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst { z } = require('zod');\nconst greenhouse = express();\nconst querySchema = z.object({ mist: z.coerce.boolean() });\ngreenhouse.get('/irrigation', (req, res) => {\n  const parsed = querySchema.parse(req.query);\n  res.json({ mist: parsed.mist, action: parsed.mist ? 'spray' : 'hold' });\n});\nconst server = greenhouse.listen(0);\n(async () => {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/irrigation?mist=false');\n  console.log(reply.status, await reply.text());\n  server.close();\n})();",
        "partA": {
          "ask": "What status and JSON body does this greenhouse print on one line?",
          "accepted": [
            "200 {\"mist\":true,\"action\":\"spray\"}"
          ]
        },
        "partB": {
          "ask": "Which schema change enforces a query contract accepting the two lowercase boolean words?",
          "options": [
            "Use `z.enum(['true', 'false']).transform(value => value === 'true')` for `mist`.",
            "Use `z.coerce.boolean().default(false)` for the greenhouse query parameter `mist`.",
            "Use `z.boolean().catch(false)` for the greenhouse query parameter `mist` instead.",
            "Use `z.string().transform(value => Boolean(value))` for `mist` in the schema."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-middleware-l3-s3-q11",
        "topicId": "ne-middleware",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst studio = express();\nstudio.get('/bookings', (req, res) => {\n  res.status(200).send('reserved');\n});\nstudio.use((req, res, next) => {\n  next(Object.assign(new Error('membership needed'), { status: 401 }));\n});\nstudio.use((error, req, res, next) => {\n  res.status(error.status || 500).send('rejected');\n});\nconst server = studio.listen(0);\n(async () => {\n  for (const route of ['/bookings', '/unknown']) {\n    const reply = await fetch('http://127.0.0.1:' + server.address().port + route);\n    console.log(reply.status);\n    await reply.text();\n  }\n  server.close();\n})();",
        "partA": {
          "ask": "What statuses does this studio print for the booking request and the unknown path, in that order?",
          "accepted": [
            "200\n401"
          ]
        },
        "partB": {
          "ask": "Which arrangement enforces membership checks before protected booking handlers?",
          "options": [
            "Put the membership check after the error handler and leave booking routes in place.",
            "Put the error handler before booking routes and leave membership checks after them.",
            "Put the membership check before booking routes and keep the error handler after them.",
            "Put membership logic in a response finish listener and leave booking routes in their place."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-req-res-l3-s3-q12",
        "topicId": "ne-req-res",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst library = express();\nconst shelves = new Map([[4, 'atlas']]);\nlibrary.get('/shelves/:number', (req, res) => {\n  const number = Number(req.params.number);\n  if (!Number.isInteger(number)) {\n    return res.status(500).json({ error: 'invalid shelf' });\n  }\n  res.status(200).json({ book: shelves.get(number) ?? null });\n});\nconst server = library.listen(0);\n(async () => {\n  for (const number of ['4', '9', 'oops']) {\n    const reply = await fetch('http://127.0.0.1:' + server.address().port + '/shelves/' + number);\n    console.log(reply.status);\n    await reply.text();\n  }\n  server.close();\n})();",
        "partA": {
          "ask": "What statuses does this library print for the existing shelf, missing shelf and malformed number?",
          "accepted": [
            "200\n200\n500"
          ]
        },
        "partB": {
          "ask": "For a single-resource lookup, which status policy distinguishes malformed input, absence and server faults?",
          "options": [
            "Use 404 for malformed input, 400 for a missing resource, and 500 for server faults.",
            "Use 400 for malformed input, 404 for an absent resource, and 500 for a server fault.",
            "Use 422 for malformed input, 204 for an unavailable resource, and 200 for a server fault.",
            "Use 500 for malformed input, 200 for an unavailable resource, and 404 for a server fault."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-cors-l3-s3-q13",
        "topicId": "ne-cors",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst cors = require('cors');\nconst gallery = express();\nconst allowedOrigins = new Set(['https://gallery.example', 'http://localhost:5173']);\ngallery.use(cors({\n  origin(origin, done) { done(null, allowedOrigins.has(origin)); },\n  credentials: true\n}));\ngallery.get('/exhibits', (req, res) => res.json({ count: 3 }));\nconst server = gallery.listen(0);\n(async () => {\n  for (const origin of ['http://localhost:5173', 'https://outside.example']) {\n    const reply = await fetch('http://127.0.0.1:' + server.address().port + '/exhibits', {\n      headers: { Origin: origin }\n    });\n    console.log(reply.status, reply.headers.get('access-control-allow-origin'));\n    await reply.text();\n  }\n  server.close();\n})();",
        "partA": {
          "ask": "What status and allowed-origin header does this gallery print for the two origins? Give two lines; a missing header prints as null.",
          "accepted": [
            "200 http://localhost:5173\n200 null"
          ]
        },
        "partB": {
          "ask": "A React app uses session cookies across origins in production. Which deployment approach suits this requirement?",
          "options": [
            "Use a development proxy as the production origin policy, with the cookie session retained.",
            "Publish the API with a star origin policy, with credentialed browser requests enabled.",
            "Reflect the requesting origin without approval checks, with browser credential support enabled.",
            "Maintain approved frontend origins for the API, with credentialed requests from the browser enabled."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would a development proxy or a star origin policy be better than `allowedOrigins`? Explain the choice and its limits.",
          "keyPoints": [
            "A development proxy can expose local API calls through the frontend origin.",
            "A star origin policy suits public responses that do not need browser credentials.",
            "Production credentialed cross-origin access needs explicit approved origins.",
            "CORS is a browser response-sharing policy, not API authentication."
          ],
          "modelAnswer": "A development proxy is convenient when local frontend code should use relative API URLs through its own origin. A star origin policy fits a public API whose browser calls do not use credentials. A deployed frontend using cross-origin session cookies needs explicit approved origins and compatible cookie settings. CORS does not replace authentication, and a Node fetch can read responses that browser code could not."
        }
      },
      {
        "id": "ne-error-middleware-l3-s3-q14",
        "topicId": "ne-error-middleware",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst repairs = express();\nclass RepairMissing extends Error {}\nrepairs.get('/repairs/:code', async (req, res) => {\n  await Promise.resolve();\n  if (req.params.code === 'lost') throw new RepairMissing('no repair');\n  throw new Error('storage offline');\n});\nrepairs.use((error, req, res, next) => {\n  if (res.headersSent) return next(error);\n  const known = error instanceof RepairMissing;\n  res.status(known ? 404 : 500).json({ error: known ? 'missing' : 'internal' });\n});\nconst server = repairs.listen(0);\n(async () => {\n  for (const code of ['lost', 'broken']) {\n    const reply = await fetch('http://127.0.0.1:' + server.address().port + '/repairs/' + code);\n    console.log(reply.status, await reply.text());\n  }\n  server.close();\n})();",
        "partA": {
          "ask": "What statuses and JSON bodies does this repair desk print? Give one line per request.",
          "accepted": [
            "404 {\"error\":\"missing\"}\n500 {\"error\":\"internal\"}"
          ]
        },
        "partB": {
          "ask": "Several repair routes need the same public error format. Which approach best keeps that contract consistent?",
          "options": [
            "Map known failures in a shared error handler and use a generic body for unexpected failures.",
            "Copy status mapping into route catch blocks and let separate routes maintain their own formats.",
            "Return raw exception messages from route handlers and let browser clients assign failure status.",
            "Convert failed operations to successful empty replies and let browser clients infer the error type."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When is a local try and catch better than sending an error to the central handler? Explain how the two approaches can work together.",
          "keyPoints": [
            "Local handling suits recovery or a route-specific fallback.",
            "Local cleanup can use finally without changing the shared error format.",
            "Unrecovered errors should reach the shared error handler.",
            "Express 5 forwards rejected promises returned by route handlers."
          ],
          "modelAnswer": "Use a local try and catch when a route can recover, such as fetching a repair record from a fallback store. Cleanup can belong in a local finally block. If recovery fails, rethrow the error or pass it to the shared handler so the public format stays consistent. Express 5 forwards a rejected promise returned by an async route to error middleware."
        }
      },
      {
        "id": "ne-env-config-l3-s3-q15",
        "topicId": "ne-env-config",
        "set": 3,
        "environment": "node",
        "code": "const { mkdtempSync, writeFileSync, rmSync } = require('node:fs');\nconst { tmpdir } = require('node:os');\nconst { join } = require('node:path');\nconst folder = mkdtempSync(join(tmpdir(), 'ferry-config-'));\nconst configPath = join(folder, 'config.cjs');\nwriteFileSync(configPath, [\n  'const capacity = Number(process.env.FERRY_CAPACITY);',\n  'if (!Number.isInteger(capacity) || capacity < 1) {',\n  \"  throw new Error('invalid capacity');\",\n  '}',\n  'module.exports = Object.freeze({ capacity });'\n].join('\\n'));\nconst previous = process.env.FERRY_CAPACITY;\ntry {\n  process.env.FERRY_CAPACITY = 'eight';\n  try { require(configPath); }\n  catch (error) { console.log('startup', error.message); }\n  process.env.FERRY_CAPACITY = '8';\n  const config = require(configPath);\n  process.env.FERRY_CAPACITY = '12';\n  console.log('capacity', config.capacity, require(configPath).capacity);\n} finally {\n  if (previous === undefined) delete process.env.FERRY_CAPACITY;\n  else process.env.FERRY_CAPACITY = previous;\n  delete require.cache[configPath];\n  rmSync(folder, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this ferry startup probe print? Give the startup error and the two capacity values with their labels.",
          "accepted": [
            "startup invalid capacity\ncapacity 8 8"
          ]
        },
        "partB": {
          "ask": "A ferry service needs stable validated settings for its process lifetime. Which approach suits that requirement?",
          "options": [
            "Read environment strings inside route handlers and convert values when a request needs them.",
            "Read settings from query parameters and let callers choose the service capacity per request.",
            "Load and validate configuration before listening, then share the settings across the process.",
            "Catch configuration errors during startup and continue with the unchecked environment string values."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "When is reading a setting at use time better than keeping the startup snapshot in `config`? Explain what a safe changing-settings design needs.",
          "keyPoints": [
            "A startup snapshot fits settings intended to stay fixed for the process lifetime.",
            "Changing settings need an explicit provider and refresh policy.",
            "Refreshed values still require validation and coherent updates.",
            "External environment changes do not update a running process environment."
          ],
          "modelAnswer": "Read at use time when a setting is meant to change while the service runs, such as an operational feature flag. Use a defined provider with validation, a refresh policy and a last known valid value. Publish related setting changes together so a request sees a coherent version. Changing the parent environment does not update a running process, so request-time environment reads are not a complete refresh mechanism."
        }
      }
  ],
};
