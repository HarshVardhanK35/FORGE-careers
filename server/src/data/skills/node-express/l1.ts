// Node.js and Express, level 1 (basics): 3 sets of 21 questions (one file of Node code per question, run with Node 22 and Express 5; the Jest questions are run with Jest).
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const NODE_EXPRESS_LEVEL_1: QuestionBank = {
  skillId: "node-express",
  level: 1,
  questions: [
      {
        "id": "ne-runtime-event-loop-l1-s1-q01",
        "topicId": "ne-runtime-event-loop",
        "set": 1,
        "environment": "node",
        "code": "const process = require('node:process');\nconsole.log('bakery opens');\nsetTimeout(() => console.log('oven timer'), 0);\nPromise.resolve().then(() => console.log('order promise'));\nprocess.nextTick(() => console.log('counter tick'));\nconsole.log('bakery ready');",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "bakery opens\nbakery ready\ncounter tick\norder promise\noven timer"
          ]
        },
        "partB": {
          "ask": "What is the event loop used for in a Node.js service?",
          "options": [
            "It gives separate operating system processes to incoming requests.",
            "It coordinates queued callbacks as JavaScript execution becomes available.",
            "It stores installed dependencies for later loading during execution.",
            "It translates JavaScript source into database queries during execution."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how this bakery program produces its output and why.",
          "keyPoints": [
            "The two direct `console.log` calls run before queued callbacks.",
            "`process.nextTick` runs before promise callbacks in this CommonJS file.",
            "The callback passed to `then` runs before the timer callback.",
            "A zero delay in `setTimeout` does not interrupt running JavaScript."
          ],
          "modelAnswer": "The two direct `console.log` calls print the opening and ready messages first. After this CommonJS file finishes its synchronous work, `process.nextTick` prints the counter message. The callback passed to `then` prints the order message next. The callback passed to `setTimeout` prints the oven message after that, because a zero delay still schedules later work."
        }
      },
      {
        "id": "ne-modules-l1-s1-q02",
        "topicId": "ne-modules",
        "set": 1,
        "environment": "node",
        "code": "const fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst shelf = fs.mkdtempSync(path.join(os.tmpdir(), 'library-'));\nconst book = path.join(shelf, 'catalog.cjs');\ntry {\n  fs.writeFileSync(book, 'console.log(\"catalog loaded\"); module.exports = 7;');\n  const firstEdition = require(book);\n  const secondEdition = require(book);\n  console.log(firstEdition + secondEdition);\n} finally {\n  fs.rmSync(shelf, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "catalog loaded\n14"
          ]
        },
        "partB": {
          "ask": "What does assigning to `module.exports` do in a CommonJS module?",
          "options": [
            "It registers a named command that package scripts can invoke.",
            "It schedules a callback after the current module execution finishes.",
            "It sets the value that importing code receives through `require`.",
            "It declares a global variable shared across running processes."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-npm-scripts-l1-s1-q03",
        "topicId": "ne-npm-scripts",
        "set": 1,
        "environment": "node",
        "code": "const fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execSync } = require('node:child_process');\nconst workshop = fs.mkdtempSync(path.join(os.tmpdir(), 'pottery-'));\ntry {\n  const say = word => 'node -e \"console.log(\\'' + word + '\\')\"';\n  const scripts = { prebuild: say('shape'), build: say('fire'), postbuild: say('glaze') };\n  fs.writeFileSync(path.join(workshop, 'package.json'), JSON.stringify({ scripts }));\n  const transcript = execSync('npm run build --silent', { cwd: workshop, encoding: 'utf8' });\n  console.log(transcript.trim());\n} finally {\n  fs.rmSync(workshop, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "shape\nfire\nglaze"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the `scripts` section in a package manifest?",
          "options": [
            "It names project commands that developers can run through npm.",
            "It lists source modules that Node loads before application startup.",
            "It maps request paths to handlers that serve browser resources.",
            "It records environment values that child processes share during builds."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-env-config-l1-s1-q04",
        "topicId": "ne-env-config",
        "set": 1,
        "environment": "node",
        "code": "const process = require('node:process');\nprocess.env.FERRY_SEATS = '24';\nconst seats = process.env.FERRY_SEATS;\nconsole.log(typeof seats);\nconsole.log(seats + 1);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "string\n241"
          ]
        },
        "partB": {
          "ask": "Why might a service read settings from `process.env`?",
          "options": [
            "To preserve request bodies between separate deployments of the service.",
            "To distribute computed results between separate instances of the service.",
            "To resolve installed modules from separate directories of the service.",
            "To obtain deployment settings without changing application source files."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-fs-path-streams-l1-s1-q05",
        "topicId": "ne-fs-path-streams",
        "set": 1,
        "environment": "node",
        "code": "const path = require('node:path');\nconst invoice = path.join('accounting', 'receipts', 'march.csv');\nconsole.log(path.basename(invoice));\nconsole.log(path.extname(invoice));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "march.csv\n.csv"
          ]
        },
        "partB": {
          "ask": "What does the `node:path` module mainly help an application do?",
          "options": [
            "Read file contents and track changes in filesystem directories.",
            "Build and inspect filesystem paths using platform conventions.",
            "Transfer file contents between remote servers through network sockets.",
            "Control file access permissions and assign ownership to accounts."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-async-errors-l1-s1-q06",
        "topicId": "ne-async-errors",
        "set": 1,
        "environment": "node",
        "code": "const process = require('node:process');\n(async () => {\n  try {\n    await Promise.reject(new Error('ticket expired'));\n  } catch (problem) {\n    console.log('caught: ' + problem.message);\n  }\n  const reported = new Promise(resolve => {\n    process.once('unhandledRejection', problem => {\n      console.log('unhandled: ' + problem.message);\n      resolve();\n    });\n  });\n  try {\n    Promise.reject(new Error('seat missing'));\n  } catch (problem) {\n    console.log('caught again: ' + problem.message);\n  }\n  await reported;\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "caught: ticket expired\nunhandled: seat missing"
          ]
        },
        "partB": {
          "ask": "What does the value passed to `Promise.reject` represent?",
          "options": [
            "A delay used to schedule the next asynchronous operation.",
            "A callback used to restart an interrupted asynchronous operation.",
            "A result produced by a successful asynchronous operation.",
            "A reason describing the failure of an asynchronous operation."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the ticket program handles the two failures and why.",
          "keyPoints": [
            "The first rejected promise is awaited inside `try`.",
            "The first `catch` prints the first error message.",
            "The second promise is created without `await` or a rejection handler.",
            "The `unhandledRejection` listener prints the second error message."
          ],
          "modelAnswer": "The first `await` makes the rejected promise throw inside its surrounding `try`. The first `catch` receives that error and prints its message. The second `try` creates a rejected promise without awaiting it, so the second `catch` does not receive its rejection. The `unhandledRejection` listener prints the second failure, and `reported` lets the program wait for that report."
        }
      },
      {
        "id": "ne-events-l1-s1-q07",
        "topicId": "ne-events",
        "set": 1,
        "environment": "node",
        "code": "const { EventEmitter } = require('node:events');\nconst auction = new EventEmitter();\nauction.on('bid', amount => console.log('board ' + amount));\nauction.once('bid', amount => console.log('bell ' + amount));\nauction.emit('bid', 5);\nauction.emit('bid', 8);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "board 5\nbell 5\nboard 8"
          ]
        },
        "partB": {
          "ask": "What role does an `EventEmitter` serve in an application?",
          "options": [
            "It passes named notifications from producers to registered listeners.",
            "It sends HTTP responses from route handlers to browser clients.",
            "It assigns background jobs to separate operating system processes.",
            "It converts incoming JSON text into validated application records."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-workers-cluster-l1-s1-q08",
        "topicId": "ne-workers-cluster",
        "set": 1,
        "environment": "node",
        "code": "const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');\nif (isMainThread) {\n  const kiln = new Worker(__filename, { workerData: 9 });\n  kiln.once('message', bricks => console.log('bricks ' + bricks));\n} else {\n  parentPort.postMessage(workerData * 2);\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "bricks 18"
          ]
        },
        "partB": {
          "ask": "What is a common reason to use `Worker` threads in Node.js?",
          "options": [
            "To share browser cookies among unrelated clients of a service.",
            "To define URL patterns for incoming requests reaching a service.",
            "To run CPU intensive JavaScript away from the main thread.",
            "To supply default values when validating incoming request bodies."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-app-routing-l1-s1-q09",
        "topicId": "ne-app-routing",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/items/:id', (req, res) => res.send('stock ' + req.params.id));\napp.get('/items/new', (req, res) => res.send('stock form'));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst reply = await fetch('http://127.0.0.1:' + port + '/items/new');\nconsole.log(await reply.text());\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "stock new"
          ]
        },
        "partB": {
          "ask": "What does the method name in `app.get` specify?",
          "options": [
            "The response format that the handler sends to the client.",
            "The HTTP method that this route handler is registered to handle.",
            "The storage location that the handler reads to build responses.",
            "The authentication policy that the server applies before routing."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-req-res-l1-s1-q10",
        "topicId": "ne-req-res",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.post('/bouquets', (req, res) => res.status(201).json({ stems: 6 }));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst reply = await fetch('http://127.0.0.1:' + port + '/bouquets', { method: 'POST' });\nconsole.log(reply.status);\nconsole.log(reply.headers.get('content-type'));\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "201\napplication/json; charset=utf-8"
          ]
        },
        "partB": {
          "ask": "Which description best explains the role of `req` in an Express handler?",
          "options": [
            "It represents the incoming request and exposes its metadata.",
            "It represents the outgoing response and holds its payload.",
            "It represents the listening server and configures its socket.",
            "It represents the mounted router and stores its registrations."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the bouquet request produces the two printed lines.",
          "keyPoints": [
            "The client sends a POST request to `/bouquets`.",
            "`res.status(201)` selects the response status.",
            "`res.json` sends JSON and sets its content type.",
            "`reply` exposes the received status and response headers."
          ],
          "modelAnswer": "The client sends a POST request to `/bouquets`, which reaches the registered handler. The call to `res.status(201)` sets the status that the client receives. The chained call to `res.json` serializes the bouquet object and sets the JSON content type with a UTF-8 charset. The two `console.log` calls read the status and content type from `reply`."
        }
      },
      {
        "id": "ne-middleware-l1-s1-q11",
        "topicId": "ne-middleware",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use((req, res, next) => { console.log('gate'); next(); });\napp.use((req, res, next) => { console.log('stamp'); next(); });\napp.get('/museum', (req, res) => { console.log('gallery'); res.send('admitted'); });\nconst server = app.listen(0);\nconst port = server.address().port;\nconst reply = await fetch('http://127.0.0.1:' + port + '/museum');\nawait reply.text();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "gate\nstamp\ngallery"
          ]
        },
        "partB": {
          "ask": "What is middleware in an Express application?",
          "options": [
            "A package entry describing commands used during application development.",
            "A client object retaining cookies between outgoing HTTP requests.",
            "A worker thread processing computations outside the application server.",
            "A function participating in the processing of incoming requests."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-routers-structure-l1-s1-q12",
        "topicId": "ne-routers-structure",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst vacancies = express.Router();\nvacancies.get('/', (req, res) => res.send('open roles'));\napp.use('/jobs', vacancies);\nconst server = app.listen(0);\nconst port = server.address().port;\nfor (const urlPath of ['/jobs', '/jobs/', '/']) {\n  const reply = await fetch('http://127.0.0.1:' + port + urlPath);\n  console.log(urlPath + ' ' + reply.status);\n  await reply.text();\n}\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "/jobs 200\n/jobs/ 200\n/ 404"
          ]
        },
        "partB": {
          "ask": "Why use `express.Router` while structuring an application?",
          "options": [
            "To give related routes their own operating system process.",
            "To store parsed request bodies between separate client requests.",
            "To group related handlers into a mountable routing component.",
            "To convert route handlers into separately installed npm packages."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-body-static-l1-s1-q13",
        "topicId": "ne-body-static",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\napp.post('/soups', (req, res) => res.send(JSON.stringify(req.body) ?? 'undefined'));\nconst server = app.listen(0);\nconst port = server.address().port;\nfor (const kind of ['application/json', 'text/plain']) {\n  const reply = await fetch('http://127.0.0.1:' + port + '/soups', {\n    method: 'POST', headers: { 'Content-Type': kind }, body: '{\"bowls\":2}'\n  });\n  console.log(await reply.text());\n}\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "{\"bowls\":2}\nundefined"
          ]
        },
        "partB": {
          "ask": "What does the HTTP `Content-Type` request header describe?",
          "options": [
            "The network address where the server should send its response.",
            "The media type describing the representation of the request body.",
            "The request path where the server should mount its static assets.",
            "The status category describing the result of the client operation."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-error-middleware-l1-s1-q14",
        "topicId": "ne-error-middleware",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/lockers', (req, res) => { throw new Error('key missing'); });\napp.use((err, req, res, next) => res.status(503).send('locker: ' + err.message));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst reply = await fetch('http://127.0.0.1:' + port + '/lockers');\nconsole.log(reply.status);\nconsole.log(await reply.text());\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "503\nlocker: key missing"
          ]
        },
        "partB": {
          "ask": "How does Express recognize an error handling middleware function?",
          "options": [
            "It has four parameters with the error parameter placed first.",
            "It has three parameters with the response parameter placed first.",
            "It has two parameters with the request parameter placed first.",
            "It has one parameter with the continuation callback placed first."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-zod-validation-l1-s1-q15",
        "topicId": "ne-zod-validation",
        "set": 1,
        "environment": "node",
        "code": "import { z } from 'zod';\nconst parcelSchema = z.object({ label: z.string(), weight: z.number().default(3) });\nconst checked = parcelSchema.safeParse({ label: 'fragile' });\nconsole.log(checked.success);\nif (checked.success) console.log(JSON.stringify(checked.data));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "true\n{\"label\":\"fragile\",\"weight\":3}"
          ]
        },
        "partB": {
          "ask": "What is the purpose of defining a schema with `z.object`?",
          "options": [
            "To assign incoming records to database tables for persistent storage.",
            "To map incoming request paths to handlers for response generation.",
            "To encode outgoing response bodies as text for network transmission.",
            "To describe expected object properties for runtime validation of values."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-cors-l1-s1-q16",
        "topicId": "ne-cors",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport cors from 'cors';\nconst app = express();\napp.use(cors());\napp.get('/trails', (req, res) => res.send('ridge'));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst reply = await fetch('http://127.0.0.1:' + port + '/trails', {\n  headers: { Origin: 'https://hiking.example' }\n});\nconsole.log(reply.headers.get('access-control-allow-origin'));\nawait reply.text();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "*"
          ]
        },
        "partB": {
          "ask": "What do CORS response headers help a browser decide?",
          "options": [
            "Whether a TLS certificate matches the requested hostname.",
            "Whether an incoming request body matches the schema of a route.",
            "Whether a calling origin may read a cross origin response.",
            "Whether a session cookie contains a signed account identifier."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-helmet-ratelimit-l1-s1-q17",
        "topicId": "ne-helmet-ratelimit",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport helmet from 'helmet';\nconst app = express();\napp.use(helmet());\napp.get('/observatory', (req, res) => res.send('clear sky'));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst reply = await fetch('http://127.0.0.1:' + port + '/observatory');\nconsole.log(reply.headers.has('x-powered-by'));\nconsole.log(reply.headers.get('x-content-type-options'));\nawait reply.text();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "false\nnosniff"
          ]
        },
        "partB": {
          "ask": "What is the general purpose of using `helmet` with Express?",
          "options": [
            "To verify incoming payloads against schemas describing their expected properties.",
            "To configure HTTP response headers that support browser security protections.",
            "To distribute requests among worker threads performing background computations.",
            "To encrypt stored session records before saving them in secure databases."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-testing-api-l1-s1-q18",
        "topicId": "ne-testing-api",
        "set": 1,
        "environment": "node",
        "code": "const { test, expect } = require('@jest/globals');\ntest('badge identity', () => {\n  const badge = { zone: 'east' };\n  expect(badge).toBe({ zone: 'east' });\n});\ntest('badge contents', () => {\n  const badge = { zone: 'east' };\n  expect(badge).toEqual({ zone: 'east' });\n});",
        "partA": {
          "ask": "What is the Jest summary line beginning with Tests:? Give that line exactly, including the totals.",
          "accepted": [
            "Tests: 1 failed, 1 passed, 2 total"
          ]
        },
        "partB": {
          "ask": "What is the purpose of an assertion made through `expect` in a test?",
          "options": [
            "To describe an expected result and check it against observed behavior.",
            "To register a request route and connect it to application middleware.",
            "To declare a runtime dependency and download it into local storage.",
            "To define a background task and delegate it to another process."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-runtime-event-loop-l1-s1-q19",
        "topicId": "ne-runtime-event-loop",
        "set": 1,
        "environment": "node",
        "code": "const process = require('node:process');\nqueueMicrotask(() => console.log('harbor microtask'));\nPromise.resolve().then(() => console.log('harbor promise'));\nprocess.nextTick(() => console.log('harbor tick'));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "harbor tick\nharbor microtask\nharbor promise"
          ]
        },
        "partB": {
          "ask": "What kind of argument does `queueMicrotask` accept?",
          "options": [
            "A filesystem path naming a module for deferred module loading.",
            "A numeric duration specifying a timer for delayed callback execution.",
            "A worker instance providing a thread for parallel JavaScript execution.",
            "A function providing work for a microtask checkpoint during execution."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-app-routing-l1-s1-q20",
        "topicId": "ne-app-routing",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/files/*splat', (req, res) => res.json(req.params.splat));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst reply = await fetch('http://127.0.0.1:' + port + '/files/a/b');\nconsole.log(await reply.text());\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "[\"a\",\"b\"]"
          ]
        },
        "partB": {
          "ask": "Which source does `req.params` represent for a matched route?",
          "options": [
            "Values decoded from the JSON payload of the incoming request.",
            "Values parsed from the query string of the incoming URL.",
            "Values captured from named parts of the matched URL path.",
            "Values copied from the header fields of the incoming request."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-middleware-l1-s1-q21",
        "topicId": "ne-middleware",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use('/api', (req, res, next) => { console.log('garden api'); next(); });\napp.use((req, res) => res.send('garden page'));\nconst server = app.listen(0);\nconst port = server.address().port;\nfor (const urlPath of ['/api', '/api/seeds', '/apiculture']) {\n  const reply = await fetch('http://127.0.0.1:' + port + urlPath);\n  await reply.text();\n}\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "garden api\ngarden api"
          ]
        },
        "partB": {
          "ask": "What does calling `next` without an error do in Express middleware?",
          "options": [
            "It sends the accumulated response body back to the requesting client.",
            "It transfers request processing to the next matching middleware or handler.",
            "It starts a separate worker thread to process the current request.",
            "It repeats the current middleware function with a new request object."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-runtime-event-loop-l1-s2-q01",
        "topicId": "ne-runtime-event-loop",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst fs = require('node:fs');\nfs.readFile(__filename, () => {\n  setTimeout(() => console.log('archive timer'), 0);\n  setImmediate(() => console.log('archive immediate'));\n  Promise.resolve().then(() => console.log('archive promise'));\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "archive promise\narchive immediate\narchive timer"
          ]
        },
        "partB": {
          "ask": "What does a zero delay passed to `setTimeout` describe?",
          "options": [
            "It reserves a separate thread for running the callback.",
            "It sets a deadline for completing the callback function.",
            "It requests a timer threshold before running a callback.",
            "It measures the runtime of the supplied callback function."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-modules-l1-s2-q02",
        "topicId": "ne-modules",
        "set": 2,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport fs from 'node:fs';\nimport os from 'node:os';\nimport path from 'node:path';\nimport { pathToFileURL } from 'node:url';\nconst exhibit = fs.mkdtempSync(path.join(os.tmpdir(), 'exhibit-'));\ntry {\n  const label = path.join(exhibit, 'label.mjs');\n  fs.writeFileSync(label, 'export const fee = 6; export default 4;');\n  const catalog = await import(pathToFileURL(label).href);\n  console.log(catalog.fee + catalog.default);\n} finally {\n  fs.rmSync(exhibit, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "10"
          ]
        },
        "partB": {
          "ask": "What does a module export provide to other modules?",
          "options": [
            "It exposes selected values for reuse by importing modules.",
            "It registers server routes for use by incoming requests.",
            "It installs dependency files for use by package scripts.",
            "It copies process settings for use by worker processes."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-npm-scripts-l1-s2-q03",
        "topicId": "ne-npm-scripts",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execSync } = require('node:child_process');\nconst orchard = fs.mkdtempSync(path.join(os.tmpdir(), 'orchard-'));\ntry {\n  const scripts = { harvest: 'node -e \"console.log(process.env.CRATE_COUNT)\"' };\n  fs.writeFileSync(path.join(orchard, 'package.json'), JSON.stringify({ scripts }));\n  const report = execSync('npm run --silent harvest', {\n    cwd: orchard,\n    env: { ...process.env, CRATE_COUNT: '12' },\n    encoding: 'utf8'\n  });\n  console.log(Number(report.trim()) + 1);\n} finally {\n  fs.rmSync(orchard, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "13"
          ]
        },
        "partB": {
          "ask": "What is an npm script in a package?",
          "options": [
            "A named declaration of dependencies downloaded during installation.",
            "A named collection of exports loaded during module evaluation.",
            "A named definition of routes registered during server startup.",
            "A named shell command stored in the package configuration file."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the orchard script gets its value and produces the output.",
          "keyPoints": [
            "`fs.writeFileSync` creates a temporary package with a `harvest` script.",
            "The `env` option supplies `CRATE_COUNT` while preserving inherited environment settings.",
            "`execSync` captures the script output as text and waits for completion.",
            "`Number` converts the trimmed text before adding one, and `finally` removes the folder."
          ],
          "modelAnswer": "The program creates a temporary package containing the `harvest` script. The `env` option passes `CRATE_COUNT` to the child process, and the script prints its value. The `--silent` option suppresses the npm script banner, so `report` contains the script output. The parent trims that text, converts it with `Number`, adds one, and prints the result. The `finally` block removes the temporary folder."
        }
      },
      {
        "id": "ne-env-config-l1-s2-q04",
        "topicId": "ne-env-config",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nprocess.env.LANTERN_ENABLED = 'false';\nconst lantern = process.env.LANTERN_ENABLED;\nconsole.log(Boolean(lantern));\nconsole.log(lantern === 'true');",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "true\nfalse"
          ]
        },
        "partB": {
          "ask": "Why do services often use environment variables for configuration?",
          "options": [
            "They turn supplied strings into validated application settings.",
            "They supply deployment settings without editing application code.",
            "They store persistent records without using application databases.",
            "They share mutable settings between running application processes."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-async-errors-l1-s2-q05",
        "topicId": "ne-async-errors",
        "set": 2,
        "environment": "node",
        "code": "// ES module (.mjs)\nconst dispatch = (parcel, delay) => new Promise(resolve => {\n  setTimeout(() => {\n    console.log('ready ' + parcel);\n    resolve(parcel);\n  }, delay);\n});\nconst receipt = await Promise.all([\n  dispatch('trunk', 60),\n  dispatch('pouch', 0)\n]);\nconsole.log(receipt.join(','));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "ready pouch\nready trunk\ntrunk,pouch"
          ]
        },
        "partB": {
          "ask": "How does `Promise.all` report a rejection from an input promise?",
          "options": [
            "The returned promise rejects with the first rejection reason.",
            "The returned promise fulfills with the rejection as a value.",
            "The returned promise retries the rejected input before settling.",
            "The returned promise removes the rejected input from its results."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-app-routing-l1-s2-q06",
        "topicId": "ne-app-routing",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst app = express();\napp.get('/shelves/:shelf', (req, res) => {\n  res.send(req.params.shelf + ':' + req.query.side);\n});\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  const reply = await fetch('http://127.0.0.1:' + port + '/shelves/poetry?side=east');\n  console.log(await reply.text());\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "poetry:east"
          ]
        },
        "partB": {
          "ask": "What does the HTTP method contribute to Express route matching?",
          "options": [
            "It chooses which request headers are passed to the route handler.",
            "It chooses which response format is returned by the route handler.",
            "It combines with a path to select the registered route handler.",
            "It combines with the port to select the registered router prefix."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-req-res-l1-s2-q07",
        "topicId": "ne-req-res",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst app = express();\napp.get('/queue', (req, res) => res.send(req.get('x-desk').toUpperCase()));\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  const reply = await fetch('http://127.0.0.1:' + port + '/queue', {\n    headers: { 'X-Desk': 'north' }\n  });\n  console.log(await reply.text());\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "NORTH"
          ]
        },
        "partB": {
          "ask": "Which responsibility belongs to `res` in an Express handler?",
          "options": [
            "It holds information sent by the client in the incoming request.",
            "It provides methods for building and sending the outgoing response.",
            "It holds configuration used by the installed package dependencies.",
            "It provides methods for reading and decoding incoming cookie values."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-middleware-l1-s2-q08",
        "topicId": "ne-middleware",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst app = express();\napp.use((req, res, next) => { req.badge = 'guest'; });\napp.get('/gallery', (req, res) => res.send(req.badge));\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  try {\n    await fetch('http://127.0.0.1:' + port + '/gallery', {\n      signal: AbortSignal.timeout(150)\n    });\n  } catch (error) {\n    console.log(error.name);\n  } finally {\n    server.close();\n    server.closeAllConnections();\n  }\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "TimeoutError"
          ]
        },
        "partB": {
          "ask": "What can Express middleware attach to a request for later handlers?",
          "options": [
            "A package dependency that changes the installed module version.",
            "A server setting that changes the listening socket port number.",
            "A browser setting that changes the saved client cookie policy.",
            "A custom property that carries context through the request chain."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, why the gallery request ends with this output.",
          "keyPoints": [
            "The middleware sets `req.badge` but does not call `next` or send a response.",
            "The `/gallery` route is not reached, so no response arrives.",
            "`AbortSignal.timeout(150)` causes the pending `fetch` to reject with a `TimeoutError`.",
            "The `finally` block stops the server and closes connections."
          ],
          "modelAnswer": "The middleware sets `req.badge`, then returns without calling `next` or replying. Express leaves the request waiting, and the `/gallery` handler does not run. The signal from `AbortSignal.timeout(150)` expires, causing `fetch` to reject. The `catch` block prints the error name, and the `finally` block closes the server and its connections."
        }
      },
      {
        "id": "ne-routers-structure-l1-s2-q09",
        "topicId": "ne-routers-structure",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst app = express();\nconst kiosk = express.Router();\nlet stamps = 0;\nkiosk.use((req, res, next) => { stamps++; next(); });\nkiosk.get('/pass', (req, res) => res.send(String(stamps)));\napp.use('/tickets', kiosk);\napp.get('/weather', (req, res) => res.send(String(stamps)));\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  for (const route of ['/weather', '/tickets/pass', '/weather']) {\n    const reply = await fetch('http://127.0.0.1:' + port + route);\n    console.log(await reply.text());\n  }\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "0\n1\n1"
          ]
        },
        "partB": {
          "ask": "Why group related endpoints in an Express router?",
          "options": [
            "A router assigns related handlers to a separate operating system process.",
            "A router supplies persistent database storage for related endpoint records.",
            "A router groups related endpoint handlers behind a shared mount path.",
            "A router creates a separate network listener for related endpoint traffic."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-body-static-l1-s2-q10",
        "topicId": "ne-body-static",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst app = express();\napp.use(express.urlencoded({ extended: false }));\napp.post('/bake', (req, res) => res.send(typeof req.body.loaves));\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  const reply = await fetch('http://127.0.0.1:' + port + '/bake', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },\n    body: 'loaves=8'\n  });\n  console.log(await reply.text());\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What is `express.static` commonly used to serve?",
          "options": [
            "Existing files from a configured directory on the local server.",
            "Generated queries from a configured database on the server.",
            "Incoming fields from a configured request parser on the server.",
            "Registered routes from a configured router prefix on the server."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-error-middleware-l1-s2-q11",
        "topicId": "ne-error-middleware",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst app = express();\napp.get('/ferry', async () => { throw new Error('dock closed'); });\napp.use((error, req, res, next) => {\n  res.status(503).send(error.message);\n});\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  const reply = await fetch('http://127.0.0.1:' + port + '/ferry');\n  console.log(reply.status, await reply.text());\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "503 dock closed"
          ]
        },
        "partB": {
          "ask": "Which parameter list marks an Express error handling middleware?",
          "options": [
            "The parameters `req`, `res`, and `next` in that order.",
            "The parameters `req`, `res`, and `error` in that order.",
            "The parameters `error`, `req`, and `res` in that order.",
            "The parameters `error`, `req`, `res`, and `next` in that order."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-zod-validation-l1-s2-q12",
        "topicId": "ne-zod-validation",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst { z } = require('zod');\nconst greenhouse = z.object({ pots: z.number() });\nconst check = greenhouse.safeParse({ pots: 'six' });\nconsole.log(check.success);\nif (!check.success) console.log(check.error.issues[0].path.join('.'));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "false\npots"
          ]
        },
        "partB": {
          "ask": "What does a Zod schema describe?",
          "options": [
            "The server routes and middleware used to receive submitted values.",
            "The expected shape and constraints used to check supplied values.",
            "The database indexes and queries used to retrieve stored values.",
            "The network headers and cookies used to transport encoded values."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-cors-l1-s2-q13",
        "topicId": "ne-cors",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst cors = require('cors');\nconst app = express();\napp.use(cors({ origin: ['https://studio.example'] }));\napp.get('/palette', (req, res) => res.send('blue'));\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  for (const origin of ['https://studio.example', 'https://visitor.example']) {\n    const reply = await fetch('http://127.0.0.1:' + port + '/palette', {\n      headers: { Origin: origin }\n    });\n    await reply.text();\n    console.log(reply.headers.get('Access-Control-Allow-Origin') ?? undefined);\n  }\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "https://studio.example\nundefined"
          ]
        },
        "partB": {
          "ask": "What role does CORS play for a browser application?",
          "options": [
            "It controls browser access to response content across origins.",
            "It verifies account passwords before requests reach route handlers.",
            "It encrypts response bodies before they cross network connections.",
            "It allocates server ports before browser requests reach applications."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the two palette requests produce their header output.",
          "keyPoints": [
            "The `origin` list contains `https://studio.example`.",
            "The allowed request receives an `Access-Control-Allow-Origin` header matching its origin.",
            "The other response lacks that header; `?? undefined` converts the missing-header result.",
            "Node `fetch` can read the responses without browser CORS enforcement."
          ],
          "modelAnswer": "The `cors` middleware compares the request origin with the configured list. The first origin matches, so the response includes `Access-Control-Allow-Origin` with that origin. The second origin does not match, so that header is absent. The `headers.get` call returns a missing value that `?? undefined` converts for printing."
        }
      },
      {
        "id": "ne-helmet-ratelimit-l1-s2-q14",
        "topicId": "ne-helmet-ratelimit",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst { rateLimit } = require('express-rate-limit');\nconst app = express();\napp.use(rateLimit({ windowMs: 60000, limit: 2 }));\napp.get('/locker', (req, res) => res.send('open'));\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  for (let attempt = 0; attempt < 4; attempt++) {\n    const reply = await fetch('http://127.0.0.1:' + port + '/locker');\n    await reply.text();\n    console.log(reply.status);\n  }\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "200\n200\n429\n429"
          ]
        },
        "partB": {
          "ask": "What does Helmet mainly add to an Express application?",
          "options": [
            "It adds database constraints that validate submitted request fields.",
            "It adds request counters that restrict repeated client connection attempts.",
            "It adds response headers to support common browser security protections.",
            "It adds session records that preserve authenticated client account details."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-logging-l1-s2-q15",
        "topicId": "ne-logging",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst severity = { debug: 10, info: 20, warn: 30, error: 40 };\nconst minimum = severity.warn;\nfunction beaconLog(level, message) {\n  if (severity[level] >= minimum) console.log(level + ': ' + message);\n}\nbeaconLog('debug', 'sensor read');\nbeaconLog('warn', 'battery low');\nbeaconLog('info', 'signal sent');\nbeaconLog('error', 'lamp failed');",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "warn: battery low\nerror: lamp failed"
          ]
        },
        "partB": {
          "ask": "Why attach severity levels to application logs?",
          "options": [
            "They replace stored error details with generated recovery instructions.",
            "They assign incoming network requests to separate execution processes.",
            "They convert recorded message text into encrypted storage records.",
            "They help filter messages by importance during investigation and monitoring."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-cookies-sessions-l1-s2-q16",
        "topicId": "ne-cookies-sessions",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst cookieParser = require('cookie-parser');\nconst app = express();\napp.use(cookieParser());\napp.get('/tram', (req, res) => res.send(req.cookies.zone + ':' + req.cookies.rides));\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  const reply = await fetch('http://127.0.0.1:' + port + '/tram', {\n    headers: { Cookie: 'zone=west; rides=3' }\n  });\n  console.log(await reply.text());\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "west:3"
          ]
        },
        "partB": {
          "ask": "How does a typical server session use a browser cookie?",
          "options": [
            "The cookie contains the database password used to load account details.",
            "The cookie carries an identifier for session records kept on the server.",
            "The cookie contains the route function used to process later requests.",
            "The cookie carries a network port for opening a dedicated server process."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-shutdown-deploy-l1-s2-q17",
        "topicId": "ne-shutdown-deploy",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst selectPort = () => Number(process.env.PORT || 3000);\nconst previousPort = process.env.PORT;\ntry {\n  process.env.PORT = '4100';\n  console.log(selectPort());\n  delete process.env.PORT;\n  console.log(selectPort());\n} finally {\n  if (previousPort === undefined) delete process.env.PORT;\n  else process.env.PORT = previousPort;\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "4100\n3000"
          ]
        },
        "partB": {
          "ask": "What does `server.close` help a service do during shutdown?",
          "options": [
            "It removes the deployed application files from the server filesystem.",
            "It transfers the active application requests to a replacement process.",
            "It stops accepting connections and lets active requests finish.",
            "It resets the configured environment variables in the parent process."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-testing-api-l1-s2-q18",
        "topicId": "ne-testing-api",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS Jest test (.cjs)\nconst express = require('express');\nconst request = require('supertest');\nconst app = express();\napp.get('/maps', (req, res) => res.send('folded'));\ntest('missing atlas endpoint', async () => {\n  const server = app.listen(0);\n  try {\n    const port = server.address().port;\n    await request('http://127.0.0.1:' + port).get('/atlas').expect(200);\n  } finally {\n    await new Promise(resolve => server.close(resolve));\n  }\n});",
        "partA": {
          "ask": "What is the exact `Tests:` summary line from Jest? Give that single line, without the failure details.",
          "accepted": [
            "Tests: 1 failed, 1 total"
          ]
        },
        "partB": {
          "ask": "What does Supertest help check in an Express API test?",
          "options": [
            "It makes HTTP requests and checks returned response properties.",
            "It compiles server modules and checks generated bundle sizes.",
            "It installs test dependencies and checks package registry metadata.",
            "It starts browser windows and checks rendered layout dimensions."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-error-middleware-l1-s2-q19",
        "topicId": "ne-error-middleware",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst express = require('express');\nconst app = express();\napp.get('/cabin', (req, res, next) => {\n  const fault = new Error('already booked');\n  fault.statusCode = 409;\n  next(fault);\n});\napp.use((error, req, res, next) => {\n  res.status(error.statusCode || 500).json({ reason: error.message });\n});\nconst server = app.listen(0, async () => {\n  const port = server.address().port;\n  const reply = await fetch('http://127.0.0.1:' + port + '/cabin');\n  console.log(reply.status, await reply.text());\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "409 {\"reason\":\"already booked\"}"
          ]
        },
        "partB": {
          "ask": "What does passing an error to `next` do in Express?",
          "options": [
            "It registers the error as a new route for later requests.",
            "It passes the failure to the next error handling middleware.",
            "It restarts the failed handler with a fresh request object.",
            "It attaches the failure to the next successful response body."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-zod-validation-l1-s2-q20",
        "topicId": "ne-zod-validation",
        "set": 2,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst { z } = require('zod');\nconst teaOrder = z.object({\n  note: z.string().optional(),\n  blend: z.string().default('mint')\n});\nconsole.log(JSON.stringify(teaOrder.parse({})));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "{\"blend\":\"mint\"}"
          ]
        },
        "partB": {
          "ask": "What happens when Zod `parse` receives invalid input?",
          "options": [
            "It returns the supplied value with failed properties removed.",
            "It returns a success flag alongside the original supplied value.",
            "It returns the supplied value with failed properties converted.",
            "It throws a validation error describing the input problems found."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-async-errors-l1-s2-q21",
        "topicId": "ne-async-errors",
        "set": 2,
        "environment": "node",
        "code": "// ES module (.mjs)\nconst chime = (label, delay) => new Promise(resolve => {\n  setTimeout(() => { console.log(label); resolve(); }, delay);\n});\nawait chime('solo bell', 60);\nawait chime('solo flute', 0);\nconsole.log('duet');\nawait Promise.all([\n  chime('duet bell', 60),\n  chime('duet flute', 0)\n]);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one output line per line.",
          "accepted": [
            "solo bell\nsolo flute\nduet\nduet flute\nduet bell"
          ]
        },
        "partB": {
          "ask": "What does calling an `async` function return to its caller?",
          "options": [
            "An iterator representing the pending return value of that function.",
            "A callback representing the pending return value of that function.",
            "A promise representing the eventual outcome of that function.",
            "An event representing the pending return value of that function."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-runtime-event-loop-l1-s3-q01",
        "topicId": "ne-runtime-event-loop",
        "set": 3,
        "environment": "node",
        "code": "import { setTimeout } from 'node:timers';\nsetTimeout(() => console.log('oven timer'), 0);\nlet kneading = 0;\nfor (let turn = 0; turn < 5_000_000; turn++) {\n  kneading += turn;\n}\nconsole.log('dough ready');",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "dough ready\noven timer"
          ]
        },
        "partB": {
          "ask": "What does the delay passed to `setTimeout` describe?",
          "options": [
            "A reserved time when its callback interrupts running code.",
            "A time budget for completing the work inside its callback.",
            "A minimum wait before its callback becomes eligible to run.",
            "A pause that blocks the caller until the callback finishes."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-modules-l1-s3-q02",
        "topicId": "ne-modules",
        "set": 3,
        "environment": "node",
        "code": "import { basename } from 'node:path';\nconsole.log(typeof __dirname);\nconsole.log(typeof import.meta.dirname);",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "undefined\nstring"
          ]
        },
        "partB": {
          "ask": "What does `import.meta` represent in an ES module?",
          "options": [
            "An object with metadata about the current module.",
            "An object with exports from the imported module.",
            "An object with settings from the nearest package file.",
            "An object with arguments supplied to the process."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, why the two expressions print different types.",
          "keyPoints": [
            "The file runs as an ES module because it uses `import`.",
            "`__dirname` is a CommonJS binding and is absent here.",
            "`typeof` on an undeclared identifier produces the string undefined.",
            "`import.meta.dirname` is a directory path string for this local module."
          ],
          "modelAnswer": "The file runs as an ES module. That module does not receive the CommonJS binding `__dirname`. Using `typeof` on that undeclared name produces the string undefined without throwing. In this local file, `import.meta.dirname` supplies a directory path, so its type is string."
        }
      },
      {
        "id": "ne-npm-scripts-l1-s3-q03",
        "topicId": "ne-npm-scripts",
        "set": 3,
        "environment": "node",
        "code": "import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst folder = mkdtempSync(join(tmpdir(), 'gallery-'));\ntry {\n  const entry = join(folder, 'frame.js');\n  const manifest = join(folder, 'package.json');\n  writeFileSync(entry, 'console.log(typeof require);');\n  writeFileSync(manifest, '{}');\n  console.log(execFileSync(process.execPath, [entry], { encoding: 'utf8' }).trim());\n  writeFileSync(manifest, JSON.stringify({ type: 'module' }));\n  console.log(execFileSync(process.execPath, [entry], { encoding: 'utf8' }).trim());\n} finally {\n  rmSync(folder, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "function\nundefined"
          ]
        },
        "partB": {
          "ask": "What is the role of the scripts field in a package manifest?",
          "options": [
            "It maps package names to versions that npm can fetch.",
            "It maps import names to files that Node can resolve.",
            "It maps option names to values that Node can read.",
            "It maps task names to commands that npm can run."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-env-config-l1-s3-q04",
        "topicId": "ne-env-config",
        "set": 3,
        "environment": "node",
        "code": "import process from 'node:process';\ndelete process.env.GARDEN_SHED;\nconsole.log(`shed: ${process.env.GARDEN_SHED}`);\nconsole.log(`shed: ${process.env.GARDEN_SHED ?? 'north'}`);",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "shed: undefined\nshed: north"
          ]
        },
        "partB": {
          "ask": "How does `process.env` expose a configured environment value?",
          "options": [
            "It parses the value as a JSON value within the Node process.",
            "It exposes the value as a string within the Node process.",
            "It imports the value as a module within the Node process.",
            "It stores the value as a buffer within the Node process."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-async-errors-l1-s3-q05",
        "topicId": "ne-async-errors",
        "set": 3,
        "environment": "node",
        "code": "import process from 'node:process';\nprocess.once('uncaughtException', (fault) => {\n  console.log('process: ' + fault.message);\n});\ntry {\n  setTimeout(() => { throw new Error('kite torn'); }, 0);\n  console.log('kite launched');\n} catch (fault) {\n  console.log('caught: ' + fault.message);\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "kite launched\nprocess: kite torn"
          ]
        },
        "partB": {
          "ask": "What is the intended role of an `uncaughtException` listener?",
          "options": [
            "It supports last-resort cleanup before a controlled process shutdown.",
            "It supports routine request recovery through a route handler.",
            "It supports retrying failed callbacks from their throw point.",
            "It supports converting process failures into rejected tasks."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-app-routing-l1-s3-q06",
        "topicId": "ne-app-routing",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/maps', (req, res) => res.send('map shelf'));\napp.use((req, res) => res.status(404).send('trail missing'));\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/trails');\n  console.log(reply.status, await reply.text());\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "404 trail missing"
          ]
        },
        "partB": {
          "ask": "What does the HTTP status 404 communicate to a client?",
          "options": [
            "The server needs credentials to access the resource.",
            "The server accepted the request for later processing.",
            "The server could not find the requested resource.",
            "The server moved the resource to a different address."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-req-res-l1-s3-q07",
        "topicId": "ne-req-res",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.post('/parcels', (req, res) => res.send(typeof req.body));\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/parcels', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ weight: 4 })\n  });\n  console.log(await reply.text());\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "undefined"
          ]
        },
        "partB": {
          "ask": "What does the Content-Type request header describe?",
          "options": [
            "It describes the media format wanted for the response.",
            "It describes the media format of the request body.",
            "It describes the transfer size limit for the request.",
            "It describes the cache lifetime of the response body."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the JSON request reaches the handler and why this value is printed.",
          "keyPoints": [
            "The client sends JSON text with a JSON Content-Type header.",
            "No body parsing middleware is registered before the route.",
            "In Express 5, `req.body` remains undefined without parsing.",
            "The handler sends the result of `typeof req.body`."
          ],
          "modelAnswer": "The client sends a JSON string to the route. Its Content-Type header describes the body format, but it does not install a parser. Since no body parser runs, Express 5 leaves `req.body` undefined. The handler sends the result of `typeof req.body`, and the client prints that response."
        }
      },
      {
        "id": "ne-middleware-l1-s3-q08",
        "topicId": "ne-middleware",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use((req, res, next) => {\n  req.badge = 'visitor';\n  next();\n});\napp.get('/museum', (req, res) => res.send(req.badge.toUpperCase()));\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/museum');\n  console.log(await reply.text());\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "VISITOR"
          ]
        },
        "partB": {
          "ask": "What does calling `next()` without an argument request?",
          "options": [
            "Restart the middleware with a fresh request.",
            "Send the pending response body back to the client.",
            "Transfer control to the registered error handlers.",
            "Continue through the matching middleware stack."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-routers-structure-l1-s3-q09",
        "topicId": "ne-routers-structure",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst chapterRouter = express.Router();\nchapterRouter.get('/chapters/:chapter', (req, res) => res.json(req.params));\napp.use('/books/:book', chapterRouter);\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/books/atlas/chapters/2');\n  console.log(await reply.text());\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "{\"chapter\":\"2\"}"
          ]
        },
        "partB": {
          "ask": "What does an Express router help organize?",
          "options": [
            "Related database rows and indexes within a query unit.",
            "Related worker processes and tasks within a CPU unit.",
            "Related routes and middleware within a mountable unit.",
            "Related dependency versions and files within a build unit."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-body-static-l1-s3-q10",
        "topicId": "ne-body-static",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\napp.post('/recipes', (req, res) => res.send('recipe saved'));\napp.use((err, req, res, next) => res.sendStatus(err.status || 500));\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/recipes', {\n    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{\"flour\":'\n  });\n  console.log(reply.status);\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "400"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the limit option for `express.json`?",
          "options": [
            "It bounds the size of a body accepted by the parser.",
            "It bounds the number of fields accepted by a route.",
            "It bounds the nesting depth accepted in JSON objects.",
            "It bounds the number of requests accepted per client."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-error-middleware-l1-s3-q11",
        "topicId": "ne-error-middleware",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.set('env', 'test');\napp.get('/tickets', (req, res) => { throw new Error('desk closed'); });\napp.use((err, req, res) => res.status(418).send('custom response'));\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/tickets');\n  console.log(reply.status);\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "500"
          ]
        },
        "partB": {
          "ask": "What does `next(err)` request in Express middleware?",
          "options": [
            "It sends a request to the next matching route.",
            "It forwards a response to the browser cache layer.",
            "It forwards a callback to the timer scheduling queue.",
            "It forwards a failure to the error handling path."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-zod-validation-l1-s3-q12",
        "topicId": "ne-zod-validation",
        "set": 3,
        "environment": "node",
        "code": "import { z } from 'zod';\nconst seatCount = z.coerce.number();\nconst booked = seatCount.parse('5');\nconst blank = seatCount.parse('');\nconsole.log(typeof booked, booked);\nconsole.log(typeof blank, blank);",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "number 5\nnumber 0"
          ]
        },
        "partB": {
          "ask": "How does `safeParse` report a validation failure?",
          "options": [
            "It returns a result with a true success flag and missing fields.",
            "It returns a result with a false success flag and validation error details.",
            "It returns a result with a null success flag and input defaults.",
            "It returns a result with a text success flag and coerced values."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the schema handles the two input strings.",
          "keyPoints": [
            "`z.coerce.number()` applies JavaScript numeric conversion.",
            "The text 5 converts to the number 5.",
            "Empty text converts to the number 0.",
            "Both converted values pass this number schema."
          ],
          "modelAnswer": "The schema created by `z.coerce.number()` converts its input using JavaScript numeric conversion. The first input becomes the number 5. The empty string becomes the number 0. Both results are valid numbers for this schema, so each printed type is number."
        }
      },
      {
        "id": "ne-cors-l1-s3-q13",
        "topicId": "ne-cors",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport cors from 'cors';\nconst app = express();\napp.use(cors());\napp.get('/ferries', (req, res) => res.send('boarding'));\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/ferries', {\n    method: 'OPTIONS',\n    headers: { Origin: 'https://harbor.example', 'Access-Control-Request-Method': 'POST' }\n  });\n  console.log(reply.status);\n  console.log(reply.headers.get('access-control-allow-methods'));\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "204\nGET,HEAD,PUT,PATCH,POST,DELETE"
          ]
        },
        "partB": {
          "ask": "What is a browser CORS preflight used to check?",
          "options": [
            "Whether a cross-origin request matches the server login state.",
            "Whether a cross-origin request fits the server cache lifetime.",
            "Whether a cross-origin request uses the server compression mode.",
            "Whether a cross-origin request meets the server CORS policy."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-helmet-ratelimit-l1-s3-q14",
        "topicId": "ne-helmet-ratelimit",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport { rateLimit } from 'express-rate-limit';\nconst app = express();\napp.use(rateLimit({ windowMs: 60_000, limit: 3, standardHeaders: 'draft-6', legacyHeaders: false }));\napp.get('/lockers', (req, res) => res.send('locker open'));\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/lockers');\n  console.log(reply.headers.get('ratelimit-limit'));\n  console.log(reply.headers.get('ratelimit-remaining'));\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "3\n2"
          ]
        },
        "partB": {
          "ask": "What does the `windowMs` rate limiter setting describe?",
          "options": [
            "The time span used to count requests against a limit.",
            "The time span for waiting for a route response body.",
            "The time span used to retain a client session cookie.",
            "The time span used to cache a successful HTTP response."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-testing-api-l1-s3-q15",
        "topicId": "ne-testing-api",
        "set": 3,
        "environment": "node",
        "code": "const { test, expect } = require('@jest/globals');\ntest('checks a reservation after it arrives', async () => {\n  async function checkReservation() {\n    const reservation = await new Promise(() => {});\n    expect(reservation.status).toBe(201);\n  }\n  checkReservation();\n});",
        "partA": {
          "ask": "What Tests summary line does Jest report? Give the line beginning with Tests:, including the counts.",
          "accepted": [
            "Tests: 1 passed, 1 total"
          ]
        },
        "partB": {
          "ask": "What is the purpose of `expect.assertions(1)` in a test?",
          "options": [
            "It checks that one promise settled during the test.",
            "It checks that one mock was called during the test.",
            "It checks that one assertion ran during the test.",
            "It checks one timer expired during the test."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-uploads-l1-s3-q16",
        "topicId": "ne-uploads",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport multer from 'multer';\nconst app = express();\nconst upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 3 } });\napp.post('/sketches', upload.single('sketch'), (req, res) => res.send('stored'));\napp.use((err, req, res, next) => {\n  console.log(err.code);\n  res.sendStatus(413);\n});\nconst server = app.listen(0);\ntry {\n  const form = new FormData();\n  form.append('sketch', new Blob(['abcde']), 'sketch.txt');\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/sketches', {\n    method: 'POST', body: form\n  });\n  await reply.text();\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "LIMIT_FILE_SIZE"
          ]
        },
        "partB": {
          "ask": "Where does `multer.memoryStorage()` keep an uploaded file?",
          "options": [
            "In a temporary file created inside the upload folder.",
            "In a buffer attached to the parsed file object.",
            "In a text field attached to the parsed request body.",
            "In a cache entry created inside the response headers."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-req-res-l1-s3-q17",
        "topicId": "ne-req-res",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/plants', (req, res) => {\n  res.json({ pot: 1 });\n  try {\n    res.json({ pot: 2 });\n  } catch (fault) {\n    console.log(fault.code);\n  }\n});\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/plants');\n  console.log(await reply.text());\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "ERR_HTTP_HEADERS_SENT\n{\"pot\":1}"
          ]
        },
        "partB": {
          "ask": "What does the boolean property `res.headersSent` indicate?",
          "options": [
            "Whether the response headers have already been sent to the client.",
            "Whether the response body has been parsed by the client.",
            "Whether the request headers have been checked by a parser.",
            "Whether the request body has been stored by the server."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-cors-l1-s3-q18",
        "topicId": "ne-cors",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport cors from 'cors';\nconst app = express();\napp.use(cors());\napp.get('/lanterns', (req, res) => res.send('lit'));\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/lanterns');\n  console.log(reply.headers.get('access-control-allow-origin'));\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "*"
          ]
        },
        "partB": {
          "ask": "Which component enforces CORS restrictions for a web page?",
          "options": [
            "The server compares request cookies with its session records.",
            "The router compares request paths with its registered routes.",
            "The resolver compares host names with its cached addresses.",
            "The browser compares response headers with its cross-origin policy."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-body-static-l1-s3-q19",
        "topicId": "ne-body-static",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport { mkdtempSync, writeFileSync, rmSync } from 'node:fs';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nconst folder = mkdtempSync(join(tmpdir(), 'theater-'));\nwriteFileSync(join(folder, 'program.txt'), 'curtain at dusk');\nconst app = express();\napp.use(express.static(folder));\nconst server = app.listen(0);\ntry {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const program = await fetch(base + '/program.txt');\n  console.log(program.status, await program.text());\n  const poster = await fetch(base + '/poster.txt');\n  await poster.text();\n  console.log(poster.status);\n} finally {\n  server.close();\n  rmSync(folder, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "200 curtain at dusk\n404"
          ]
        },
        "partB": {
          "ask": "What does the root argument to `express.static` specify?",
          "options": [
            "The URL prefix used to register matching application routes.",
            "The directory used to resolve requested static file paths.",
            "The MIME type used to label the static file responses.",
            "The host name used to build requested static file addresses."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-runtime-event-loop-l1-s3-q20",
        "topicId": "ne-runtime-event-loop",
        "set": 3,
        "environment": "node",
        "code": "import { setTimeout } from 'node:timers/promises';\nasync function polish() {\n  console.log('silver soaking');\n  await setTimeout(0);\n  console.log('silver polished');\n}\nconst finished = polish();\nconsole.log('counter wiped');\nawait finished;",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "silver soaking\ncounter wiped\nsilver polished"
          ]
        },
        "partB": {
          "ask": "What value does calling an async function produce?",
          "options": [
            "A callback representing its next scheduled execution step.",
            "An iterator representing its sequence of yielded values.",
            "A promise representing its eventual result or failure.",
            "A thread representing separate JavaScript execution."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-middleware-l1-s3-q21",
        "topicId": "ne-middleware",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.use((req, res, next) => {\n  req.steps = ['entrance'];\n  next();\n});\nfunction inspect(req, res, next) {\n  req.steps.push('inspection');\n  next();\n}\napp.get('/workshop', inspect, (req, res) => {\n  req.steps.push('bench');\n  res.send(req.steps.join(' > '));\n});\nconst server = app.listen(0);\ntry {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/workshop');\n  console.log(await reply.text());\n} finally {\n  server.close();\n}",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "entrance > inspection > bench"
          ]
        },
        "partB": {
          "ask": "What scope does middleware passed to `app.get` have?",
          "options": [
            "It participates in requests matching that GET route.",
            "It handles requests matching that URL path on POST.",
            "It participates in requests matching sibling GET routes.",
            "It participates in requests matching static file routes."
          ],
          "correct": 0
        }
      }
  ],
};
