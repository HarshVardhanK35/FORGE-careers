// Node.js and Express, level 2 (intermediate): 3 sets of 18 questions, two ideas in each snippet (one file of Node code per question, run with Node 22 and Express 5; the Jest questions are run with Jest).
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const NODE_EXPRESS_LEVEL_2: QuestionBank = {
  skillId: "node-express",
  level: 2,
  questions: [
      {
        "id": "ne-runtime-event-loop-l2-s1-q01",
        "topicId": "ne-runtime-event-loop",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS\nconst fs = require('node:fs');\nconsole.log('archive opens');\nsetTimeout(() => {\n  console.log('archive timer');\n  fs.readFile(__filename, () => {\n    console.log('archive read');\n    setTimeout(() => console.log('archive later'), 0);\n    setImmediate(() => console.log('archive check'));\n    Promise.resolve().then(() => console.log('archive microtask'));\n  });\n}, 0);\nPromise.resolve().then(() => console.log('archive promise'));\nprocess.nextTick(() => console.log('archive tick'));\nconsole.log('archive ready');",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "archive opens\narchive ready\narchive tick\narchive promise\narchive timer\narchive read\narchive microtask\narchive check\narchive later"
          ]
        },
        "partB": {
          "ask": "What does calling `unref()` on a timer change?",
          "options": [
            "It moves the timer callback into the promise microtask queue.",
            "It cancels the timer callback while keeping its handle reusable.",
            "It lets the process exit if no other work keeps it alive.",
            "It runs the timer callback in a separate worker thread."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the archive output is ordered, including the work scheduled inside `fs.readFile`.",
          "keyPoints": [
            "Synchronous logs finish before queued callbacks.",
            "`process.nextTick` runs before promise reactions at this CommonJS boundary.",
            "The first timer starts `fs.readFile`, so its log precedes the read callback.",
            "Inside the read callback, the promise reaction precedes `setImmediate`, which precedes the zero delay timer."
          ],
          "modelAnswer": "The synchronous logs print first, followed by `process.nextTick` and the top level promise reaction. The first timer prints and starts `fs.readFile`. When the read callback runs, it prints and schedules three callbacks. Its promise reaction runs first, then `setImmediate`, then the zero delay timer."
        }
      },
      {
        "id": "ne-modules-l2-s1-q02",
        "topicId": "ne-modules",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { pathToFileURL } = require('node:url');\n(async () => {\n  const cabin = fs.mkdtempSync(path.join(os.tmpdir(), 'cabin-'));\n  try {\n    const shelf = path.join(cabin, 'shelf.cjs');\n    fs.writeFileSync(shelf, \"console.log('shelf loaded'); module.exports = { count: 2 };\");\n    const first = require(shelf);\n    first.count += 3;\n    const second = require(shelf);\n    console.log(first === second, second.count);\n    const lantern = path.join(cabin, 'lantern.mjs');\n    fs.writeFileSync(lantern, \"export const shade = 'amber'; export default 'lit';\");\n    const light = await import(pathToFileURL(lantern).href);\n    console.log(light.shade, light.default);\n  } finally {\n    fs.rmSync(cabin, { recursive: true, force: true });\n  }\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "shelf loaded\ntrue 5\namber lit"
          ]
        },
        "partB": {
          "ask": "What does a CommonJS module receive in `__dirname`?",
          "options": [
            "The full path of the directory that contains that module.",
            "The absolute path of the directory that launched the process.",
            "The absolute path of the package entry file for that module.",
            "The absolute path of the runtime executable for that process."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-npm-scripts-l2-s1-q03",
        "topicId": "ne-npm-scripts",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execSync } = require('node:child_process');\nconst bakery = fs.mkdtempSync(path.join(os.tmpdir(), 'bakery-'));\ntry {\n  fs.writeFileSync(path.join(bakery, 'prepare.cjs'), \"console.log('mix');\");\n  fs.writeFileSync(path.join(bakery, 'bake.cjs'), \"console.log('bake', process.env.OVEN_MODE);\");\n  fs.writeFileSync(path.join(bakery, 'finish.cjs'), \"console.log('cool');\");\n  const scripts = { prebuild: 'node prepare.cjs', build: 'node bake.cjs', postbuild: 'node finish.cjs' };\n  fs.writeFileSync(path.join(bakery, 'package.json'), JSON.stringify({ scripts }));\n  const transcript = execSync('npm run build --silent', {\n    cwd: bakery, encoding: 'utf8',\n    env: { ...process.env, OVEN_MODE: 'gentle', npm_config_ignore_scripts: 'false' }\n  });\n  console.log(transcript.trim());\n} finally {\n  fs.rmSync(bakery, { recursive: true, force: true });\n}",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "mix\nbake gentle\ncool"
          ]
        },
        "partB": {
          "ask": "How does `npm ci` use a package lockfile?",
          "options": [
            "It rewrites locked versions to the newest compatible dependency releases.",
            "It installs production dependencies and removes the development dependency entries.",
            "It adds missing dependency declarations from packages in the local cache.",
            "It installs locked versions and rejects inconsistent package dependency declarations."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-env-config-l2-s1-q04",
        "topicId": "ne-env-config",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS\nconst process = require('node:process');\nprocess.env.TRAM_STOPS = '8';\nprocess.env.TRAM_EXPRESS = 'false';\nconst stops = process.env.TRAM_STOPS;\nconst expressRide = process.env.TRAM_EXPRESS;\nconsole.log(typeof stops, stops + 1, Number(stops) + 1);\nconsole.log(Boolean(expressRide), expressRide === 'true');",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "string 81 9\ntrue false"
          ]
        },
        "partB": {
          "ask": "Why validate configuration before starting a tram service?",
          "options": [
            "To merge missing settings into the operating system environment store.",
            "To report invalid settings before the service begins accepting traffic.",
            "To conceal secret settings from child processes created by the service.",
            "To refresh loaded settings when the deployment configuration file changes."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-fs-path-streams-l2-s1-q05",
        "topicId": "ne-fs-path-streams",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS\nconst path = require('node:path');\nconst parcel = path.join('depot', 'returns', '..', 'labels', 'stamp.txt');\nconst label = 'café';\nconst bytes = Buffer.from(label, 'utf8');\nconsole.log(path.basename(parcel), path.extname(parcel));\nconsole.log(label.length, bytes.length);\nconsole.log(bytes.toString('utf8') === label);",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "stamp.txt .txt\n4 5\ntrue"
          ]
        },
        "partB": {
          "ask": "What does backpressure help a file pipeline manage?",
          "options": [
            "The rate of production when a destination consumes chunks slowly.",
            "The chosen text encoding when a destination receives binary chunks.",
            "The order of filenames when a directory contains several input files.",
            "The ownership of files when a destination opens a replacement handle."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-async-errors-l2-s1-q06",
        "topicId": "ne-async-errors",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS\nconst process = require('node:process');\n(async () => {\n  try {\n    await Promise.reject(new Error('seat missing'));\n  } catch (error) {\n    console.log('caught', error.message);\n  }\n  const reported = new Promise(resolve => {\n    process.once('unhandledRejection', error => {\n      console.log('unhandled', error.message);\n      resolve();\n    });\n  });\n  try { Promise.reject(new Error('aisle blocked')); }\n  catch { console.log('local catch'); }\n  await reported;\n  let finishBalcony;\n  const balcony = new Promise(resolve => { finishBalcony = resolve; });\n  const lobby = new Promise(resolve => setTimeout(() => {\n    console.log('finished lobby');\n    resolve('lobby');\n    setTimeout(() => { console.log('finished balcony'); finishBalcony('balcony'); }, 0);\n  }, 0));\n  console.log((await Promise.all([balcony, lobby])).join(','));\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "caught seat missing\nunhandled aisle blocked\nfinished lobby\nfinished balcony\nbalcony,lobby"
          ]
        },
        "partB": {
          "ask": "What does `Promise.allSettled` provide to its caller?",
          "options": [
            "A result containing the value from the earliest fulfilled input promise.",
            "A result containing fulfilled values with rejected input promises omitted.",
            "A result describing fulfillment or rejection for the input promises.",
            "A result describing cancelled inputs after the first rejected promise."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step which handler reports the seat and aisle failures, then explain the final result order.",
          "keyPoints": [
            "The awaited rejection reaches the surrounding `catch`.",
            "The unawaited rejected promise reaches `unhandledRejection` instead of the local `catch`.",
            "The lobby timer schedules the balcony timer after printing and resolving.",
            "`Promise.all` returns values in input order."
          ],
          "modelAnswer": "Awaiting the seat rejection throws into the surrounding `catch`. The aisle promise is created without awaiting it, so the local `catch` does not run and `unhandledRejection` reports it. The lobby timer prints and resolves before scheduling the balcony timer. `Promise.all` still returns balcony before lobby because that is their input order."
        }
      },
      {
        "id": "ne-events-l2-s1-q07",
        "topicId": "ne-events",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS\nconst { EventEmitter } = require('node:events');\nconst bell = new EventEmitter();\nbell.on('ring', tone => console.log('keeper', tone));\nbell.once('ring', tone => console.log('visitor', tone));\nconsole.log('first', bell.emit('ring', 'low'));\nconsole.log('second', bell.emit('ring', 'high'));\nconsole.log('quiet', bell.emit('silence'));\ntry { bell.emit('error', new Error('cracked')); }\ncatch (error) { console.log('caught', error.message); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "keeper low\nvisitor low\nfirst true\nkeeper high\nsecond true\nquiet false\ncaught cracked"
          ]
        },
        "partB": {
          "ask": "How does `removeListener` identify a listener to remove?",
          "options": [
            "It matches an event name and the source text of a callback body.",
            "It matches an event name together with the registered callback reference.",
            "It matches a callback return value and the latest emitted arguments.",
            "It matches a callback parameter count and the emitter constructor name."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-workers-cluster-l2-s1-q08",
        "topicId": "ne-workers-cluster",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS\nconst { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');\nif (isMainThread) {\n  console.log('kiln begins');\n  const furnace = new Worker(__filename, { workerData: 7 });\n  furnace.on('message', heat => console.log('kiln result', heat));\n  console.log('kiln taking orders');\n} else {\n  parentPort.postMessage(workerData * 2);\n}",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "kiln begins\nkiln taking orders\nkiln result 14"
          ]
        },
        "partB": {
          "ask": "How do worker threads differ from cluster workers?",
          "options": [
            "Worker threads use separate processes; cluster workers use one shared heap.",
            "Worker threads share JavaScript objects; cluster workers share callback queues.",
            "Worker threads run network handlers; cluster workers run filesystem handlers.",
            "Worker threads share a single process; cluster workers use separate processes."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-app-routing-l2-s1-q09",
        "topicId": "ne-app-routing",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport express from 'express';\nconst market = express();\nmarket.get('/items/:id', (req, res) => res.send('stall ' + req.params.id + ' ' + req.query.section));\nmarket.get('/items/new', (req, res) => res.send('new stall'));\nconst server = market.listen(0);\nconst port = server.address().port;\ntry {\n  for (const route of ['/items/new?section=fruit', '/items/42?section=herbs']) {\n    const reply = await fetch('http://127.0.0.1:' + port + route);\n    console.log(reply.status, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "200 stall new fruit\n200 stall 42 herbs"
          ]
        },
        "partB": {
          "ask": "What does `next('route')` do inside a route callback?",
          "options": [
            "It repeats the current route with query parameters removed from the URL.",
            "It switches to error middleware using the current response status code.",
            "It skips remaining callbacks of the current route and continues matching.",
            "It restarts application middleware using the current request method and URL."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-req-res-l2-s1-q10",
        "topicId": "ne-req-res",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport express from 'express';\nconst florist = express();\nflorist.post('/bouquet', (req, res) => {\n  res.status(201).json({ ribbon: req.get('x-RIBBON') });\n});\nconst server = florist.listen(0);\nconst port = server.address().port;\ntry {\n  const reply = await fetch('http://127.0.0.1:' + port + '/bouquet', {\n    method: 'POST', headers: { 'X-Ribbon': 'blue' }\n  });\n  console.log(reply.status, reply.headers.get('content-type'));\n  console.log(JSON.stringify(await reply.json()));\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "201 application/json; charset=utf-8\n{\"ribbon\":\"blue\"}"
          ]
        },
        "partB": {
          "ask": "What is `res.locals` intended to hold?",
          "options": [
            "Values available while handling the current request and rendering its views.",
            "Values persisted across requests from a client with the same session cookie.",
            "Values shared between application instances that use the same listening port.",
            "Values written to the process environment before response headers are sent."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-middleware-l2-s1-q11",
        "topicId": "ne-middleware",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport express from 'express';\nconst ticketDesk = express();\nticketDesk.use((req, res, next) => {\n  console.log('desk', req.path);\n  if (req.path === '/hold') return;\n  next();\n});\nticketDesk.use((req, res, next) => { console.log('stamp'); next(); });\nticketDesk.get('/receipt', (req, res) => { console.log('receipt'); res.send('issued'); });\nconst server = ticketDesk.listen(0);\nconst port = server.address().port;\ntry {\n  const receipt = await fetch('http://127.0.0.1:' + port + '/receipt');\n  console.log('client', await receipt.text());\n  try {\n    await fetch('http://127.0.0.1:' + port + '/hold', { signal: AbortSignal.timeout(150) });\n  } catch (error) { console.log('client', error.name); }\n} finally { server.close(); server.closeAllConnections(); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "desk /receipt\nstamp\nreceipt\nclient issued\ndesk /hold\nclient TimeoutError"
          ]
        },
        "partB": {
          "ask": "Why place request timing middleware near the start of a stack?",
          "options": [
            "To calculate response sizes from route definitions before handlers execute.",
            "To measure elapsed work across the middleware and handlers that follow it.",
            "To reorder route handlers using their measured response completion times.",
            "To convert callback middleware into promise functions before routes execute."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step why the receipt request completes and the hold request ends with a client error.",
          "keyPoints": [
            "`next` passes the receipt request to the second middleware and route.",
            "The route sends the body before the client prints it.",
            "The hold branch returns without `next` or a response.",
            "`AbortSignal.timeout` aborts the waiting fetch with `TimeoutError`."
          ],
          "modelAnswer": "For the receipt request, the first middleware prints and calls `next`, then the second middleware does the same. The route prints and sends the response, so the client can print its body. For the hold request, the first middleware prints and returns without calling `next` or sending a response. The client waits until `AbortSignal.timeout` aborts the fetch, producing `TimeoutError`."
        }
      },
      {
        "id": "ne-routers-structure-l2-s1-q12",
        "topicId": "ne-routers-structure",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport express from 'express';\nconst guild = express();\nconst board = express.Router();\nboard.use((req, res, next) => { console.log('board', req.path); next(); });\nboard.get('/', (req, res) => res.send('vacancies'));\nguild.use('/jobs', board);\nguild.use((req, res) => res.status(404).send('missing'));\nconst server = guild.listen(0);\nconst port = server.address().port;\ntry {\n  for (const route of ['/jobs', '/jobs/', '/jobs/closed', '/jobshop']) {\n    const reply = await fetch('http://127.0.0.1:' + port + route);\n    console.log(route, reply.status, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "board /\n/jobs 200 vacancies\nboard /\n/jobs/ 200 vacancies\nboard /closed\n/jobs/closed 404 missing\n/jobshop 404 missing"
          ]
        },
        "partB": {
          "ask": "What does the `mergeParams` option of `express.Router` enable?",
          "options": [
            "It combines query parameters from the parent router with child route parameters.",
            "It combines JSON properties from the parent body parser with child route parameters.",
            "It combines response locals from the parent application with child route parameters.",
            "It exposes parameters from parent route matches within the child router request parameters."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-body-static-l2-s1-q13",
        "topicId": "ne-body-static",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport express from 'express';\nconst cafe = express();\ncafe.use(express.json());\ncafe.use(express.urlencoded({ extended: false }));\ncafe.post('/order', (req, res) => {\n  res.send(req.body === undefined ? 'unparsed' : typeof req.body.cups + ' ' + req.body.cups);\n});\nconst server = cafe.listen(0);\nconst port = server.address().port;\ntry {\n  for (const [kind, body] of [\n    ['application/json', '{\"cups\":3}'],\n    ['text/plain', '{\"cups\":3}'],\n    ['application/x-www-form-urlencoded', 'cups=3']\n  ]) {\n    const reply = await fetch('http://127.0.0.1:' + port + '/order', {\n      method: 'POST', headers: { 'Content-Type': kind }, body\n    });\n    console.log(await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "number 3\nunparsed\nstring 3"
          ]
        },
        "partB": {
          "ask": "What does the `limit` option of `express.json` control?",
          "options": [
            "The maximum request body size accepted by the JSON parser.",
            "The maximum number of object properties accepted in parsed JSON.",
            "The maximum nesting depth accepted inside a parsed JSON document.",
            "The maximum response body size sent after parsing a JSON request."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-error-middleware-l2-s1-q14",
        "topicId": "ne-error-middleware",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport express from 'express';\nconst repairShop = express();\nrepairShop.get('/wheel', () => { throw new Error('bent'); });\nrepairShop.get('/chain', async () => {\n  await Promise.resolve();\n  throw new Error('snapped');\n});\nrepairShop.use((error, req, res, next) => {\n  res.status(503).send('repair:' + error.message);\n});\nconst server = repairShop.listen(0);\nconst port = server.address().port;\ntry {\n  for (const route of ['/wheel', '/chain']) {\n    const reply = await fetch('http://127.0.0.1:' + port + route);\n    console.log(reply.status, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "503 repair:bent\n503 repair:snapped"
          ]
        },
        "partB": {
          "ask": "Why check `res.headersSent` inside custom error middleware?",
          "options": [
            "To replace status codes before incoming headers are processed by a parser.",
            "To discard cached incoming request headers before another route callback is selected.",
            "To delegate errors when the outgoing response headers have already been sent.",
            "To rerun response middleware after the client acknowledges the first chunk."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the wheel and chain failures reach the error handler and produce their responses.",
          "keyPoints": [
            "Express catches the synchronous throw from the wheel route.",
            "The chain route returns a promise that rejects after its await.",
            "Express 5 forwards the rejected route promise to error middleware.",
            "The four parameter error handler sends status 503 with the error message."
          ],
          "modelAnswer": "The wheel route throws while Express is invoking its handler, so Express passes that error to the error middleware. The chain route returns a promise and later throws after its await, rejecting that promise. Express 5 forwards that rejection to the error middleware as well. For either request, the four parameter handler sets status 503 and sends a body built from the error message."
        }
      },
      {
        "id": "ne-zod-validation-l2-s1-q15",
        "topicId": "ne-zod-validation",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport { z } from 'zod';\nconst seedPacket = z.object({\n  label: z.string(),\n  count: z.number().int().positive().default(6)\n});\nconst acceptedPacket = seedPacket.safeParse({ label: 'basil' });\nif (acceptedPacket.success) console.log(acceptedPacket.success, JSON.stringify(acceptedPacket.data));\nconst rejectedPacket = seedPacket.safeParse({ label: 'mint', count: '2' });\nif (!rejectedPacket.success) {\n  console.log(rejectedPacket.success, rejectedPacket.error.issues[0].path.join('.'));\n}",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "true {\"label\":\"basil\",\"count\":6}\nfalse count"
          ]
        },
        "partB": {
          "ask": "What does `z.coerce.number()` do before number validation?",
          "options": [
            "It converts a parsed number back to the original input string.",
            "It replaces a missing number with a generated integer value.",
            "It rounds a fractional input value to the nearest integer.",
            "It applies numeric conversion to the input before checking its value."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-cors-l2-s1-q16",
        "topicId": "ne-cors",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport express from 'express';\nimport cors from 'cors';\nconst gallery = express();\ngallery.get('/public-frame', cors(), (req, res) => res.send('frame'));\ngallery.get('/private-frame', cors({ origin: ['https://studio.example'] }), (req, res) => res.send('frame'));\nconst server = gallery.listen(0);\nconst port = server.address().port;\ntry {\n  for (const [route, origin] of [\n    ['/public-frame', 'https://visitor.example'],\n    ['/private-frame', 'https://studio.example'],\n    ['/private-frame', 'https://visitor.example']\n  ]) {\n    const reply = await fetch('http://127.0.0.1:' + port + route, { headers: { Origin: origin } });\n    const allowOrigin = reply.headers.get('access-control-allow-origin') ?? undefined;\n    console.log(allowOrigin);\n    await reply.text();\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "*\nhttps://studio.example\nundefined"
          ]
        },
        "partB": {
          "ask": "What is a browser CORS preflight request used for?",
          "options": [
            "It sends a duplicate request body to check whether a response is cached.",
            "It checks permission for a cross origin method and custom request headers.",
            "It signs request bodies to prove a cross origin caller is trusted.",
            "It negotiates an encrypted connection before cross origin cookies are sent."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-helmet-ratelimit-l2-s1-q17",
        "topicId": "ne-helmet-ratelimit",
        "set": 1,
        "environment": "node",
        "code": "// ES module\nimport express from 'express';\nimport helmet from 'helmet';\nimport { rateLimit } from 'express-rate-limit';\nconst rink = express();\nrink.use(helmet());\nrink.use(rateLimit({ windowMs: 60000, limit: 2 }));\nrink.get('/skates', (req, res) => res.send('pair ready'));\nconst server = rink.listen(0);\nconst port = server.address().port;\ntry {\n  for (let attempt = 0; attempt < 4; attempt++) {\n    const reply = await fetch('http://127.0.0.1:' + port + '/skates');\n    if (attempt === 0) {\n      console.log(reply.headers.has('x-powered-by'), reply.headers.get('x-content-type-options'));\n    }\n    console.log(reply.status);\n    await reply.text();\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "false nosniff\n200\n200\n429\n429"
          ]
        },
        "partB": {
          "ask": "Why use a shared rate limit store across server processes?",
          "options": [
            "To distribute security headers using the same configuration as the counters.",
            "To assign a distinct listening port to requests with matching counter keys.",
            "To coordinate counters for requests handled by different server processes.",
            "To persist response bodies for requests rejected by different server processes."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-testing-api-l2-s1-q18",
        "topicId": "ne-testing-api",
        "set": 1,
        "environment": "node",
        "code": "// CommonJS Jest test file\nconst express = require('express');\nconst request = require('supertest');\nconst observatory = express();\nobservatory.get('/lens', (req, res) => res.json({ aperture: 4 }));\nlet server;\nlet port;\nbeforeAll(() => {\n  server = observatory.listen(0);\n  port = server.address().port;\n});\nafterAll(done => { server.close(done); });\ntest('lens reference', () => {\n  expect({ aperture: 4 }).toBe({ aperture: 4 });\n});\ntest('lens structure', () => {\n  expect({ aperture: 4 }).toEqual({ aperture: 4 });\n});\ntest('missing eyepiece', async () => {\n  await request(server).get('/eyepiece').expect(200);\n});\ntest('lens endpoint', async () => {\n  const reply = await fetch('http://127.0.0.1:' + port + '/lens');\n  expect(await reply.json()).toEqual({ aperture: 4 });\n});",
        "partA": {
          "ask": "What is the exact Tests: summary line from Jest? Give that one line, including failed, passed, and total counts.",
          "accepted": [
            "Tests: 2 failed, 2 passed, 4 total"
          ]
        },
        "partB": {
          "ask": "Why return or await a request promise in a Jest test?",
          "options": [
            "So Jest waits for the request assertions before finishing the test.",
            "So Jest reuses the response body as the input to the next test.",
            "So Jest assigns the request a separate worker process for the test.",
            "So Jest converts an HTTP failure into a skipped assertion for the test."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-runtime-event-loop-l2-s2-q01",
        "topicId": "ne-runtime-event-loop",
        "set": 2,
        "environment": "node",
        "code": "// Run as .cjs\nconst fs = require('node:fs');\nsetTimeout(() => {\n  console.log('waiting timer');\n  fs.readFile(__filename, () => {\n    setTimeout(() => console.log('file timer'), 0);\n    setImmediate(() => console.log('file immediate'));\n    Promise.resolve().then(() => console.log('file promise'));\n  });\n}, 0);\nlet shelfCount = 0;\nfor (let slot = 0; slot < 30000000; slot++) shelfCount++;\nconsole.log('counted', shelfCount);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "counted 30000000\nwaiting timer\nfile promise\nfile immediate\nfile timer"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the poll phase in the Node event loop?",
          "options": [
            "It collects the settled promises for processing in the timer queue.",
            "It compiles the imported modules before scheduled callbacks can run.",
            "It manages the pending callbacks for completed input and output work.",
            "It moves synchronous loops into worker threads for later execution."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-modules-l2-s2-q02",
        "topicId": "ne-modules",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport { mkdtempSync, writeFileSync, rmSync } from 'node:fs';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nimport { pathToFileURL } from 'node:url';\nconst folder = mkdtempSync(join(tmpdir(), 'ticket-'));\ntry {\n  const file = join(folder, 'prices.mjs');\n  writeFileSync(file, 'export const fare = 8; export default { fare: 13 };');\n  const ticket = await import(pathToFileURL(file).href);\n  console.log(ticket.fare, ticket.default.fare);\n  console.log(typeof __dirname, typeof import.meta.dirname);\n} finally { rmSync(folder, { recursive: true, force: true }); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "8 13\nundefined string"
          ]
        },
        "partB": {
          "ask": "How does Node treat the cache for an ES module imported twice using the same resolved URL?",
          "options": [
            "It reuses the loaded module without evaluating its module body again.",
            "It shares the namespace but repeats evaluation when import is awaited.",
            "It reloads the module body while retaining the previous namespace object.",
            "It caches the source text but creates a fresh set of exported bindings."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how `ticket` is loaded and how the two output lines are produced.",
          "keyPoints": [
            "`import()` resolves to a module namespace.",
            "`ticket.fare` is the named export; `ticket.default.fare` reads the default object.",
            "`__dirname` has no binding in this ES module.",
            "`import.meta.dirname` is a directory string for this local module."
          ],
          "modelAnswer": "`import()` loads the temporary module and returns its namespace as `ticket`. The named `fare` export is 8, while the object under `ticket.default` has a `fare` of 13. In this ES module, `typeof __dirname` produces undefined because there is no such binding. For a local file on Node 22, `import.meta.dirname` is a string."
        }
      },
      {
        "id": "ne-npm-scripts-l2-s2-q03",
        "topicId": "ne-npm-scripts",
        "set": 2,
        "environment": "node",
        "code": "// Run as .cjs\nconst { mkdtempSync, writeFileSync, rmSync } = require('node:fs');\nconst { tmpdir } = require('node:os');\nconst { join } = require('node:path');\nconst { execSync } = require('node:child_process');\nconst folder = mkdtempSync(join(tmpdir(), 'bakery-'));\nconst quote = value => '\"' + value + '\"';\ntry {\n  const manifest = { scripts: { bake: 'node order.cjs' } };\n  writeFileSync(join(folder, 'package.json'), JSON.stringify(manifest));\n  writeFileSync(join(folder, 'order.cjs'), 'console.log(process.env.OVEN_MODE)');\n  writeFileSync(join(folder, 'check.js'), 'console.log(typeof require)');\n  const env = { ...process.env, OVEN_MODE: 'steam', npm_config_cache: join(folder, 'npm-cache'), npm_config_update_notifier: 'false' };\n  const settings = { cwd: folder, encoding: 'utf8', env };\n  console.log(execSync('npm run --silent bake', settings).trim());\n  console.log(execSync(quote(process.execPath) + ' check.js', settings).trim());\n  manifest.type = 'module';\n  writeFileSync(join(folder, 'package.json'), JSON.stringify(manifest));\n  console.log(execSync(quote(process.execPath) + ' check.js', settings).trim());\n} finally { rmSync(folder, { recursive: true, force: true }); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "steam\nfunction\nundefined"
          ]
        },
        "partB": {
          "ask": "What does the scripts section of a package manifest describe?",
          "options": [
            "A list of module aliases resolved when application source files load.",
            "A set of dependency versions selected when package archives download.",
            "A table of environment values restored when child processes finish.",
            "A set of named shell commands invoked through the package manager."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-env-config-l2-s2-q04",
        "topicId": "ne-env-config",
        "set": 2,
        "environment": "node",
        "code": "// Run as .cjs\nprocess.env.MUSEUM_PREVIEW = 'false';\ndelete process.env.MUSEUM_WING;\nconst preview = process.env.MUSEUM_PREVIEW;\nconsole.log(Boolean(preview), preview === 'true');\nconsole.log(`wing=${process.env.MUSEUM_WING}`);\nconsole.log('wing=' + (process.env.MUSEUM_WING ?? 'east'));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "true false\nwing=undefined\nwing=east"
          ]
        },
        "partB": {
          "ask": "What is a useful role of validating configuration when a service starts?",
          "options": [
            "It turns environment values into shared state across machines.",
            "It catches missing settings before dependent application work begins.",
            "It encrypts process environment values before application code reads.",
            "It reloads process environment values when deployment settings change."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-async-errors-l2-s2-q05",
        "topicId": "ne-async-errors",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nconst parcelDone = [];\nlet finishLarge;\nconst largeParcel = new Promise(resolve => { finishLarge = resolve; });\nconst smallParcel = new Promise(resolve => {\n  setTimeout(() => {\n    parcelDone.push('small');\n    resolve('S');\n    setTimeout(() => {\n      parcelDone.push('large');\n      finishLarge('L');\n    }, 0);\n  }, 0);\n});\nconst parcels = await Promise.all([largeParcel, smallParcel]);\nconsole.log(parcelDone.join(','));\nconsole.log(parcels.join(','));\nprocess.once('uncaughtException', error => console.log('handler', error.message));\ntry {\n  setTimeout(() => { throw new Error('label torn'); }, 0);\n} catch (error) { console.log('caught', error.message); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "small,large\nL,S\nhandler label torn"
          ]
        },
        "partB": {
          "ask": "What does a `Promise` represent in an asynchronous operation?",
          "options": [
            "It represents a retry policy that restarts operations after rejection.",
            "It represents a worker thread that executes a supplied callback in parallel.",
            "It represents a queue whose callbacks run before pending synchronous work.",
            "It represents an eventual completion or failure and its associated value."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-app-routing-l2-s2-q06",
        "topicId": "ne-app-routing",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nconst app = express();\napp.get('/seeds/:packet', (req, res) => res.send(req.params.packet + ':' + req.query.size));\napp.use((req, res) => res.status(404).send('seed shelf missing'));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  for (const path of ['/seeds/pea?size=large', '/tools']) {\n    const reply = await fetch(base + path);\n    console.log(reply.status, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200 pea:large\n404 seed shelf missing"
          ]
        },
        "partB": {
          "ask": "What does `app.route` provide for a resource path?",
          "options": [
            "It groups handlers for different HTTP methods under a shared route path.",
            "It groups middleware errors under a shared response serialization rule.",
            "It groups response formats chosen from a request content type header.",
            "It groups child application settings under a distinct server connection."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-req-res-l2-s2-q07",
        "topicId": "ne-req-res",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nconst app = express();\napp.post('/repair', (req, res) => {\n  res.send(req.get('x-BENCH') + ':' + typeof req.body);\n});\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  const reply = await fetch(base + '/repair', {\n    method: 'POST', headers: { 'X-Bench': 'north', 'Content-Type': 'application/json' },\n    body: JSON.stringify({ tool: 'drill' })\n  });\n  console.log(reply.status, await reply.text());\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200 north:undefined"
          ]
        },
        "partB": {
          "ask": "What is the purpose of `res.locals` in Express?",
          "options": [
            "It stores settings shared by requests handled by a router instance.",
            "It stores parsed cookies submitted with the current request headers.",
            "It holds values available during the current request and response.",
            "It holds route parameters inherited from a parent application mount."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how `req.get` and `req.body` produce the response.",
          "keyPoints": [
            "`fetch` sends a JSON body and the `X-Bench` header.",
            "`req.get` matches header names without regard to case.",
            "No `express.json` middleware parses the body.",
            "`req.body` is undefined, so its type is the text undefined."
          ],
          "modelAnswer": "`fetch` sends the `X-Bench` header with the value north and a JSON body. The spelling used by `req.get` still matches the header because header names are case insensitive. The app has no `express.json` middleware, so Express 5 leaves `req.body` undefined. The route joins north with the result of `typeof req.body` and sends a response with status 200."
        }
      },
      {
        "id": "ne-middleware-l2-s2-q08",
        "topicId": "ne-middleware",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nconst app = express();\napp.use('/queue', (req, res, next) => { req.queueLane = 'blue'; });\napp.use('/entry', (req, res, next) => { req.entryLane = 'green'; next(); });\napp.get('/queue', (req, res) => res.send(req.queueLane));\napp.get('/entry', (req, res) => res.send(req.entryLane));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  try {\n    await fetch(base + '/queue', { signal: AbortSignal.timeout(150) });\n  } catch (error) { console.log(error.name); }\n  const reply = await fetch(base + '/entry');\n  console.log(await reply.text());\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "TimeoutError\ngreen"
          ]
        },
        "partB": {
          "ask": "What does calling `next` with the string route mean in route middleware?",
          "options": [
            "It resumes matching at the first middleware registered on the application.",
            "It skips remaining handlers on that route and continues route matching.",
            "It sends the next matching route pathname as a redirect to the client.",
            "It forwards the request to a child router using its current mounted path."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-routers-structure-l2-s2-q09",
        "topicId": "ne-routers-structure",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nconst app = express();\nconst exhibit = express.Router();\nlet visits = 0;\nexhibit.use((req, res, next) => { visits++; next(); });\nexhibit.get('/labels/:label', (req, res) => res.send(JSON.stringify(req.params)));\napp.use('/halls/:hall', exhibit);\napp.get('/courtyard', (req, res) => res.send(String(visits)));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  const first = await fetch(base + '/halls/bronze/labels/vase');\n  console.log(await first.text());\n  const second = await fetch(base + '/courtyard');\n  console.log(await second.text());\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "{\"label\":\"vase\"}\n1"
          ]
        },
        "partB": {
          "ask": "What is the purpose of `req.baseUrl` inside mounted router middleware?",
          "options": [
            "It exposes the matched mount path through which the router was reached.",
            "It exposes the route pattern selected for the final response handler.",
            "It exposes the original query string attached to the incoming request.",
            "It exposes the server origin inferred from the incoming host header."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-body-static-l2-s2-q10",
        "topicId": "ne-body-static",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nconst app = express();\napp.use(express.urlencoded({ extended: false }));\napp.use(express.json());\napp.post('/bouquets', (req, res) => res.send(typeof req.body.stems + ':' + req.body.stems));\napp.use((error, req, res, next) => res.sendStatus(error.status || 500));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  const form = await fetch(base + '/bouquets', {\n    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'stems=12'\n  });\n  console.log(await form.text());\n  const broken = await fetch(base + '/bouquets', {\n    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{\"stems\":'\n  });\n  console.log(broken.status);\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "string:12\n400"
          ]
        },
        "partB": {
          "ask": "How is a relative filesystem root passed to `express.static` resolved?",
          "options": [
            "It is resolved from the request pathname supplied by the web client.",
            "It is resolved from the filesystem directory containing the current router file.",
            "It is resolved from the package directory containing Express source.",
            "It is resolved from the process working directory used by the server."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-error-middleware-l2-s2-q11",
        "topicId": "ne-error-middleware",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nconst app = express();\napp.set('env', 'test');\napp.get('/kiln', async (req, res) => { throw new Error('clay cracked'); });\napp.get('/glaze', (req, res, next) => next(new Error('glaze spilled')));\napp.use((error, req, res) => { res.status(409).send('three slots'); });\napp.use((error, req, res, next) => {\n  if (req.path === '/kiln') return res.status(503).send(error.message);\n  next(error);\n});\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  const kiln = await fetch(base + '/kiln');\n  console.log(kiln.status, await kiln.text());\n  const glaze = await fetch(base + '/glaze');\n  await glaze.text();\n  console.log(glaze.status);\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "503 clay cracked\n500"
          ]
        },
        "partB": {
          "ask": "What does `res.headersSent` indicate during response handling?",
          "options": [
            "It indicates that request headers were accepted by the route parser.",
            "It indicates that the response headers have been sent on the connection.",
            "It indicates that a response has been assigned its final HTTP status code.",
            "It indicates that a response body has been fully received by the client."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-zod-validation-l2-s2-q12",
        "topicId": "ne-zod-validation",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport { z } from 'zod';\nconst harvestSchema = z.object({ crate: z.object({ weight: z.number().positive() }) });\nconst harvest = harvestSchema.safeParse({ crate: { weight: -2 } });\nconsole.log(harvest.success, harvest.error.issues[0].path.join('.'));\nconst scoop = z.coerce.number();\nconsole.log(scoop.parse('5') + 1, scoop.parse(''));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "false crate.weight\n6 0"
          ]
        },
        "partB": {
          "ask": "What does a refinement add to a Zod schema?",
          "options": [
            "It adds a serializer that replaces the parsed result with JSON text.",
            "It adds a request middleware that writes HTTP validation responses.",
            "It adds a custom validation condition to the schema being checked.",
            "It adds a cache that reuses values parsed from earlier submissions."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how `harvest` and the two uses of `scoop` produce the output.",
          "keyPoints": [
            "`weight` fails the positive number check.",
            "`safeParse` returns a failure with an issue path of `crate.weight`.",
            "`z.coerce.number` converts the text 5 to the number 5.",
            "The empty string converts to zero, which this schema permits."
          ],
          "modelAnswer": "`harvestSchema` requires a positive `weight`, so -2 produces a failed `safeParse` result. The first issue identifies the nested path through `crate` to `weight`. The first `scoop.parse` converts the text 5 into a number, so adding 1 gives 6. The second converts an empty string into zero, and `scoop` has no extra constraint that rejects it."
        }
      },
      {
        "id": "ne-cors-l2-s2-q13",
        "topicId": "ne-cors",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nimport cors from 'cors';\nconst app = express();\napp.use(cors({ origin: ['https://orchard.example'], methods: ['GET', 'POST'] }));\napp.get('/trees', (req, res) => res.send('pear'));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  for (const origin of ['https://orchard.example', 'https://meadow.example']) {\n    const reply = await fetch(base + '/trees', { headers: { Origin: origin } });\n    console.log(reply.headers.get('access-control-allow-origin') ?? undefined);\n    await reply.text();\n  }\n  const check = await fetch(base + '/trees', {\n    method: 'OPTIONS', headers: { Origin: 'https://orchard.example', 'Access-Control-Request-Method': 'POST' }\n  });\n  console.log(check.status, check.headers.get('access-control-allow-methods'));\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "https://orchard.example\nundefined\n204 GET,POST"
          ]
        },
        "partB": {
          "ask": "What protection does CORS provide for a browser application?",
          "options": [
            "It encrypts cross origin request bodies before they leave the browser.",
            "It verifies cross origin clients through credentials stored by the server.",
            "It controls browser script access to responses from a different origin.",
            "It filters cross origin traffic before requests reach application routes."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-helmet-ratelimit-l2-s2-q14",
        "topicId": "ne-helmet-ratelimit",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nimport helmet from 'helmet';\nimport { rateLimit } from 'express-rate-limit';\nconst app = express();\napp.use(helmet());\napp.use(rateLimit({ windowMs: 60000, limit: 2, standardHeaders: 'draft-6', legacyHeaders: false }));\napp.get('/maps', (req, res) => res.send('trail'));\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  for (let attempt = 0; attempt < 4; attempt++) {\n    const reply = await fetch(base + '/maps');\n    console.log(reply.status, reply.headers.get('ratelimit-limit'), reply.headers.get('ratelimit-remaining'));\n    await reply.text();\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200 2 1\n200 2 0\n429 2 0\n429 2 0"
          ]
        },
        "partB": {
          "ask": "What is the main role of Helmet in an Express application?",
          "options": [
            "It sets response headers that help reduce common browser security risks.",
            "It checks request bodies against validation schemas supplied by routes.",
            "It records authentication sessions in a shared store between processes.",
            "It restricts client request frequency using counters stored in memory."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-logging-l2-s2-q15",
        "topicId": "ne-logging",
        "set": 2,
        "environment": "node",
        "code": "// Run as .cjs\nconst severity = { debug: 10, info: 20, warn: 30, error: 40 };\nconst minimum = severity.warn;\nfunction record(level, message) {\n  if (severity[level] >= minimum) console.log(level + ':' + message);\n}\nrecord('debug', 'lens ready');\nrecord('warn', 'film low');\nrecord('info', 'frame stored');\nrecord('error', 'shutter stuck');\nconst fault = new Error('reel jam');\nconst entry = { level: 'error', booth: 'west', error: { message: fault.message } };\nconsole.log(JSON.stringify(entry));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "warn:film low\nerror:shutter stuck\n{\"level\":\"error\",\"booth\":\"west\",\"error\":{\"message\":\"reel jam\"}}"
          ]
        },
        "partB": {
          "ask": "Why include a request identifier in structured application logs?",
          "options": [
            "It provides a timestamp format shared by the server instances.",
            "It helps connect log entries produced while handling one request.",
            "It defines a storage destination chosen according to the route path.",
            "It supplies a severity threshold used to suppress routine messages."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how `record` filters the messages and how `JSON.stringify` builds the last line.",
          "keyPoints": [
            "`minimum` is 30, the numeric severity of `warn`.",
            "`record` prints `warn` and `error` and filters `debug` and `info`.",
            "`entry` has nonnumeric keys inserted as level, booth, error.",
            "`fault.message` is copied into a plain nested object."
          ],
          "modelAnswer": "`minimum` is 30, so `record` prints the `warn` and `error` messages in their call order. The `debug` and `info` messages have lower severity values and are skipped. `JSON.stringify` visits the nonnumeric keys of `entry` in insertion order: `level`, `booth`, then `error`. The nested plain object explicitly contains `fault.message`, so the final line includes the error message as text."
        }
      },
      {
        "id": "ne-cookies-sessions-l2-s2-q16",
        "topicId": "ne-cookies-sessions",
        "set": 2,
        "environment": "node",
        "code": "// Run as .mjs\nimport express from 'express';\nimport cookieParser from 'cookie-parser';\nconst app = express();\napp.use(cookieParser());\napp.get('/cloakroom', (req, res) => {\n  res.clearCookie('claim', { path: '/' });\n  res.send(JSON.stringify(req.cookies));\n});\nconst server = app.listen(0);\nconst port = server.address().port;\nconst base = 'http://127.0.0.1:' + port;\ntry {\n  const reply = await fetch(base + '/cloakroom', { headers: { Cookie: 'claim=coat%207; rack=upper' } });\n  console.log(await reply.text());\n  console.log(reply.headers.get('set-cookie'));\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "{\"claim\":\"coat 7\",\"rack\":\"upper\"}\nclaim=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT"
          ]
        },
        "partB": {
          "ask": "What does the HttpOnly attribute on a browser cookie restrict?",
          "options": [
            "It restricts cookie transmission to requests made over TLS connections.",
            "It restricts cookie persistence to the lifetime of a browser session.",
            "It restricts cookie transmission to the path specified during cookie creation.",
            "It restricts access to the cookie through browser scripting interfaces."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-shutdown-deploy-l2-s2-q17",
        "topicId": "ne-shutdown-deploy",
        "set": 2,
        "environment": "node",
        "code": "// Run as .cjs\ndelete process.env.PORT;\nconst choosePort = () => Number(process.env.PORT ?? 4100);\nconsole.log(choosePort());\nprocess.env.PORT = '5200';\nconsole.log(choosePort());\nprocess.once('SIGTERM', () => {\n  console.log('drain ferry');\n  Promise.resolve().then(() => console.log('drain complete'));\n});\nconsole.log('before signal');\nprocess.emit('SIGTERM');\nconsole.log('after signal');",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "4100\n5200\nbefore signal\ndrain ferry\nafter signal\ndrain complete"
          ]
        },
        "partB": {
          "ask": "What is a common first step in gracefully shutting down an HTTP service?",
          "options": [
            "It stops accepting new connections while active requests finish their work.",
            "It clears stored records before notifying the connected request clients.",
            "It removes unused dependencies before the active responses finish sending.",
            "It resets the configured port before restarting existing client sockets."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-testing-api-l2-s2-q18",
        "topicId": "ne-testing-api",
        "set": 2,
        "environment": "node",
        "code": "// Run as .cjs with Jest\nconst express = require('express');\nconst request = require('supertest');\nconst app = express();\napp.get('/aquarium', (req, res) => res.send('open'));\nlet server;\nbeforeAll(async () => {\n  server = app.listen(0);\n  const port = server.address().port;\n  const reply = await fetch('http://127.0.0.1:' + port + '/aquarium');\n  await reply.text();\n});\nafterAll(done => server.close(done));\ntest('unknown tank has expected status', async () => {\n  await request(server).get('/missing-tank').expect(200);\n});\ntest('forgot to wait for tank check', async () => {\n  request(server).get('/missing-tank').expect(200);\n});",
        "partA": {
          "ask": "What is the Tests summary line printed by Jest? Give the line starting with Tests:, including the failed, passed, and total counts.",
          "accepted": [
            "Tests:       1 failed, 1 passed, 2 total"
          ]
        },
        "partB": {
          "ask": "What does an assertion count such as `expect.assertions(1)` help check?",
          "options": [
            "It checks that a test completed within the expected number of seconds.",
            "It checks that a test opened the expected number of client connections.",
            "It checks that a test reached the expected number of assertion calls.",
            "It checks that a test received the expected HTTP response count."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-runtime-event-loop-l2-s3-q01",
        "topicId": "ne-runtime-event-loop",
        "set": 3,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst process = require('node:process');\nsetTimeout(() => console.log('oven timer'), 0);\nqueueMicrotask(() => console.log('oven microtask'));\nPromise.resolve().then(() => console.log('oven promise'));\nprocess.nextTick(() => console.log('oven nextTick'));\nlet loaves = 0;\nfor (let tray = 0; tray < 5000000; tray++) loaves++;\nconsole.log('packed', loaves);",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "packed 5000000\noven nextTick\noven microtask\noven promise\noven timer"
          ]
        },
        "partB": {
          "ask": "What does a timer delay represent in Node.js?",
          "options": [
            "It reserves a time slot that pauses JavaScript work for the timer callback.",
            "It measures the CPU time the timer callback may spend doing its work.",
            "It sets a minimum wait before the callback can become eligible to execute.",
            "It specifies a time budget for clearing the queued promise callbacks first."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-modules-l2-s3-q02",
        "topicId": "ne-modules",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport { mkdtempSync, writeFileSync, rmSync } from 'node:fs';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nimport { createRequire } from 'node:module';\nconst require = createRequire(import.meta.url);\nconst shelf = mkdtempSync(join(tmpdir(), 'shelf-'));\nconst label = join(shelf, 'label.cjs');\ntry {\n  console.log(typeof __dirname, typeof import.meta.dirname);\n  writeFileSync(label, \"console.log('label loaded'); module.exports = { count: 0 };\");\n  const first = require(label);\n  first.count++;\n  const second = require(label);\n  console.log(first === second, second.count);\n} finally { rmSync(shelf, { recursive: true, force: true }); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "undefined string\nlabel loaded\ntrue 1"
          ]
        },
        "partB": {
          "ask": "What does `createRequire(import.meta.url)` provide in an ES module?",
          "options": [
            "A CommonJS loader resolving relative paths from the supplied module URL.",
            "An ES module loader resolving relative paths from the shell directory.",
            "A source compiler converting the imported JavaScript source into CommonJS syntax.",
            "A package installer resolving missing dependencies from a package registry."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-npm-scripts-l2-s3-q03",
        "topicId": "ne-npm-scripts",
        "set": 3,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst { mkdtempSync, writeFileSync, rmSync } = require('node:fs');\nconst { tmpdir } = require('node:os');\nconst { join } = require('node:path');\nconst { execFileSync, execSync } = require('node:child_process');\nconst workshop = mkdtempSync(join(tmpdir(), 'workshop-'));\nconst manifest = join(workshop, 'package.json');\ntry {\n  writeFileSync(join(workshop, 'probe.js'), 'console.log(typeof require)');\n  writeFileSync(manifest, '{}');\n  console.log(execFileSync(process.execPath, ['probe.js'], { cwd: workshop, encoding: 'utf8' }).trim());\n  writeFileSync(manifest, JSON.stringify({ type: 'module', scripts: {\n    prebuild: 'node -e \"console.log(\\'prepare\\')\"',\n    build: 'node -e \"console.log(\\'assemble\\')\"',\n    postbuild: 'node -e \"console.log(\\'inspect\\')\"'\n  } }));\n  console.log(execFileSync(process.execPath, ['probe.js'], { cwd: workshop, encoding: 'utf8' }).trim());\n  const env = { ...process.env, npm_config_ignore_scripts: 'false' };\n  console.log(execSync('npm run build --silent', { cwd: workshop, env, encoding: 'utf8' }).trim());\n} finally { rmSync(workshop, { recursive: true, force: true }); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "function\nundefined\nprepare\nassemble\ninspect"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the `scripts` field in a package manifest?",
          "options": [
            "It maps import names to source files used when Node resolves dependencies.",
            "It lists package versions that npm should download for local development.",
            "It selects JavaScript syntax transforms that Node applies before execution.",
            "It names shell commands that npm can run for local package tasks."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the two runs of `probe.js` and the build command produce these lines.",
          "keyPoints": [
            "Without a package type, this syntax-neutral `probe.js` runs as CommonJS.",
            "With `type` set to module, `require` is absent in `probe.js`.",
            "npm runs `prebuild`, `build`, then `postbuild` when script hooks are enabled."
          ],
          "modelAnswer": "The first package manifest has no module type, so this syntax-neutral `probe.js` runs as CommonJS and prints function. After `type` is set to module, the same file runs as an ES module and prints undefined for `typeof require`. The build command then runs `prebuild`, `build`, and `postbuild` in that order. Those commands print prepare, assemble, and inspect."
        }
      },
      {
        "id": "ne-env-config-l2-s3-q04",
        "topicId": "ne-env-config",
        "set": 3,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst process = require('node:process');\ndelete process.env.GARDEN_LABEL;\ndelete process.env.GARDEN_PORT;\nprocess.env.GARDEN_BACKUP = '';\nconsole.log(`label=${process.env.GARDEN_LABEL}`);\nconsole.log(process.env.GARDEN_LABEL ?? 'seedling');\nfor (const raw of [process.env.GARDEN_BACKUP, process.env.GARDEN_PORT]) {\n  const port = Number(raw);\n  console.log(port, Number.isInteger(port) && port > 0 && port <= 65535);\n}",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "label=undefined\nseedling\n0 false\nNaN false"
          ]
        },
        "partB": {
          "ask": "What does assigning a numeric value to `process.env.GARDEN_PORT` do?",
          "options": [
            "It stores a numeric property that child processes read as a native JavaScript number.",
            "It stores a string value that the application code can parse and validate later.",
            "It edits the local shell configuration so later terminal sessions inherit that port.",
            "It reserves a network port that the next server in the process can listen on."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-async-errors-l2-s3-q05",
        "topicId": "ne-async-errors",
        "set": 3,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst process = require('node:process');\nprocess.once('uncaughtException', error => console.log('uncaught', error.message));\nconst delay = name => new Promise(resolve => {\n  console.log('start', name);\n  setTimeout(() => resolve(name), 0);\n});\n(async () => {\n  try {\n    await new Promise(resolve => setTimeout(() => {\n      resolve();\n      throw new Error('scanner');\n    }, 0));\n  } catch { console.log('outer catch'); }\n  console.log('end', await delay('serial A'));\n  console.log('end', await delay('serial B'));\n  const finished = await Promise.all([delay('parallel A'), delay('parallel B')]);\n  console.log('end', finished.join(','));\n})();",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "uncaught scanner\nstart serial A\nend serial A\nstart serial B\nend serial B\nstart parallel A\nstart parallel B\nend parallel A,parallel B"
          ]
        },
        "partB": {
          "ask": "What does `Promise.all` provide when coordinating asynchronous operations?",
          "options": [
            "It returns a promise for the input results, rejecting if an input rejects.",
            "It creates a worker thread per input to run JavaScript callbacks in parallel.",
            "It rolls back completed inputs if a later input rejects during work.",
            "It starts deferred functions from left to right after the prior one settles."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-app-routing-l2-s3-q06",
        "topicId": "ne-app-routing",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nconst archive = express();\narchive.get('/files/*splat', (req, res) => res.json(req.params.splat));\narchive.use((req, res) => res.status(404).send('archive missing'));\nconst server = archive.listen(0);\nconst port = server.address().port;\ntry {\n  for (const path of ['/files/a/b', '/files', '/unknown']) {\n    const reply = await fetch('http://127.0.0.1:' + port + path);\n    console.log(reply.status, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "200 [\"a\",\"b\"]\n404 archive missing\n404 archive missing"
          ]
        },
        "partB": {
          "ask": "What is the role of `next('route')` in an Express route callback?",
          "options": [
            "It resumes the current route at its first callback after clearing matches.",
            "It forwards the request to error handlers with a route lookup failure object.",
            "It skips remaining callbacks for that route and seeks another matching route.",
            "It redirects the client to the next registered route with the same HTTP method."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-req-res-l2-s3-q07",
        "topicId": "ne-req-res",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nconst clinic = express();\nclinic.post('/intake', (req, res) => {\n  console.log('body', typeof req.body);\n  res.json({ slip: 'issued' });\n  try { res.json({ slip: 'replaced' }); }\n  catch (error) { console.log('caught', error.code); }\n});\nconst server = clinic.listen(0);\nconst port = server.address().port;\ntry {\n  const reply = await fetch('http://127.0.0.1:' + port + '/intake', {\n    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{\"visit\":2}'\n  });\n  console.log(reply.status, await reply.text());\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "body undefined\ncaught ERR_HTTP_HEADERS_SENT\n200 {\"slip\":\"issued\"}"
          ]
        },
        "partB": {
          "ask": "What does the Express response property `res.locals` provide?",
          "options": [
            "A store shared by requests that pass through the same application instance.",
            "A request-scoped store commonly used to pass values to view rendering.",
            "A collection of client cookies decoded from the incoming request headers.",
            "A map of route parameters extracted from the current request path segments."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-middleware-l2-s3-q08",
        "topicId": "ne-middleware",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nconst ferry = express();\nferry.use('/api', (req, res, next) => { req.pier = 'east'; next(); });\nferry.use((req, res) => res.send(req.pier ?? 'shore'));\nconst server = ferry.listen(0);\nconst port = server.address().port;\ntry {\n  for (const path of ['/api', '/api/sailings', '/apiculture']) {\n    const reply = await fetch('http://127.0.0.1:' + port + path);\n    console.log(path, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "/api east\n/api/sailings east\n/apiculture shore"
          ]
        },
        "partB": {
          "ask": "What does `next()` without an argument express in ordinary middleware?",
          "options": [
            "It asks Express to restart matching from the first registered middleware.",
            "It asks Express to send the buffered response body and finish the request.",
            "It asks Express to repeat the current middleware after pending work settles.",
            "It asks Express to continue processing the request through its handler stack."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the mount path and `req.pier` determine the three response bodies.",
          "keyPoints": [
            "The `/api` mount matches its root and descendant path segments.",
            "`/apiculture` does not match the `/api` path segment.",
            "Matching requests receive `req.pier` before `next()` reaches the reply middleware.",
            "The fallback expression supplies shore when `req.pier` is undefined."
          ],
          "modelAnswer": "The `/api` mount matches `/api` and `/api/sailings`, so the first middleware sets `req.pier` to east for those requests. Calling `next()` passes them to the reply middleware, which reads that property. The path `/apiculture` does not match the mounted segment, so it skips the first middleware. Its `req.pier` is undefined, and the fallback expression produces shore."
        }
      },
      {
        "id": "ne-middleware-l2-s3-q09",
        "topicId": "ne-middleware",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nconst theater = express();\ntheater.use((req, res, next) => {\n  console.log('foyer before'); next(); console.log('foyer after');\n});\ntheater.use((req, res, next) => {\n  console.log('aisle before'); next(); console.log('aisle after');\n});\nconst stamp = (req, res, next) => {\n  console.log('stamp before'); next(); console.log('stamp after');\n};\ntheater.get('/seat', stamp, (req, res) => { console.log('seat route'); res.send('reserved'); });\nconst server = theater.listen(0);\nconst port = server.address().port;\ntry {\n  const reply = await fetch('http://127.0.0.1:' + port + '/seat');\n  console.log('client', await reply.text());\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "foyer before\naisle before\nstamp before\nseat route\nstamp after\naisle after\nfoyer after\nclient reserved"
          ]
        },
        "partB": {
          "ask": "What distinguishes route-level middleware from application-level middleware?",
          "options": [
            "Route-level middleware shares the request state; application-level middleware copies it.",
            "Route-level middleware runs in a worker; application-level middleware runs in Node.",
            "Route-level middleware belongs to a route; application-level middleware uses a mount.",
            "Route-level middleware returns a promise; application-level middleware returns a body."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-routers-structure-l2-s3-q10",
        "topicId": "ne-routers-structure",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nconst employment = express();\nconst shifts = express.Router();\nshifts.get('/slots/:slot', (req, res) => res.json(req.params));\nemployment.use('/depots/:depot', shifts);\nconst jobs = express.Router();\njobs.get('/', (req, res) => res.send('job board'));\nemployment.use('/jobs', jobs);\nemployment.use((req, res) => res.status(404).send('no listing'));\nconst server = employment.listen(0);\nconst port = server.address().port;\ntry {\n  for (const path of ['/depots/north/slots/dawn', '/jobs', '/jobs/', '/jobs/open']) {\n    const reply = await fetch('http://127.0.0.1:' + port + path);\n    console.log(reply.status, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "200 {\"slot\":\"dawn\"}\n200 job board\n200 job board\n404 no listing"
          ]
        },
        "partB": {
          "ask": "What does `req.baseUrl` describe while a mounted router handles a request?",
          "options": [
            "The full public origin reconstructed from the request host and scheme.",
            "The matched request path portion at which the current Express router was mounted.",
            "The route pattern declared inside the router for the active response handler.",
            "The query string attached to the request before router middleware started."
          ],
          "correct": 1
        }
      },
      {
        "id": "ne-body-static-l2-s3-q11",
        "topicId": "ne-body-static",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nimport { mkdtempSync, writeFileSync, rmSync } from 'node:fs';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nconst exhibit = mkdtempSync(join(tmpdir(), 'exhibit-'));\nwriteFileSync(join(exhibit, 'guide.txt'), 'gallery map');\nconst gallery = express();\ngallery.use(express.json());\ngallery.post('/booking', (req, res) => res.send('booked'));\ngallery.use('/public', express.static(exhibit));\ngallery.use((req, res) => res.status(404).send('no exhibit'));\ngallery.use((error, req, res, next) => res.status(error.status ?? 500).send('bad booking'));\nconst server = gallery.listen(0);\nconst port = server.address().port;\ntry {\n  const invalid = await fetch('http://127.0.0.1:' + port + '/booking', {\n    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{'\n  });\n  console.log(invalid.status, await invalid.text());\n  for (const path of ['/public/guide.txt', '/public/missing.txt']) {\n    const reply = await fetch('http://127.0.0.1:' + port + path);\n    console.log(reply.status, await reply.text());\n  }\n} finally { server.close(); rmSync(exhibit, { recursive: true, force: true }); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "400 bad booking\n200 gallery map\n404 no exhibit"
          ]
        },
        "partB": {
          "ask": "What does the `limit` option of `express.json()` control?",
          "options": [
            "The maximum number of object properties accepted from a parsed JSON body.",
            "The maximum time the route can spend processing a parsed JSON request body.",
            "The maximum nesting depth accepted when the parser reads a JSON document.",
            "The maximum incoming request body size that the JSON parser accepts."
          ],
          "correct": 3
        }
      },
      {
        "id": "ne-error-middleware-l2-s3-q12",
        "topicId": "ne-error-middleware",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nconst parcel = express();\nparcel.set('env', 'test');\nparcel.get('/broken', () => { throw new Error('sorter'); });\nparcel.get('/sealed', (req, res, next) => {\n  next(Object.assign(new Error('seal required'), { statusCode: 422 }));\n});\nparcel.use((error, req, res) => res.status(409).send('three parameters'));\nparcel.use((error, req, res, next) => {\n  if (error.statusCode) return res.status(error.statusCode).json({ reason: error.message });\n  next(error);\n});\nconst server = parcel.listen(0);\nconst port = server.address().port;\ntry {\n  const broken = await fetch('http://127.0.0.1:' + port + '/broken');\n  await broken.text();\n  console.log('broken', broken.status);\n  const sealed = await fetch('http://127.0.0.1:' + port + '/sealed');\n  console.log(sealed.status, await sealed.text());\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "broken 500\n422 {\"reason\":\"seal required\"}"
          ]
        },
        "partB": {
          "ask": "Why do error handlers check `res.headersSent` before writing an error response?",
          "options": [
            "A started response may need delegation because its headers cannot be rewritten.",
            "A started response indicates that the client has already closed its connection.",
            "A started response allows the error handler to reset the request body parser.",
            "A started response means Express has queued a replacement response for delivery."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-error-middleware-l2-s3-q13",
        "topicId": "ne-error-middleware",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nconst orchard = express();\norchard.get('/crate', () => { throw new Error('split crate'); });\norchard.get('/press', async () => {\n  await Promise.resolve();\n  throw new Error('press jam');\n});\norchard.use((error, req, res, next) => res.status(503).json({ fault: error.message }));\nconst server = orchard.listen(0);\nconst port = server.address().port;\ntry {\n  for (const path of ['/crate', '/press']) {\n    const reply = await fetch('http://127.0.0.1:' + port + path);\n    console.log(reply.status, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "503 {\"fault\":\"split crate\"}\n503 {\"fault\":\"press jam\"}"
          ]
        },
        "partB": {
          "ask": "What happens when a route calls `next(error)` with an error object?",
          "options": [
            "Express retries the route callback after storing the error on `req`.",
            "Express seeks a later error handler while bypassing ordinary middleware.",
            "Express converts the error message to JSON before checking response handlers.",
            "Express returns a redirect to the application path associated with the error."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how `/crate` and `/press` reach the error handler and produce their responses.",
          "keyPoints": [
            "Express catches the synchronous throw from `/crate`.",
            "The `/press` handler returns a promise that rejects after the await.",
            "Express 5 forwards a returned promise rejection to error middleware.",
            "The four-parameter handler sends status 503 and a JSON fault message."
          ],
          "modelAnswer": "The `/crate` handler throws during its synchronous execution, and Express sends that error to the registered error handler. The `/press` handler returns a promise and throws after its await, causing that promise to reject. Express 5 forwards that rejection to the same error handler. The handler reads `error.message` and sends status 503 with the corresponding JSON fault message."
        }
      },
      {
        "id": "ne-zod-validation-l2-s3-q14",
        "topicId": "ne-zod-validation",
        "set": 3,
        "environment": "node",
        "code": "// CommonJS (.cjs)\nconst { z } = require('zod');\nconst rental = z.object({\n  days: z.coerce.number(),\n  helmet: z.string().optional(),\n  lock: z.string().default('basic')\n});\nfor (const days of ['5', '']) {\n  const parsed = rental.parse({ days });\n  console.log(JSON.stringify(parsed), typeof parsed.helmet);\n}",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "{\"days\":5,\"lock\":\"basic\"} undefined\n{\"days\":0,\"lock\":\"basic\"} undefined"
          ]
        },
        "partB": {
          "ask": "What is the result shape of Zod's `safeParse` method?",
          "options": [
            "It returns parsed values directly and throws an exception for invalid input.",
            "It returns a promise that rejects with field messages for invalid input.",
            "It returns a success flag with parsed output or validation error details.",
            "It returns an array of field names with separate entries for invalid input."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-cors-l2-s3-q15",
        "topicId": "ne-cors",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nimport cors from 'cors';\nconst studio = express();\nstudio.use(cors({ methods: ['GET', 'POST'] }));\nstudio.get('/sessions', (req, res) => res.send('open'));\nconst server = studio.listen(0);\nconst port = server.address().port;\ntry {\n  const preflight = await fetch('http://127.0.0.1:' + port + '/sessions', {\n    method: 'OPTIONS', headers: { Origin: 'https://client.example', 'Access-Control-Request-Method': 'POST' }\n  });\n  await preflight.text();\n  console.log(preflight.status, preflight.headers.get('access-control-allow-methods'));\n  const plain = await fetch('http://127.0.0.1:' + port + '/sessions');\n  await plain.text();\n  console.log(plain.status, plain.headers.get('access-control-allow-origin'));\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "204 GET,POST\n200 *"
          ]
        },
        "partB": {
          "ask": "What does a successful CORS check establish for a browser request?",
          "options": [
            "The browser may expose the response to the requesting origin under CORS rules.",
            "The server has verified the browser user identity through the Origin header.",
            "The response body has been encrypted using the allowed origin as a secret.",
            "The requested resource has been granted public access by the database layer."
          ],
          "correct": 0
        }
      },
      {
        "id": "ne-helmet-ratelimit-l2-s3-q16",
        "topicId": "ne-helmet-ratelimit",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nimport { rateLimit } from 'express-rate-limit';\nconst rink = express();\nrink.disable('x-powered-by');\nrink.use(rateLimit({ windowMs: 3600000, limit: 2, standardHeaders: 'draft-6', legacyHeaders: false }));\nrink.get('/skates', (req, res) => res.send('pair ready'));\nconst server = rink.listen(0);\nconst port = server.address().port;\ntry {\n  for (let attempt = 0; attempt < 3; attempt++) {\n    const reply = await fetch('http://127.0.0.1:' + port + '/skates');\n    await reply.text();\n    console.log(reply.status, reply.headers.get('ratelimit-limit'),\n      reply.headers.get('ratelimit-remaining'), reply.headers.get('x-powered-by'));\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "200 2 1 null\n200 2 0 null\n429 2 0 null"
          ]
        },
        "partB": {
          "ask": "What is a limitation of the default in-memory rate limit store?",
          "options": [
            "It requires a database table before it can track requests for one process.",
            "It groups requests by route instead of by the configured client key value.",
            "It stores client counters in cookies that can be cleared by the browser.",
            "It keeps counters per process, so multiple server processes need a shared store."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the three requests use the quota and why `x-powered-by` is absent.",
          "keyPoints": [
            "The requests share a client key and a window with a limit of two.",
            "The first two requests have remaining counts of one and zero.",
            "The third request is blocked with status 429 and zero remaining.",
            "Disabling `x-powered-by` removes the Express header without Helmet."
          ],
          "modelAnswer": "The requests come from the same client and use the same rate limit window. The first two requests pass, leaving one and then zero requests available. The third request exceeds the limit and receives status 429, with `ratelimit-remaining` still zero. The `ratelimit-limit` value stays two, and `x-powered-by` is absent because the app disabled that setting without installing Helmet middleware."
        }
      },
      {
        "id": "ne-testing-api-l2-s3-q17",
        "topicId": "ne-testing-api",
        "set": 3,
        "environment": "node",
        "code": "// CommonJS Jest test file (.cjs)\nconst express = require('express');\nfunction makeBooth() {\n  const booth = express();\n  let tickets = 0;\n  booth.get('/ticket', (req, res) => res.send(String(++tickets)));\n  return booth;\n}\nasync function requestTicket(booth) {\n  const server = booth.listen(0);\n  const port = server.address().port;\n  try {\n    const reply = await fetch('http://127.0.0.1:' + port + '/ticket');\n    return await reply.text();\n  } finally { server.close(); }\n}\nasync function hasBalconySeat() { return false; }\ntest('balcony check without await', async () => { expect(hasBalconySeat()).toBeTruthy(); });\ndescribe('fresh booth', () => {\n  let booth;\n  beforeEach(() => { booth = makeBooth(); });\n  test('first sale', async () => { expect(await requestTicket(booth)).toBe('1'); });\n  test('next sale', async () => { expect(await requestTicket(booth)).toBe('1'); });\n});\ndescribe('shared booth', () => {\n  const booth = makeBooth();\n  test('first sale', async () => { expect(await requestTicket(booth)).toBe('1'); });\n  test('next sale', async () => { expect(await requestTicket(booth)).toBe('1'); });\n});",
        "partA": {
          "ask": "What is the Jest summary line that starts with Tests:? Give that single line, including the failed, passed, and total counts.",
          "accepted": [
            "Tests: 1 failed, 4 passed, 5 total"
          ]
        },
        "partB": {
          "ask": "What does Jest's `expect.assertions(1)` check in an asynchronous test?",
          "options": [
            "It waits for one pending promise before Jest decides whether the test passed.",
            "It reruns the test once if an asynchronous callback reports an assertion error.",
            "It verifies that one assertion ran during the execution of that test.",
            "It adds one assertion that checks whether the test returned a rejected promise."
          ],
          "correct": 2
        }
      },
      {
        "id": "ne-uploads-l2-s3-q18",
        "topicId": "ne-uploads",
        "set": 3,
        "environment": "node",
        "code": "// ES module (.mjs)\nimport express from 'express';\nimport multer from 'multer';\nconst printshop = express();\nconst upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 4 } });\nprintshop.post('/proof', upload.single('proof'), (req, res) => {\n  res.send(req.file.size + ' ' + req.body.paper);\n});\nprintshop.use((error, req, res, next) => {\n  console.log('upload', error.code);\n  res.status(413).send(error.code);\n});\nconst server = printshop.listen(0);\nconst port = server.address().port;\ntry {\n  for (const content of ['abcde', 'abc']) {\n    const form = new FormData();\n    form.append('paper', 'matte');\n    form.append('proof', new Blob([content]), 'proof.txt');\n    const reply = await fetch('http://127.0.0.1:' + port + '/proof', { method: 'POST', body: form });\n    console.log(reply.status, await reply.text());\n  }\n} finally { server.close(); }",
        "partA": {
          "ask": "What does this print? Give the exact lines in order, separated by line breaks.",
          "accepted": [
            "upload LIMIT_FILE_SIZE\n413 LIMIT_FILE_SIZE\n200 3 matte"
          ]
        },
        "partB": {
          "ask": "What does `multer.memoryStorage()` make available for an accepted file?",
          "options": [
            "A temporary disk path from which the route can read the file bytes.",
            "A Buffer on the file object containing the uploaded bytes in process memory.",
            "A readable network stream that the route must consume before sending a reply.",
            "A public download URL created by storing the bytes under the static directory."
          ],
          "correct": 1
        }
      }
  ],
};
